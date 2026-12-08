import { describe, expect, it } from 'vitest';
import { transitionCurriculumCmsDraftWorkflow } from './repository';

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

const actor = { userId: 'editor-1', email: 'editor@example.com' };

describe('curriculum CMS review submission transitions', () => {
  it('atomically submits the exact current draft revision and records its audit event', async () => {
    const { database, statements } = createDatabase();
    const result = await transitionCurriculumCmsDraftWorkflow({
      database,
      actor,
      draftId: 'draft-1',
      expectedRevisionId: 'revision-3',
      transition: 'submitted'
    });

    expect(result.status).toBe('in_review');
    expect(result.eventId).toBeTruthy();
    expect(statements).toHaveLength(3);
    expect(statements[0].sql).toContain("d.status=? AND d.current_revision_id=?");
    expect(statements[0].sql).toContain("event_type");
    expect(statements[0].values).toEqual([
      result.eventId, 'revision-3', 'submitted', 'editor-1',
      'editor@example.com', null, expect.any(Number),
      'draft-1', 'draft', 'revision-3', 'revision-3'
    ]);
    expect(statements[1].sql).toContain("SET status=?,updated_at=?");
    expect(statements[1].values).toEqual([
      'in_review', expect.any(Number), 'draft-1', 'draft',
      'revision-3', result.eventId, 'draft-1', 'revision-3'
    ]);
    expect(statements[2].sql).toContain('INSERT INTO curriculum_cms_audit_events');
    expect(statements[2].sql).toContain('WHERE EXISTS');
    expect(statements[2].sql).toContain('status=? AND current_revision_id=?');
    expect(statements[2].values[3]).toBe('draft.submitted_for_review');
  });

  it('withdraws an in-review revision back to draft with an attributable reason', async () => {
    const { database, statements } = createDatabase();
    const result = await transitionCurriculumCmsDraftWorkflow({
      database,
      actor,
      draftId: 'draft-1',
      expectedRevisionId: 'revision-3',
      transition: 'withdrawn',
      reason: 'Need to correct the lesson objectives'
    });

    expect(result.status).toBe('draft');
    expect(statements[0].values).toContain('withdrawn');
    expect(statements[0].values).toContain('in_review');
    expect(statements[2].values[3]).toBe('draft.withdrawn_from_review');
    expect(statements[2].values[6]).toBe('Need to correct the lesson objectives');
  });

  it('rejects stale or invalid transitions when any atomic statement changes no row', async () => {
    const { database } = createDatabase([1, 0, 1]);
    await expect(transitionCurriculumCmsDraftWorkflow({
      database,
      actor,
      draftId: 'draft-1',
      expectedRevisionId: 'revision-3',
      transition: 'submitted'
    })).rejects.toThrow(/changed|workflow state/i);
  });

  it('validates identifiers, actors and bounded reasons before writing', async () => {
    const { database, statements } = createDatabase();
    await expect(transitionCurriculumCmsDraftWorkflow({
      database,
      actor,
      draftId: '',
      expectedRevisionId: 'revision-1',
      transition: 'submitted'
    })).rejects.toThrow(/IDs/);
    await expect(transitionCurriculumCmsDraftWorkflow({
      database,
      actor,
      draftId: 'draft-1',
      expectedRevisionId: 'revision-1',
      transition: 'withdrawn',
      reason: 'x'.repeat(2001)
    })).rejects.toThrow(/reason/i);
    await expect(transitionCurriculumCmsDraftWorkflow({
      database,
      actor: { userId: '', email: 'editor@example.com' },
      draftId: 'draft-1',
      expectedRevisionId: 'revision-1',
      transition: 'submitted'
    })).rejects.toThrow(/actor/i);
    expect(statements).toHaveLength(0);
  });
});
