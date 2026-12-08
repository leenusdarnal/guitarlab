import { describe, expect, it } from 'vitest';
import { CONTROL_PANEL_CAPABILITIES, type ControlPanelCapability } from './permissions';
import type { ControlPanelActor, VerifiedAuthUser } from './identity';
import type { ControlPanelRole, RoleManagementAuthority } from './roles';
import {
  ControlPanelRoleManagementError,
  changeUserRole,
  type RoleChangeInput
} from './role-management';

const actor: ControlPanelActor = {
  userId: 'admin-1',
  name: 'Admin',
  email: 'admin@example.com',
  emailVerified: true
};

const verifiedTarget: VerifiedAuthUser = {
  userId: 'target-1',
  name: 'Target',
  email: 'target@example.com',
  emailVerified: true
};

const superAdmin: RoleManagementAuthority = {
  isSuperAdmin: true,
  roles: new Set<ControlPanelRole>(),
  capabilities: new Set<ControlPanelCapability>(Object.values(CONTROL_PANEL_CAPABILITIES))
};

const curriculumAdmin: RoleManagementAuthority = {
  isSuperAdmin: false,
  roles: new Set<ControlPanelRole>(['curriculum_admin']),
  capabilities: new Set(Object.values(CONTROL_PANEL_CAPABILITIES).filter((capability) =>
    capability !== CONTROL_PANEL_CAPABILITIES.releasePublish
  ))
};

function createAuthDatabase(row: unknown) {
  const calls: Array<{ sql: string; values: unknown[] }> = [];
  const database = {
    prepare(sql: string) {
      return {
        bind(...values: unknown[]) {
          calls.push({ sql, values });
          return { first: async () => row };
        }
      };
    }
  } as unknown as D1Database;
  return { database, calls };
}

function createCmsDatabase(options: {
  existingEvent?: Record<string, unknown>;
  existingAudit?: Record<string, unknown>;
  failBatch?: boolean;
} = {}) {
  let batchStatements: Array<{ sql: string; values: unknown[] }> = [];
  let batchCalls = 0;
  const database = {
    prepare(sql: string) {
      return {
        sql,
        bind(...values: unknown[]) {
          return { sql, values };
        }
      };
    },
    async batch(statements: Array<{ sql: string; values: unknown[] }>) {
      batchCalls += 1;
      batchStatements = statements;
      if (options.failBatch) throw new Error('audit insert failed');

      const roleValues = statements[0].values;
      const auditValues = statements[1].values;
      const applied = !options.existingEvent && !options.existingAudit;
      const roleEvent = options.existingEvent ?? (applied ? {
        id: roleValues[0],
        targetUserId: roleValues[1],
        targetEmail: roleValues[2],
        role: roleValues[3],
        action: roleValues[4],
        actorUserId: roleValues[5],
        actorEmail: roleValues[6],
        reason: roleValues[7],
        createdAt: roleValues[8],
        requestId: roleValues[9]
      } : undefined);
      const auditEvent = options.existingAudit ?? (applied ? {
        id: auditValues[0],
        actorUserId: auditValues[1],
        actorEmail: auditValues[2],
        action: auditValues[3],
        targetType: auditValues[4],
        targetId: auditValues[5],
        reason: auditValues[6],
        metadataJson: auditValues[7],
        createdAt: auditValues[8]
      } : undefined);
      return [
        { meta: { changes: applied ? 1 : 0 } },
        { meta: { changes: applied ? 1 : 0 } },
        { results: roleEvent ? [roleEvent] : [] },
        { results: auditEvent ? [auditEvent] : [] }
      ];
    }
  } as unknown as D1Database;
  return {
    database,
    get batchStatements() { return batchStatements; },
    get batchCalls() { return batchCalls; }
  };
}

function validInput(overrides: Partial<RoleChangeInput> = {}) {
  const auth = createAuthDatabase({
    id: verifiedTarget.userId,
    name: verifiedTarget.name,
    email: verifiedTarget.email,
    emailVerified: 1
  });
  const cms = createCmsDatabase();
  const input: RoleChangeInput = {
    cmsDatabase: cms.database,
    authDatabase: auth.database,
    actor,
    targetUserId: verifiedTarget.userId,
    role: 'editor',
    action: 'grant',
    reason: 'Assign curriculum editing responsibilities',
    requestId: 'request-123',
    actorAccess: superAdmin,
    ...overrides
  };
  return { input, auth, cms };
}

describe('audited Control Panel role changes', () => {
  it('requires an existing verified target identity before writing', async () => {
    const auth = createAuthDatabase({
      id: verifiedTarget.userId,
      name: verifiedTarget.name,
      email: verifiedTarget.email,
      emailVerified: 0
    });
    const cms = createCmsDatabase();
    await expect(changeUserRole({
      ...validInput().input,
      authDatabase: auth.database,
      cmsDatabase: cms.database
    })).rejects.toMatchObject({ code: 'TARGET_NOT_FOUND' });
    expect(cms.batchCalls).toBe(0);
  });

  it('rejects missing reasons and malformed request IDs', async () => {
    const { input } = validInput({ reason: '  ' });
    await expect(changeUserRole(input)).rejects.toThrow(ControlPanelRoleManagementError);

    const { input: invalidRequest } = validInput({ requestId: 'x' });
    await expect(changeUserRole(invalidRequest)).rejects.toThrow(ControlPanelRoleManagementError);
  });

  it('prevents actors from granting or revoking their own roles', async () => {
    const { input } = validInput({ targetUserId: actor.userId });
    await expect(changeUserRole(input)).rejects.toMatchObject({ code: 'SELF_ASSIGNMENT' });
  });

  it('never allows the API to grant or revoke Super Admin', async () => {
    const { input } = validInput({ role: 'super_admin' as RoleChangeInput['role'] });
    await expect(changeUserRole(input)).rejects.toMatchObject({ code: 'SUPER_ADMIN_CONFIG_ONLY' });
  });

  it('limits Curriculum Admin to Editor, Reviewer and Auditor role changes', async () => {
    const { input: allowed } = validInput({
      role: 'instructor_reviewer',
      actorAccess: curriculumAdmin
    });
    await expect(changeUserRole(allowed)).resolves.toMatchObject({ status: 'applied' });

    const { input: denied } = validInput({
      role: 'release_manager',
      actorAccess: curriculumAdmin
    });
    await expect(changeUserRole(denied)).rejects.toMatchObject({ code: 'FORBIDDEN' });
  });

  it('allows only bootstrap Super Admin to change Curriculum Admin and Release Manager roles', async () => {
    for (const role of ['curriculum_admin', 'release_manager'] as const) {
      const { input } = validInput({ role });
      await expect(changeUserRole(input)).resolves.toMatchObject({ status: 'applied' });
    }
  });

  it('writes the role event and paired audit event in one atomic D1 batch', async () => {
    const { input, cms } = validInput();
    await expect(changeUserRole(input)).resolves.toMatchObject({
      requestId: 'request-123',
      targetUserId: 'target-1',
      role: 'editor',
      action: 'grant',
      status: 'applied'
    });
    expect(cms.batchCalls).toBe(1);
    expect(cms.batchStatements).toHaveLength(4);
    expect(cms.batchStatements[0].sql).toContain('INSERT OR IGNORE INTO curriculum_cms_role_events');
    expect(cms.batchStatements[0].sql).toContain('NOT EXISTS');
    expect(cms.batchStatements[1].sql).toContain('INSERT INTO curriculum_cms_audit_events');
    expect(cms.batchStatements[1].sql).toContain('NOT EXISTS');
  });

  it('does not report success when the paired audit write fails', async () => {
    const auth = createAuthDatabase({
      id: verifiedTarget.userId,
      name: verifiedTarget.name,
      email: verifiedTarget.email,
      emailVerified: 1
    });
    const cms = createCmsDatabase({ failBatch: true });
    await expect(changeUserRole({
      ...validInput().input,
      authDatabase: auth.database,
      cmsDatabase: cms.database
    })).rejects.toThrow('audit insert failed');
    expect(cms.batchCalls).toBe(1);
    expect(cms.batchStatements).toHaveLength(4);
  });

  it('treats an identical request ID replay as idempotent', async () => {
    const { input } = validInput();
    const existingEvent = {
      id: 'existing-role-event',
      targetUserId: 'target-1',
      targetEmail: 'target@example.com',
      role: 'editor',
      action: 'grant',
      actorUserId: 'admin-1',
      actorEmail: 'admin@example.com',
      reason: 'Assign curriculum editing responsibilities',
      createdAt: 100,
      requestId: 'request-123'
    };
    const existingAudit = {
      id: 'existing-audit-event',
      actorUserId: 'admin-1',
      actorEmail: 'admin@example.com',
      action: 'control_panel.role.granted',
      targetType: 'user_role',
      targetId: 'target-1',
      reason: 'Assign curriculum editing responsibilities',
      metadataJson: JSON.stringify({
        requestId: 'request-123',
        targetUserId: 'target-1',
        role: 'editor',
        action: 'grant',
        actorUserId: 'admin-1'
      })
    };
    const replayCms = createCmsDatabase({ existingEvent, existingAudit });
    await expect(changeUserRole({
      ...input,
      cmsDatabase: replayCms.database
    })).resolves.toMatchObject({ status: 'replayed' });
    expect(replayCms.batchCalls).toBe(1);
  });

  it('does not create a role event when an orphan audit row already uses the request ID', async () => {
    const { input } = validInput();
    const orphanAudit = {
      id: 'orphan-audit-event',
      actorUserId: 'admin-1',
      actorEmail: 'admin@example.com',
      action: 'control_panel.role.granted',
      targetType: 'user_role',
      targetId: 'target-1',
      reason: 'Assign curriculum editing responsibilities',
      metadataJson: JSON.stringify({
        requestId: 'request-123',
        targetUserId: 'target-1',
        role: 'editor',
        action: 'grant',
        actorUserId: 'admin-1'
      })
    };
    const cms = createCmsDatabase({ existingAudit: orphanAudit });
    await expect(changeUserRole({
      ...input,
      cmsDatabase: cms.database
    })).rejects.toMatchObject({ code: 'AUDIT_MISSING' });
  });

  it('rejects reuse of a request ID for a different operation', async () => {
    const { input, auth } = validInput({ role: 'editor' });
    const existingEvent = {
      id: 'existing-role-event',
      targetUserId: 'target-1',
      targetEmail: 'target@example.com',
      role: 'instructor_reviewer',
      action: 'grant',
      actorUserId: 'admin-1',
      actorEmail: 'admin@example.com',
      reason: 'Different operation',
      createdAt: 100,
      requestId: 'request-123'
    };
    const existingAudit = {
      id: 'existing-audit-event',
      actorUserId: 'admin-1',
      actorEmail: 'admin@example.com',
      action: 'control_panel.role.granted',
      targetType: 'user_role',
      targetId: 'target-1',
      reason: 'Different operation',
      metadataJson: JSON.stringify({
        requestId: 'request-123',
        targetUserId: 'target-1',
        role: 'instructor_reviewer',
        action: 'grant',
        actorUserId: 'admin-1'
      })
    };
    const replayCms = createCmsDatabase({ existingEvent, existingAudit });
    await expect(changeUserRole({
      ...input,
      authDatabase: auth.database,
      cmsDatabase: replayCms.database
    })).rejects.toMatchObject({ code: 'REQUEST_ID_CONFLICT' });
  });
});
