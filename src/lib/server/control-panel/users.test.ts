import { describe, expect, it } from 'vitest';
import { CONTROL_PANEL_CAPABILITIES, type ControlPanelCapability } from './permissions';
import type { ControlPanelRole, RoleManagementAuthority } from './roles';
import { loadControlPanelUserDirectory } from './users';

function createDatabase(rows: unknown[]) {
  const calls: Array<{ sql: string; values: unknown[] }> = [];
  const database = {
    prepare(sql: string) {
      return {
        bind(...values: unknown[]) {
          calls.push({ sql, values });
          return { all: async () => ({ results: rows }) };
        }
      };
    }
  } as unknown as D1Database;
  return { database, calls };
}

const curriculumAdmin: RoleManagementAuthority = {
  isSuperAdmin: false,
  roles: new Set<ControlPanelRole>(['curriculum_admin']),
  capabilities: new Set<ControlPanelCapability>([
    CONTROL_PANEL_CAPABILITIES.rolesManage,
    CONTROL_PANEL_CAPABILITIES.curriculumView
  ])
};

describe('Control Panel verified-user directory', () => {
  it('returns verified users, effective roles and recent role history without N+1 reads', async () => {
    const auth = createDatabase([
      { id: 'user-1', name: 'Ada', email: 'ada@example.com', emailVerified: 1, accessToken: 'secret' },
      { id: 'user-2', name: 'Grace', email: 'grace@example.com', emailVerified: 1 },
      { id: 'user-3', name: 'Unverified', email: 'unverified@example.com', emailVerified: 0 }
    ]);
    const cms = createDatabase([
      {
        targetUserId: 'user-1', role: 'editor', action: 'grant', createdAt: 100, sequence: 1,
        actorUserId: 'admin-1', actorEmail: 'admin@example.com', reason: 'Editing access', requestId: 'request-001'
      },
      {
        targetUserId: 'user-1', role: 'editor', action: 'revoke', createdAt: 200, sequence: 2,
        actorUserId: 'admin-1', actorEmail: 'admin@example.com', reason: 'Access removed', requestId: 'request-002'
      },
      {
        targetUserId: 'user-2', role: 'read_only_auditor', action: 'grant', createdAt: 300, sequence: 3,
        actorUserId: 'admin-1', actorEmail: 'admin@example.com', reason: 'Audit access', requestId: 'request-003'
      }
    ]);

    const directory = await loadControlPanelUserDirectory({
      authDatabase: auth.database,
      cmsDatabase: cms.database,
      query: '  guitar  ',
      cursor: null,
      limit: 25,
      actorAccess: curriculumAdmin,
      bootstrapAllowlist: 'root@example.com'
    });

    expect(directory.users).toHaveLength(2);
    expect(directory.users[0]).toMatchObject({
      userId: 'user-1',
      roles: [],
      roleSource: 'No active role',
      history: [
        { action: 'revoke', reason: 'Access removed' },
        { action: 'grant', reason: 'Editing access' }
      ]
    });
    expect(directory.users[1]).toMatchObject({
      userId: 'user-2',
      roles: ['read_only_auditor'],
      roleSource: 'CMS role history'
    });
    expect(directory.users[0]).not.toHaveProperty('accessToken');
    expect(directory.nextCursor).toBeNull();
    expect(directory.grantableRoles).toEqual(['editor', 'instructor_reviewer', 'read_only_auditor']);
    expect(auth.calls).toHaveLength(1);
    expect(cms.calls).toHaveLength(1);
  });

  it('marks bootstrap Super Admin as configuration-derived, never as a CMS role', async () => {
    const auth = createDatabase([
      { id: 'root-1', name: 'Root', email: 'root@example.com', emailVerified: 1 }
    ]);
    const cms = createDatabase([]);
    const directory = await loadControlPanelUserDirectory({
      authDatabase: auth.database,
      cmsDatabase: cms.database,
      query: '',
      cursor: null,
      limit: 25,
      actorAccess: {
        isSuperAdmin: true,
        roles: new Set<ControlPanelRole>(),
        capabilities: new Set<ControlPanelCapability>(Object.values(CONTROL_PANEL_CAPABILITIES))
      },
      bootstrapAllowlist: 'ROOT@example.com'
    });
    expect(directory.users[0]).toMatchObject({
      isSuperAdmin: true,
      roles: [],
      roleSource: 'Environment allowlist'
    });
  });

  it('limits role-management choices for Curriculum Admin and never includes Super Admin', async () => {
    const auth = createDatabase([]);
    const cms = createDatabase([]);
    const directory = await loadControlPanelUserDirectory({
      authDatabase: auth.database,
      cmsDatabase: cms.database,
      query: '',
      cursor: null,
      limit: 25,
      actorAccess: curriculumAdmin
    });
    expect(directory.grantableRoles).toEqual(['editor', 'instructor_reviewer', 'read_only_auditor']);
    expect(directory.grantableRoles).not.toContain('super_admin');
  });

  it('fails closed when role history for a listed user is malformed', async () => {
    const auth = createDatabase([
      { id: 'user-1', name: 'Ada', email: 'ada@example.com', emailVerified: 1 }
    ]);
    const cms = createDatabase([{
      targetUserId: 'user-1', role: 'owner', action: 'grant', createdAt: 100, sequence: 1
    }]);
    await expect(loadControlPanelUserDirectory({
      authDatabase: auth.database,
      cmsDatabase: cms.database,
      query: '',
      cursor: null,
      limit: 25,
      actorAccess: curriculumAdmin
    })).rejects.toThrow();
  });
});
