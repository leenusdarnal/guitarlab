import { findVerifiedAuthUser, type ControlPanelActor } from './identity';
import { canManageControlPanelRole } from './permissions';
import { CONTROL_PANEL_ROLES, type ControlPanelRole, type RoleManagementAuthority, type PersistedControlPanelRole } from './roles';

export type RoleChangeAction = 'grant' | 'revoke';
export type RoleChangeStatus = 'applied' | 'replayed';

export interface RoleChangeInput {
  cmsDatabase: D1Database;
  authDatabase: D1Database;
  actor: ControlPanelActor;
  targetUserId: string;
  role: ControlPanelRole;
  action: RoleChangeAction;
  reason: string;
  requestId: string;
  actorAccess: RoleManagementAuthority;
}

export interface RoleChangeReceipt {
  requestId: string;
  targetUserId: string;
  role: PersistedControlPanelRole;
  action: RoleChangeAction;
  status: RoleChangeStatus;
}

export type RoleManagementErrorCode =
  | 'INVALID_REQUEST'
  | 'FORBIDDEN'
  | 'SELF_ASSIGNMENT'
  | 'SUPER_ADMIN_CONFIG_ONLY'
  | 'TARGET_NOT_FOUND'
  | 'REQUEST_ID_CONFLICT'
  | 'AUDIT_MISSING'
  | 'STORAGE_FAILURE';

export class ControlPanelRoleManagementError extends Error {
  constructor(
    readonly code: RoleManagementErrorCode,
    message: string
  ) {
    super(message);
    this.name = 'ControlPanelRoleManagementError';
  }
}

type StoredRoleEvent = {
  id?: unknown;
  targetUserId?: unknown;
  targetEmail?: unknown;
  role?: unknown;
  action?: unknown;
  actorUserId?: unknown;
  actorEmail?: unknown;
  reason?: unknown;
  createdAt?: unknown;
  requestId?: unknown;
};

type StoredAuditEvent = {
  id?: unknown;
  actorUserId?: unknown;
  actorEmail?: unknown;
  action?: unknown;
  targetType?: unknown;
  targetId?: unknown;
  reason?: unknown;
  metadataJson?: unknown;
  createdAt?: unknown;
};

function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 320;
}

function parseMetadata(value: unknown): Record<string, unknown> | null {
  if (typeof value !== 'string') return null;
  try {
    const parsed: unknown = JSON.parse(value);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed as Record<string, unknown>
      : null;
  } catch {
    return null;
  }
}

function assertRequest(input: RoleChangeInput): {
  actor: ControlPanelActor;
  targetUserId: string;
  role: PersistedControlPanelRole;
  action: RoleChangeAction;
  reason: string;
  requestId: string;
} {
  const actorUserId = input.actor?.userId?.trim();
  const actorEmail = input.actor?.email?.trim().toLowerCase();
  const targetUserId = input.targetUserId?.trim();
  const reason = input.reason?.trim();
  const requestId = input.requestId?.trim();

  if (
    !actorUserId ||
    actorUserId.length > 128 ||
    !input.actor.emailVerified ||
    !actorEmail ||
    !validEmail(actorEmail) ||
    !targetUserId ||
    targetUserId.length > 128 ||
    !reason ||
    reason.length > 2000 ||
    !requestId ||
    !/^[A-Za-z0-9][A-Za-z0-9._:-]{7,127}$/.test(requestId) ||
    (input.action !== 'grant' && input.action !== 'revoke')
  ) {
    throw new ControlPanelRoleManagementError(
      'INVALID_REQUEST',
      'The role-change request is incomplete or invalid.'
    );
  }

  if (input.role === 'super_admin') {
    throw new ControlPanelRoleManagementError(
      'SUPER_ADMIN_CONFIG_ONLY',
      'Super Admin access is managed only through the verified-email environment allowlist.'
    );
  }

  if (!CONTROL_PANEL_ROLES.includes(input.role)) {
    throw new ControlPanelRoleManagementError('INVALID_REQUEST', 'The requested CMS role is unknown.');
  }

  if (actorUserId === targetUserId) {
    throw new ControlPanelRoleManagementError(
      'SELF_ASSIGNMENT',
      'Users cannot grant, revoke or escalate their own Control Panel roles.'
    );
  }

  if (!canManageControlPanelRole(input.actorAccess.roles, input.role, input.actorAccess.isSuperAdmin)) {
    throw new ControlPanelRoleManagementError(
      'FORBIDDEN',
      'The actor is not permitted to manage the requested Control Panel role.'
    );
  }

  return {
    actor: { ...input.actor, userId: actorUserId, email: actorEmail, emailVerified: true },
    targetUserId,
    role: input.role,
    action: input.action,
    reason,
    requestId
  };
}

function matchesRoleEvent(
  row: StoredRoleEvent,
  input: ReturnType<typeof assertRequest>,
  targetEmail: string
): boolean {
  return row.targetUserId === input.targetUserId &&
    row.targetEmail === targetEmail &&
    row.role === input.role &&
    row.action === input.action &&
    row.actorUserId === input.actor.userId &&
    row.actorEmail === input.actor.email &&
    row.reason === input.reason &&
    row.requestId === input.requestId;
}

function matchesAuditEvent(
  row: StoredAuditEvent,
  input: ReturnType<typeof assertRequest>
): boolean {
  const metadata = parseMetadata(row.metadataJson);
  const expectedAction = input.action === 'grant'
    ? 'control_panel.role.granted'
    : 'control_panel.role.revoked';

  return row.actorUserId === input.actor.userId &&
    row.actorEmail === input.actor.email &&
    row.action === expectedAction &&
    row.targetType === 'user_role' &&
    row.targetId === input.targetUserId &&
    row.reason === input.reason &&
    metadata?.requestId === input.requestId &&
    metadata?.targetUserId === input.targetUserId &&
    metadata?.role === input.role &&
    metadata?.action === input.action &&
    metadata?.actorUserId === input.actor.userId;
}

/**
 * Append a role event and its audit event in one D1 batch. The unique request
 * ID makes retries idempotent; the paired audit insert is conditional on the
 * exact newly inserted role-event ID, so a replay cannot create a second audit.
 */
export async function changeUserRole(input: RoleChangeInput): Promise<RoleChangeReceipt> {
  const request = assertRequest(input);
  const target = await findVerifiedAuthUser(input.authDatabase, request.targetUserId);
  if (!target) {
    throw new ControlPanelRoleManagementError(
      'TARGET_NOT_FOUND',
      'The target must be an existing Better Auth user with a verified email address.'
    );
  }

  const roleEventId = crypto.randomUUID();
  const auditEventId = crypto.randomUUID();
  const createdAt = Math.floor(Date.now() / 1000);
  const auditAction = request.action === 'grant'
    ? 'control_panel.role.granted'
    : 'control_panel.role.revoked';
  const metadataJson = JSON.stringify({
    requestId: request.requestId,
    targetUserId: request.targetUserId,
    role: request.role,
    action: request.action,
    actorUserId: request.actor.userId
  });

  const statements = [
    input.cmsDatabase.prepare(
      'INSERT OR IGNORE INTO curriculum_cms_role_events ' +
      '(id, target_user_id, target_email_snapshot, role, action, actor_user_id, actor_email_snapshot, reason, created_at, request_id) ' +
      'SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ? ' +
      "WHERE NOT EXISTS (SELECT 1 FROM curriculum_cms_audit_events WHERE json_extract(metadata_json, '$.requestId') = ?)"
    ).bind(
      roleEventId,
      request.targetUserId,
      target.email,
      request.role,
      request.action,
      request.actor.userId,
      request.actor.email,
      request.reason,
      createdAt,
      request.requestId,
      request.requestId
    ),
    input.cmsDatabase.prepare(
      'INSERT INTO curriculum_cms_audit_events ' +
      '(id, actor_user_id, actor_email_snapshot, action, target_type, target_id, reason, metadata_json, created_at) ' +
      'SELECT ?, ?, ?, ?, ?, ?, ?, ?, ? ' +
      'WHERE EXISTS (SELECT 1 FROM curriculum_cms_role_events WHERE id = ? AND request_id = ?) ' +
      "AND NOT EXISTS (SELECT 1 FROM curriculum_cms_audit_events WHERE json_extract(metadata_json, '$.requestId') = ?)"
    ).bind(
      auditEventId,
      request.actor.userId,
      request.actor.email,
      auditAction,
      'user_role',
      request.targetUserId,
      request.reason,
      metadataJson,
      createdAt,
      roleEventId,
      request.requestId,
      request.requestId
    ),
    input.cmsDatabase.prepare(
      'SELECT id, target_user_id AS targetUserId, target_email_snapshot AS targetEmail, role, action, ' +
      'actor_user_id AS actorUserId, actor_email_snapshot AS actorEmail, reason, created_at AS createdAt, request_id AS requestId ' +
      'FROM curriculum_cms_role_events WHERE request_id = ? LIMIT 1'
    ).bind(request.requestId),
    input.cmsDatabase.prepare(
      'SELECT id, actor_user_id AS actorUserId, actor_email_snapshot AS actorEmail, action, ' +
      'target_type AS targetType, target_id AS targetId, reason, metadata_json AS metadataJson, created_at AS createdAt ' +
      "FROM curriculum_cms_audit_events WHERE json_extract(metadata_json, '$.requestId') = ? LIMIT 1"
    ).bind(request.requestId)
  ];

  const results = await input.cmsDatabase.batch(statements);
  const roleEvent = results[2]?.results?.[0] as StoredRoleEvent | undefined;
  const auditEvent = results[3]?.results?.[0] as StoredAuditEvent | undefined;

  if (!roleEvent || !auditEvent) {
    throw new ControlPanelRoleManagementError(
      'AUDIT_MISSING',
      'The role change does not have a matching append-only audit event.'
    );
  }
  if (!matchesRoleEvent(roleEvent, request, target.email)) {
    throw new ControlPanelRoleManagementError(
      'REQUEST_ID_CONFLICT',
      'The request ID has already been used for a different role change.'
    );
  }
  if (!matchesAuditEvent(auditEvent, request)) {
    throw new ControlPanelRoleManagementError(
      'AUDIT_MISSING',
      'The role change audit event does not match the requested operation.'
    );
  }

  const applied = roleEvent.id === roleEventId;
  if (applied && (results[0]?.meta?.changes !== 1 || results[1]?.meta?.changes !== 1)) {
    throw new ControlPanelRoleManagementError(
      'STORAGE_FAILURE',
      'The role event and audit event were not both persisted.'
    );
  }

  return {
    requestId: request.requestId,
    targetUserId: request.targetUserId,
    role: request.role,
    action: request.action,
    status: applied ? 'applied' : 'replayed'
  };
}
