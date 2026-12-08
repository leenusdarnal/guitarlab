import { describe, expect, it } from 'vitest';
import {
  RoleRepositoryError,
  listRoleEventHistory,
  listRoleEvents
} from './role-repository';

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

const validRow = {
  targetUserId: 'user-1',
  role: 'editor',
  action: 'grant',
  createdAt: 100,
  sequence: 7
};

describe('Control Panel role event repository', () => {
  it('reads role events in deterministic creation and rowid order', async () => {
    const { database, calls } = createDatabase([validRow]);
    await expect(listRoleEvents(database)).resolves.toEqual([validRow]);
    expect(calls[0].sql).toContain('rowid AS sequence');
    expect(calls[0].sql).toContain('ORDER BY created_at ASC, rowid ASC');
    expect(calls[0].values).toEqual([10001]);
  });

  it('scopes a role history query to supplied target user IDs', async () => {
    const { database, calls } = createDatabase([validRow]);
    await expect(listRoleEvents(database, ['user-1', 'user-2'])).resolves.toEqual([validRow]);
    expect(calls[0].sql).toContain('target_user_id IN (?, ?)');
    expect(calls[0].values).toEqual(['user-1', 'user-2', 10001]);
  });

  it('returns an empty list without querying for an empty target set', async () => {
    const { database, calls } = createDatabase([]);
    await expect(listRoleEvents(database, [])).resolves.toEqual([]);
    expect(calls).toEqual([]);
  });

  it('fails closed when stored role events are malformed', async () => {
    const { database } = createDatabase([{ ...validRow, role: 'owner' }]);
    await expect(listRoleEvents(database)).rejects.toThrow(RoleRepositoryError);
  });

  it('loads bounded per-user history newest first', async () => {
    const { database, calls } = createDatabase([validRow]);
    await expect(listRoleEventHistory(database, 'user-1', 25)).resolves.toEqual([validRow]);
    expect(calls[0].sql).toContain('WHERE target_user_id = ?');
    expect(calls[0].sql).toContain('ORDER BY created_at DESC, rowid DESC LIMIT ?');
    expect(calls[0].values).toEqual(['user-1', 25]);
  });

  it('rejects invalid target IDs and history limits outside the supported bound', async () => {
    const { database } = createDatabase([]);
    await expect(listRoleEventHistory(database, '', 10)).rejects.toThrow(RangeError);
    await expect(listRoleEventHistory(database, 'user-1', 0)).rejects.toThrow(RangeError);
    await expect(listRoleEventHistory(database, 'user-1', 101)).rejects.toThrow(RangeError);
  });
});
