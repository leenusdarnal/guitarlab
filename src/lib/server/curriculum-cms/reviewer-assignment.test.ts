import { describe, expect, it } from 'vitest';
import {
  isReviewerAssignedToRevision,
  listAssignedReviewerRevisions
} from './reviewer-assignment';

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

describe('revision-scoped instructor reviewer assignments', () => {
  it('requires the latest workflow event to assign the exact revision to this reviewer', async () => {
    const assigned = createDatabase({
      eventType: 'review_assigned',
      assignedReviewerUserId: 'reviewer-1'
    });
    await expect(isReviewerAssignedToRevision(
      assigned.database,
      'revision-1',
      'reviewer-1'
    )).resolves.toBe(true);
    expect(assigned.calls[0].values).toEqual(['revision-1']);
    expect(assigned.calls[0].sql).toContain('ORDER BY created_at DESC, rowid DESC LIMIT 1');

    const reassigned = createDatabase({
      eventType: 'review_assigned',
      assignedReviewerUserId: 'reviewer-2'
    });
    await expect(isReviewerAssignedToRevision(
      reassigned.database,
      'revision-1',
      'reviewer-1'
    )).resolves.toBe(false);
  });

  it('revokes access when a later workflow event closes the assignment', async () => {
    const closed = createDatabase({
      eventType: 'changes_requested',
      assignedReviewerUserId: 'reviewer-1'
    });
    await expect(isReviewerAssignedToRevision(
      closed.database,
      'revision-1',
      'reviewer-1'
    )).resolves.toBe(false);
  });

  it('lists only the latest active assignments for one reviewer', async () => {
    const { database, calls } = createDatabase(null, [{
      revisionId: 'revision-1',
      draftId: 'draft-1',
      draftTitle: 'Intervals',
      revisionNumber: 3,
      changeSummary: 'Review interval lesson',
      assignedAt: 200
    }]);
    await expect(listAssignedReviewerRevisions(database, 'reviewer-1', 50)).resolves.toEqual([{
      revisionId: 'revision-1',
      draftId: 'draft-1',
      draftTitle: 'Intervals',
      revisionNumber: 3,
      changeSummary: 'Review interval lesson',
      assignedAt: 200
    }]);
    expect(calls[0].sql).toContain("event_type = 'review_assigned'");
    expect(calls[0].sql).toContain('NOT EXISTS');
    expect(calls[0].sql).toContain('assigned_reviewer_user_id = ?');
    expect(calls[0].values).toEqual(['reviewer-1', 50]);
  });

  it('rejects invalid reviewer IDs and unbounded assignment page sizes', async () => {
    const { database } = createDatabase(null, []);
    await expect(listAssignedReviewerRevisions(database, '', 10)).rejects.toThrow(RangeError);
    await expect(listAssignedReviewerRevisions(database, 'reviewer-1', 0)).rejects.toThrow(RangeError);
    await expect(listAssignedReviewerRevisions(database, 'reviewer-1', 101)).rejects.toThrow(RangeError);
  });
});
