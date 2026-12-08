import { listRoleEvents } from './role-repository';
import { canManageControlPanelRole } from './permissions';
import {
  CONTROL_PANEL_ROLES,
  resolveBootstrapSuperAdmin,
  resolveEffectiveRoles,
  type ControlPanelRole,
  type RoleEvent,
  type RoleManagementAuthority
} from './roles';
import {
  searchVerifiedAuthUsers,
  type VerifiedAuthUser
} from './identity';

export interface ControlPanelUserDirectoryEntry extends VerifiedAuthUser {
  roles: ControlPanelRole[];
  isSuperAdmin: boolean;
  roleSource: 'Environment allowlist' | 'CMS role history' | 'No active role';
  history: RoleEvent[];
}

export interface ControlPanelUserDirectory {
  users: ControlPanelUserDirectoryEntry[];
  nextCursor: string | null;
  query: string;
  grantableRoles: Exclude<ControlPanelRole, 'super_admin'>[];
}

export interface LoadControlPanelUserDirectoryInput {
  authDatabase: D1Database;
  cmsDatabase: D1Database;
  query: string;
  cursor: string | null;
  limit: number;
  actorAccess: RoleManagementAuthority;
  bootstrapAllowlist?: string;
}

/**
 * Build one bounded user page and fetch all of its role history in one CMS
 * query. The AUTH_DB contributes verified identity fields only.
 */
export async function loadControlPanelUserDirectory(
  input: LoadControlPanelUserDirectoryInput
): Promise<ControlPanelUserDirectory> {
  const page = await searchVerifiedAuthUsers(
    input.authDatabase,
    input.query,
    input.cursor,
    input.limit
  );
  const userIds = page.users.map((user) => user.userId);
  const events = userIds.length
    ? await listRoleEvents(input.cmsDatabase, userIds)
    : [];

  const eventsByUser = new Map<string, RoleEvent[]>();
  for (const event of events) {
    const history = eventsByUser.get(event.targetUserId) ?? [];
    history.push(event);
    eventsByUser.set(event.targetUserId, history);
  }

  const users = page.users.map((user): ControlPanelUserDirectoryEntry => {
    const history = eventsByUser.get(user.userId) ?? [];
    const roles = [...resolveEffectiveRoles(history, user.userId)];
    const isSuperAdmin = resolveBootstrapSuperAdmin(user, input.bootstrapAllowlist);
    const recentHistory = [...history]
      .sort((left, right) =>
        right.createdAt - left.createdAt || right.sequence - left.sequence
      )
      .slice(0, 10);

    return {
      ...user,
      roles,
      isSuperAdmin,
      roleSource: isSuperAdmin
        ? 'Environment allowlist'
        : roles.length
          ? 'CMS role history'
          : 'No active role',
      history: recentHistory
    };
  });

  const grantableRoles = CONTROL_PANEL_ROLES.filter(
    (role): role is Exclude<ControlPanelRole, 'super_admin'> =>
      role !== 'super_admin' &&
      canManageControlPanelRole(
        input.actorAccess.roles,
        role,
        input.actorAccess.isSuperAdmin
      )
  );

  return {
    users,
    nextCursor: page.nextCursor,
    query: input.query.trim(),
    grantableRoles
  };
}
