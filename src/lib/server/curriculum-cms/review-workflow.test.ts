import { describe, expect, it } from 'vitest';
import {
  assignCurriculumCmsReviewer,
  decideCurriculumCmsReview
} from './review-workflow';

function createDatabase(changes: number[] = [1, 1, 1]) {
  const statements: Array<{ sql: string; values: unknown[] }> = [];
  const database = {
    prepare(sql: string) {
      return {
        bind(...values: unknown[]) {
          const statement = { sql, values };
          statements.push(statement);
          return statement;
        }
      };
    },
    async batch() {
      return changes.map((count) => ({ meta: { changes: count } }));
    }
  } as unknown as D1Database;
  return { database, statements };
}

const editor = { userId: 'editor-1', email: 'editor@example.com' };
const reviewer = { userId: 'reviewer-1', email: 'reviewer@example.com' };

describe('curriculum CMS reviewer assignment and decisions', () => {
  it('assigns a verified reviewer to the exact current in-review revision', async () => {
    const { database, statements } = createDatabase([1, 1]);
    const result = await assignCurriculumCmsReviewer({
      database, actor: editor, reviewer, draftId: 'draft-1',
      revisionId: 'revision-2', reason: 'Independent curriculum review'
    });
    expect(result.eventId).toBeTruthy();
    expect(statements).toHaveLength(2);
    expect(statements[0].sql).toContain("d.status='in_review' AND d.current_revision_id=?");
    expect(statements[0].values).toEqual([
      result.eventId, 'revision-2', 'reviewer-1', 'editor-1',
      'editor@example.com', 'Independent curriculum review', expect.any(Number),
      'draft-1', 'revision-2', 'revision-2'
    ]);
    expect(statements[1].sql).toContain('WHERE EXISTS');
    expect(statements[1].values[3]).toBe('draft.reviewer_assigned');
  });

  it('rejects self-assignment and missing reasons before writing', async () => {
    const { database, statements } = createDatabase([1, 1]);
    await expect(assignCurriculumCmsReviewer({
      database, actor: editor, reviewer: editor, draftId: 'draft-1',
      revisionId: 'revision-2', reason: 'Independent review'
    })).rejects.toThrow(/themselves/i);
    await expect(assignCurriculumCmsReviewer({
      database, actor: editor, reviewer, draftId: 'draft-1',
      revisionId: 'revision-2', reason: ''
    })).rejects.toThrow(/reason/i);
    expect(statements).toHaveLength(0);
  });

  it('approves only the exact current revision assigned to the acting reviewer', async () => {
    const { database, statements } = createDatabase([1, 1, 1]);
    const result = await decideCurriculumCmsReview({
      database, actor: reviewer, draftId: 'draft-1', revisionId: 'revision-2',
      decision: 'approved', reason: ''
    });
    expect(result.status).toBe('approved');
    expect(statements).toHaveLength(3);
    expect(statements[0].sql).toContain("assigned.assigned_reviewer_user_id=?");
    expect(statements[0].sql).toContain('newer.rowid>assigned.rowid');
    expect(statements[0].values).toEqual([
      result.eventId, 'revision-2', 'approved', 'reviewer-1',
      'reviewer@example.com', null, expect.any(Number),
      'draft-1', 'revision-2', 'revision-2', 'reviewer-1'
    ]);
    expect(statements[1].values[0]).toBe('approved');
    expect(statements[2].sql).toContain('event_type=?');
    expect(statements[2].sql).toContain('status=? AND current_revision_id=?');
    expect(statements[2].values[3]).toBe('draft.review_approved');
  });

  it('returns changes-requested revisions to editable draft status with a reason', async () => {
    const { database, statements } = createDatabase([1, 1, 1]);
    const result = await decideCurriculumCmsReview({
      database, actor: reviewer, draftId: 'draft-1', revisionId: 'revision-2',
      decision: 'changes_requested', reason: 'Clarify the learning objective'
    });
    expect(result.status).toBe('draft');
    expect(statements[1].values[0]).toBe('draft');
    expect(statements[2].values[3]).toBe('draft.changes_requested');
  });

  it('archives rejected drafts and requires a reason for non-approval decisions', async () => {
    const { database, statements } = createDatabase([1, 1, 1]);
    const result = await decideCurriculumCmsReview({
      database, actor: reviewer, draftId: 'draft-1', revisionId: 'revision-2',
      decision: 'rejected', reason: 'Does not meet the curriculum standard'
    });
    expect(result.status).toBe('archived');
    expect(statements[1].values[0]).toBe('archived');
    await expect(decideCurriculumCmsReview({
      database, actor: reviewer, draftId: 'draft-1', revisionId: 'revision-2',
      decision: 'rejected', reason: ''
    })).rejects.toThrow(/reason/i);
  });

  it('fails closed when the assignment or draft changes during a decision', async () => {
    const { database } = createDatabase([0, 0, 1]);
    await expect(decideCurriculumCmsReview({
      database, actor: reviewer, draftId: 'draft-1', revisionId: 'revision-2',
      decision: 'approved', reason: ''
    })).rejects.toThrow(/no longer assigned/i);
  });
});
