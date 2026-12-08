import { describe, expect, it } from 'vitest';
import {
  ControlPanelIdentityError,
  findVerifiedAuthUser,
  requireControlPanelActor,
  searchVerifiedAuthUsers
} from './identity';

const validLocals = {
  authUser: {
    id: 'user-1',
    name: 'Ada Guitar',
    email: 'Ada@example.com',
    emailVerified: true
  },
  authSession: {
    id: 'session-1',
    userId: 'user-1',
    expiresAt: new Date('2099-01-01T00:00:00.000Z')
  }
} as App.Locals;

function createDatabase(firstRow: unknown, rows: unknown[] = []) {
  const calls: Array<{ sql: string; values: unknown[] }> = [];
  const database = {
    prepare(sql: string) {
      return {
        bind(...values: unknown[]) {
          calls.push({ sql, values });
          return {
            first: async () => firstRow,
            all: async () => ({ results: rows })
          };
        }
      };
    }
  } as unknown as D1Database;
  return { database, calls };
}

describe('Control Panel actor identity', () => {
  it('derives the actor from a matching authenticated and verified server session', () => {
    expect(requireControlPanelActor(validLocals)).toEqual({
      userId: 'user-1',
      name: 'Ada Guitar',
      email: 'ada@example.com',
      emailVerified: true
    });
  });

  it('denies missing user or session state', () => {
    expect(() => requireControlPanelActor({ ...validLocals, authUser: null })).toThrow(ControlPanelIdentityError);
    expect(() => requireControlPanelActor({ ...validLocals, authSession: null })).toThrow(ControlPanelIdentityError);
  });

  it('denies unverified identities and session-user mismatches', () => {
    expect(() => requireControlPanelActor({
      ...validLocals,
      authUser: { ...validLocals.authUser!, emailVerified: false }
    })).toThrow(ControlPanelIdentityError);
    expect(() => requireControlPanelActor({
      ...validLocals,
      authSession: { ...validLocals.authSession!, userId: 'different-user' }
    })).toThrow(ControlPanelIdentityError);
  });

  it('denies expired sessions and malformed email addresses', () => {
    expect(() => requireControlPanelActor({
      ...validLocals,
      authSession: { ...validLocals.authSession!, expiresAt: new Date('2000-01-01T00:00:00.000Z') }
    })).toThrow(ControlPanelIdentityError);
    expect(() => requireControlPanelActor({
      ...validLocals,
      authUser: { ...validLocals.authUser!, email: 'not-an-email' }
    })).toThrow(ControlPanelIdentityError);
  });
});

describe('verified Better Auth user lookup', () => {
  it('returns only safe identity fields for a verified user', async () => {
    const { database, calls } = createDatabase({
      id: 'target-1',
      name: 'Target User',
      email: 'target@example.com',
      emailVerified: 1,
      accessToken: 'must-not-escape'
    });

    await expect(findVerifiedAuthUser(database, 'target-1')).resolves.toEqual({
      userId: 'target-1',
      name: 'Target User',
      email: 'target@example.com',
      emailVerified: true
    });
    expect(calls[0].sql).toContain('"emailVerified" = 1');
    expect(calls[0].values).toEqual(['target-1']);
    expect(calls[0].sql).not.toContain('accessToken');
  });

  it('returns null for missing, unverified or malformed target records', async () => {
    const unverified = createDatabase({
      id: 'target-1', name: 'Target User', email: 'target@example.com', emailVerified: 0
    });
    await expect(findVerifiedAuthUser(unverified.database, 'target-1')).resolves.toBeNull();

    const malformed = createDatabase({
      id: 'target-1', name: 'Target User', email: 'not-an-email', emailVerified: 1
    });
    await expect(findVerifiedAuthUser(malformed.database, 'target-1')).resolves.toBeNull();

    const missing = createDatabase(null);
    await expect(findVerifiedAuthUser(missing.database, 'target-1')).resolves.toBeNull();
  });

  it('searches verified users with bounded pagination and safe fields only', async () => {
    const { database, calls } = createDatabase(null, [
      { id: 'user-a', name: 'Ada', email: 'ada@example.com', emailVerified: 1, token: 'secret' },
      { id: 'user-b', name: 'Grace', email: 'grace@example.com', emailVerified: 1 },
      { id: 'user-c', name: 'Linus', email: 'linus@example.com', emailVerified: 1 },
      { id: 'user-d', name: 'Unverified', email: 'unverified@example.com', emailVerified: 0 }
    ]);

    const page = await searchVerifiedAuthUsers(database, '  guitar  ', 'user-0', 2);
    expect(page).toEqual({
      users: [
        { userId: 'user-a', name: 'Ada', email: 'ada@example.com', emailVerified: true },
        { userId: 'user-b', name: 'Grace', email: 'grace@example.com', emailVerified: true }
      ],
      nextCursor: 'user-b'
    });
    expect(calls[0].sql).toContain('"emailVerified" = 1');
    expect(calls[0].sql).toContain('LIMIT ?');
    expect(calls[0].values).toEqual(['guitar', 'user-0', 3]);
    expect(JSON.stringify(page)).not.toContain('secret');
  });

  it('rejects unbounded search terms and invalid page limits', async () => {
    const { database } = createDatabase(null, []);
    await expect(searchVerifiedAuthUsers(database, 'x'.repeat(101), null, 10)).rejects.toThrow(RangeError);
    await expect(searchVerifiedAuthUsers(database, 'ada', null, 0)).rejects.toThrow(RangeError);
    await expect(searchVerifiedAuthUsers(database, 'ada', 'x'.repeat(129), 10)).rejects.toThrow(RangeError);
  });
});
