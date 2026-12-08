export interface ControlPanelActor {
  userId: string;
  name: string;
  email: string;
  emailVerified: true;
}

export interface VerifiedAuthUser {
  userId: string;
  name: string;
  email: string;
  emailVerified: true;
}

export interface VerifiedAuthUserPage {
  users: VerifiedAuthUser[];
  nextCursor: string | null;
}

export class ControlPanelIdentityError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ControlPanelIdentityError';
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_USER_ID_LENGTH = 128;
const MAX_SEARCH_LENGTH = 100;
const MAX_PAGE_SIZE = 50;

function normalizeEmail(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const email = value.trim().toLowerCase();
  return email.length <= 320 && EMAIL_PATTERN.test(email) ? email : null;
}

/** Extract the actor only from the authenticated Better Auth server locals. */
export function requireControlPanelActor(locals: App.Locals): ControlPanelActor {
  const user = locals?.authUser;
  const session = locals?.authSession;
  if (!user || !session || !user.emailVerified) {
    throw new ControlPanelIdentityError('A verified authenticated Control Panel identity is required.');
  }

  const userId = typeof user.id === 'string' ? user.id.trim() : '';
  const email = normalizeEmail(user.email);
  const name = typeof user.name === 'string' ? user.name.trim() : '';
  const expiresAt = session.expiresAt instanceof Date ? session.expiresAt.getTime() : Number.NaN;

  if (
    !userId ||
    userId.length > MAX_USER_ID_LENGTH ||
    session.userId !== userId ||
    !email ||
    !Number.isFinite(expiresAt) ||
    expiresAt <= Date.now()
  ) {
    throw new ControlPanelIdentityError('The authenticated Control Panel identity is invalid or expired.');
  }

  return {
    userId,
    name: name || email,
    email,
    emailVerified: true
  };
}

type AuthUserRow = {
  id?: unknown;
  name?: unknown;
  email?: unknown;
  emailVerified?: unknown;
};

function parseVerifiedAuthUser(value: unknown): VerifiedAuthUser | null {
  if (!value || typeof value !== 'object') return null;
  const row = value as AuthUserRow;
  const userId = typeof row.id === 'string' ? row.id.trim() : '';
  const name = typeof row.name === 'string' ? row.name.trim() : '';
  const email = normalizeEmail(row.email);
  const verified = row.emailVerified === 1 || row.emailVerified === true;

  if (
    !verified ||
    !userId ||
    userId.length > MAX_USER_ID_LENGTH ||
    !email
  ) {
    return null;
  }

  return { userId, name: name || email, email, emailVerified: true };
}

/** Look up a target using only Better Auth's verified user identity fields. */
export async function findVerifiedAuthUser(
  database: D1Database,
  userId: string
): Promise<VerifiedAuthUser | null> {
  const targetUserId = userId.trim();
  if (!targetUserId || targetUserId.length > MAX_USER_ID_LENGTH) return null;

  const row = await database
    .prepare('SELECT "id", "name", "email", "emailVerified" FROM "user" WHERE "id" = ? AND "emailVerified" = 1 LIMIT 1')
    .bind(targetUserId)
    .first<AuthUserRow>();

  return parseVerifiedAuthUser(row);
}

/**
 * Search verified users only. The cursor is the last returned user ID, so
 * pagination is stable and bounded without exposing Better Auth credentials.
 */
export async function searchVerifiedAuthUsers(
  database: D1Database,
  query: string,
  cursor: string | null,
  limit: number
): Promise<VerifiedAuthUserPage> {
  const searchTerm = query.trim();
  if (searchTerm.length > MAX_SEARCH_LENGTH) {
    throw new RangeError('Control Panel user search must be 100 characters or fewer.');
  }
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > MAX_PAGE_SIZE) {
    throw new RangeError('Control Panel user page size must be between 1 and 50.');
  }
  if (cursor !== null && (!cursor.trim() || cursor.length > MAX_USER_ID_LENGTH)) {
    throw new RangeError('Control Panel user cursor is invalid.');
  }

  const result = await database
    .prepare(
      'SELECT "id", "name", "email", "emailVerified" FROM "user" ' +
      'WHERE "emailVerified" = 1 ' +
      'AND instr(lower("email" || \' \' || "name"), lower(?)) > 0 ' +
      'AND "id" > COALESCE(?, \'\') ' +
      'ORDER BY "id" ASC LIMIT ?'
    )
    .bind(searchTerm, cursor, limit + 1)
    .all<AuthUserRow>();

  const verifiedUsers = (result.results ?? [])
    .map(parseVerifiedAuthUser)
    .filter((user): user is VerifiedAuthUser => user !== null);
  const hasMore = verifiedUsers.length > limit;
  const users = verifiedUsers.slice(0, limit);

  return {
    users,
    nextCursor: hasMore ? users.at(-1)?.userId ?? null : null
  };
}
