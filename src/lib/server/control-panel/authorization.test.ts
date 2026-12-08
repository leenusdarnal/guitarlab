import { describe, expect, it } from 'vitest';
import {
  ControlPanelAuthorizationError,
  requireAssignedReviewer,
  requireCapability,
  resolveControlPanelAccess
} from './authorization';
import { CONTROL_PANEL_CAPABILITIES } from './permissions';

function locals(overrides: Record<string, unknown> = {}) {
  return {
    authUser: {
      id: 'user-1',
      name: 'Ada',
      email: 'ada@example.com',
      emailVerified: true
    },
    authSession: {
      id: 'session-1',
      userId: 'user-1',
      expiresAt: new Date('2099-01-01T00:00:00.000Z')
    },
    ...overrides
  } as App.Locals;
}

function createDatabase(options: { authRow?: unknown; roleRows?: unknown[] } = {}) {
  const calls: Array<{ sql: string; values: unknown[] }> = [];
  const database = {
    prepare(sql: string) {
      return {
        bind(...values: unknown[]) {
          calls.push({ sql, values });
          return {
            first: async () => options.authRow ?? {
              id: 'user-1', name: 'Ada', email: 'ada@example.com', emailVerified: 1
            },
            all: async () => ({ results: options.roleRows ?? [] })
          };
        }
      };
    }
  } as unknown as D1Database;
  return { database, calls };
}

describe('Control Panel access resolution', () => {
  it('derives Super Admin from a verified allowlisted identity without persisted roles', async () => {
    const auth = createDatabase();
    const access = await resolveControlPanelAccess({
      locals: locals(),
      authDatabase: auth.database,
      allowlist: 'other@example.com, ADA@example.com'
    });

    expect(access.isSuperAdmin).toBe(true);
    expect([...access.roles]).toEqual([]);
    expect(access.capabilities.has(CONTROL_PANEL_CAPABILITIES.releasePublish)).toBe(true);
  });

  it('denies unverified or stale identities even when their email is allowlisted', async () => {
    const auth = createDatabase({
      authRow: { id: 'user-1', name: 'Ada', email: 'ada@example.com', emailVerified: 0 }
    });
    await expect(resolveControlPanelAccess({
      locals: locals(),
      authDatabase: auth.database,
      allowlist: 'ada@example.com'
    })).rejects.toThrow(ControlPanelAuthorizationError);
  });

  it('resolves ordinary roles only from the CMS append-only event history', async () => {
    const auth = createDatabase();
    const cms = createDatabase({
      roleRows: [{
        targetUserId: 'user-1',
        role: 'editor',
        action: 'grant',
        createdAt: 100,
        sequence: 1
      }]
    });
    const access = await resolveControlPanelAccess({
      locals: locals(),
      authDatabase: auth.database,
      cmsDatabase: cms.database,
      allowlist: 'bootstrap@example.com'
    });

    expect(access.isSuperAdmin).toBe(false);
    expect([...access.roles]).toEqual(['editor']);
    expect(access.capabilities.has(CONTROL_PANEL_CAPABILITIES.curriculumEdit)).toBe(true);
    expect(cms.calls[0].values).toEqual(['user-1', 10_001]);
  });

  it('fails closed for ordinary users when CMS storage or role history is unavailable', async () => {
    const auth = createDatabase();
    await expect(resolveControlPanelAccess({
      locals: locals(),
      authDatabase: auth.database,
      allowlist: 'bootstrap@example.com'
    })).rejects.toThrow(ControlPanelAuthorizationError);

    const cms = {
      prepare() {
        throw new Error('CMS read failed');
      }
    } as unknown as D1Database;
    await expect(resolveControlPanelAccess({
      locals: locals(),
      authDatabase: auth.database,
      cmsDatabase: cms,
      allowlist: 'bootstrap@example.com'
    })).rejects.toThrow(ControlPanelAuthorizationError);
  });

  it('does not treat a legacy persisted Super Admin event as authority', async () => {
    const auth = createDatabase();
    const cms = createDatabase({
      roleRows: [{
        targetUserId: 'user-1',
        role: 'super_admin',
        action: 'grant',
        createdAt: 100,
        sequence: 1
      }]
    });
    await expect(resolveControlPanelAccess({
      locals: locals(),
      authDatabase: auth.database,
      cmsDatabase: cms.database,
      allowlist: 'bootstrap@example.com'
    })).rejects.toThrow(ControlPanelAuthorizationError);
  });

  it('checks capability membership instead of trusting route visibility', async () => {
    const auth = createDatabase();
    const cms = createDatabase({
      roleRows: [{
        targetUserId: 'user-1',
        role: 'read_only_auditor',
        action: 'grant',
        createdAt: 100,
        sequence: 1
      }]
    });
    const access = await resolveControlPanelAccess({
      locals: locals(),
      authDatabase: auth.database,
      cmsDatabase: cms.database,
      allowlist: 'bootstrap@example.com'
    });
    expect(() => requireCapability(access, CONTROL_PANEL_CAPABILITIES.auditView)).not.toThrow();
    expect(() => requireCapability(access, CONTROL_PANEL_CAPABILITIES.curriculumEdit))
      .toThrow(ControlPanelAuthorizationError);
  });
});

describe('assigned instructor reviewer authorization', () => {
  async function reviewerAccess(instructorAllowlist: string) {
    const auth = createDatabase();
    const cms = createDatabase({
      roleRows: [{
        targetUserId: 'user-1',
        role: 'instructor_reviewer',
        action: 'grant',
        createdAt: 100,
        sequence: 1
      }]
    });
    return resolveControlPanelAccess({
      locals: locals(),
      authDatabase: auth.database,
      cmsDatabase: cms.database,
      allowlist: 'bootstrap@example.com',
      instructorAllowlist
    });
  }

  it('requires reviewer role, instructor qualification and assignment to the exact revision', async () => {
    const access = await reviewerAccess('ada@example.com');
    await expect(requireAssignedReviewer(access, 'revision-1', async (revisionId, userId) =>
      revisionId === 'revision-1' && userId === 'user-1'
    )).resolves.toBeUndefined();
    await expect(requireAssignedReviewer(access, 'revision-2', async () => false))
      .rejects.toThrow(ControlPanelAuthorizationError);
  });

  it('does not let a reviewer role or assignment bypass instructor qualification', async () => {
    const access = await reviewerAccess('other@example.com');
    await expect(requireAssignedReviewer(access, 'revision-1', async () => true))
      .rejects.toThrow(ControlPanelAuthorizationError);
  });
});
