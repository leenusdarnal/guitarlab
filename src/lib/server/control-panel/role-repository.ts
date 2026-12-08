import { isCurriculumCmsRole } from '../curriculum-cms/domain';
import type { RoleEvent } from './roles';

type RoleEventRow = {
  targetUserId?: unknown;
  role?: unknown;
  action?: unknown;
  createdAt?: unknown;
  sequence?: unknown;
  actorUserId?: unknown;
  actorEmail?: unknown;
  reason?: unknown;
  requestId?: unknown;
};

export class RoleRepositoryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RoleRepositoryError';
  }
}

const MAX_TARGET_IDS = 500;
const MAX_HISTORY_LIMIT = 100;
const MAX_ROLE_EVENTS_PER_QUERY = 10_000;

function validateTargetUserId(value: string): string {
  const userId = value.trim();
  if (!userId || userId.length > 128) throw new RangeError('Control Panel target user ID is invalid.');
  return userId;
}

function parseRoleEvent(value: unknown): RoleEvent {
  if (!value || typeof value !== 'object') {
    throw new RoleRepositoryError('Curriculum CMS role history contains a malformed event.');
  }

  const row = value as RoleEventRow;
  if (
    typeof row.targetUserId !== 'string' ||
    !row.targetUserId.trim() ||
    row.targetUserId.length > 128 ||
    !isCurriculumCmsRole(row.role) ||
    (row.action !== 'grant' && row.action !== 'revoke') ||
    typeof row.createdAt !== 'number' ||
    !Number.isSafeInteger(row.createdAt) ||
    row.createdAt <= 0 ||
    typeof row.sequence !== 'number' ||
    !Number.isSafeInteger(row.sequence) ||
    row.sequence <= 0
  ) {
    throw new RoleRepositoryError('Curriculum CMS role history contains an invalid event.');
  }

  if (row.actorUserId !== undefined && (typeof row.actorUserId !== 'string' || !row.actorUserId)) {
    throw new RoleRepositoryError('Curriculum CMS role event actor is invalid.');
  }
  if (row.actorEmail !== undefined && (typeof row.actorEmail !== 'string' || !row.actorEmail)) {
    throw new RoleRepositoryError('Curriculum CMS role event actor email is invalid.');
  }
  if (row.reason !== undefined && typeof row.reason !== 'string') {
    throw new RoleRepositoryError('Curriculum CMS role event reason is invalid.');
  }
  if (row.requestId !== undefined && row.requestId !== null && typeof row.requestId !== 'string') {
    throw new RoleRepositoryError('Curriculum CMS role event request ID is invalid.');
  }

  return {
    targetUserId: row.targetUserId,
    role: row.role,
    action: row.action,
    createdAt: row.createdAt,
    sequence: row.sequence,
    ...(typeof row.actorUserId === 'string' ? { actorUserId: row.actorUserId } : {}),
    ...(typeof row.actorEmail === 'string' ? { actorEmail: row.actorEmail } : {}),
    ...(typeof row.reason === 'string' ? { reason: row.reason } : {}),
    ...(typeof row.requestId === 'string' || row.requestId === null ? { requestId: row.requestId } : {})
  };
}

const ROLE_EVENT_SELECT =
  'SELECT target_user_id AS targetUserId, role, action, created_at AS createdAt, rowid AS sequence, ' +
  'actor_user_id AS actorUserId, actor_email_snapshot AS actorEmail, reason, request_id AS requestId ' +
  'FROM curriculum_cms_role_events';

/** Read role events in deterministic replay order. */
export async function listRoleEvents(
  database: D1Database,
  targetUserIds?: string[]
): Promise<RoleEvent[]> {
  let statement = ROLE_EVENT_SELECT;
  let values: Array<string | number> = [];

  if (targetUserIds !== undefined) {
    const uniqueIds = [...new Set(targetUserIds.map(validateTargetUserId))];
    if (uniqueIds.length === 0) return [];
    if (uniqueIds.length > MAX_TARGET_IDS) {
      throw new RangeError('Control Panel role history target set is too large.');
    }
    statement += ` WHERE target_user_id IN (${uniqueIds.map(() => '?').join(', ')})`;
    values = uniqueIds;
  }

  statement += ' ORDER BY created_at ASC, rowid ASC LIMIT ?';
  values.push(MAX_ROLE_EVENTS_PER_QUERY + 1);
  const result = await database.prepare(statement).bind(...values).all<RoleEventRow>();
  const rows = result.results ?? [];
  if (rows.length > MAX_ROLE_EVENTS_PER_QUERY) {
    throw new RoleRepositoryError('Curriculum CMS role history exceeds the supported replay bound.');
  }
  return rows.map(parseRoleEvent);
}

/** Read one user's bounded role history, newest event first. */
export async function listRoleEventHistory(
  database: D1Database,
  targetUserId: string,
  limit: number
): Promise<RoleEvent[]> {
  const userId = validateTargetUserId(targetUserId);
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > MAX_HISTORY_LIMIT) {
    throw new RangeError('Control Panel role history limit must be between 1 and 100.');
  }

  const result = await database
    .prepare(
      ROLE_EVENT_SELECT +
      ' WHERE target_user_id = ? ORDER BY created_at DESC, rowid DESC LIMIT ?'
    )
    .bind(userId, limit)
    .all<RoleEventRow>();

  return (result.results ?? []).map(parseRoleEvent);
}
