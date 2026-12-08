import { isAuthorizedControlPanelAdmin, type ControlPanelIdentity } from '../control-panel-access';
import type { ControlPanelCapability } from './permissions';

export const CONTROL_PANEL_ROLES = [
  'super_admin',
  'curriculum_admin',
  'editor',
  'instructor_reviewer',
  'release_manager',
  'read_only_auditor'
] as const;

export type ControlPanelRole = (typeof CONTROL_PANEL_ROLES)[number];
export type PersistedControlPanelRole = Exclude<ControlPanelRole, 'super_admin'>;

const PERSISTED_ROLES = new Set<string>(
  CONTROL_PANEL_ROLES.filter((role): role is PersistedControlPanelRole => role !== 'super_admin')
);

export interface RoleEvent {
  targetUserId: string;
  role: string;
  action: string;
  createdAt: number;
  sequence: number;
  actorUserId?: string;
  actorEmail?: string;
  reason?: string;
  requestId?: string | null;
}

export class RoleResolutionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RoleResolutionError';
  }
}

export interface RoleManagementAuthority {
  isSuperAdmin: boolean;
  roles: Set<ControlPanelRole>;
  capabilities: Set<ControlPanelCapability>;
}

/**
 * Replay the append-only role event history for one identity.
 * Super Admin is deliberately excluded: it is derived only from the verified
 * email allowlist and can never be granted by a CMS event.
 */
export function resolveEffectiveRoles(
  events: readonly RoleEvent[],
  targetUserId: string
): Set<ControlPanelRole> {
  if (!targetUserId.trim()) {
    throw new RoleResolutionError('A target user ID is required to resolve Control Panel roles.');
  }
  if (!Array.isArray(events)) {
    throw new RoleResolutionError('Control Panel role history is malformed.');
  }

  const ordered = events
    .map((event, index) => ({ event, index }))
    .filter(({ event }) => event.targetUserId === targetUserId)
    .map(({ event, index }) => {
      if (
        !event ||
        typeof event.targetUserId !== 'string' ||
        !event.targetUserId.trim() ||
        !Number.isSafeInteger(event.createdAt) ||
        event.createdAt <= 0 ||
        !Number.isSafeInteger(event.sequence) ||
        event.sequence <= 0
      ) {
        throw new RoleResolutionError('Control Panel role history contains a malformed event.');
      }
      if (event.action !== 'grant' && event.action !== 'revoke') {
        throw new RoleResolutionError('Control Panel role history contains an unknown action.');
      }
      if (event.role !== 'super_admin' && !PERSISTED_ROLES.has(event.role)) {
        throw new RoleResolutionError('Control Panel role history contains an unknown role.');
      }
      return { event, index };
    })
    .sort((left, right) =>
      left.event.createdAt - right.event.createdAt ||
      left.event.sequence - right.event.sequence ||
      left.index - right.index
    );

  const effective = new Set<ControlPanelRole>();
  for (const { event } of ordered) {
    if (event.role === 'super_admin') continue;
    if (event.action === 'grant') effective.add(event.role as PersistedControlPanelRole);
    else effective.delete(event.role as PersistedControlPanelRole);
  }
  return effective;
}

export function resolveBootstrapSuperAdmin(
  identity: ControlPanelIdentity | null | undefined,
  allowlist: string | undefined
): boolean {
  return isAuthorizedControlPanelAdmin(identity, allowlist);
}
