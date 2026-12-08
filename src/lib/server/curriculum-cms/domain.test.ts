import { describe, expect, it } from 'vitest';
import year1 from '../../../../content/curriculum/year-1-lessons.json';
import year2 from '../../../../content/curriculum/year-2-lessons.json';
import year3 from '../../../../content/curriculum/year-3-specialisation-lessons.json';
import {
  canonicalizeCurriculumSnapshot,
  createCanonicalSnapshot,
  diffCurriculumSnapshots,
  fingerprintCurriculumSnapshot,
  isCurriculumCmsRole,
  validateCmsActor,
  validateChangeSummary,
  validateLessonDraft
} from './domain';

const canonicalLessons = [
  ...year1.lessons,
  ...year2.lessons,
  ...year3.lessons
];
const validLesson = canonicalLessons[0];

describe('curriculum CMS domain', () => {
  it('sorts object keys recursively and preserves array order', () => {
    expect(canonicalizeCurriculumSnapshot({ z: 1, nested: { b: 2, a: 1 }, list: [2, 1] }))
      .toBe('{"list":[2,1],"nested":{"a":1,"b":2},"z":1}');
  });

  it('fingerprints equivalent snapshots identically', async () => {
    const a = await createCanonicalSnapshot({ title: 'Intervals', id: 'lesson-1' });
    const b = await createCanonicalSnapshot({ id: 'lesson-1', title: 'Intervals' });
    expect(a.sha256).toBe(b.sha256);
    expect(a.sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(await fingerprintCurriculumSnapshot(a.json)).toBe(a.sha256);
  });

  it('rejects circular and non-JSON-safe values', () => {
    const circular: Record<string, unknown> = {};
    circular.self = circular;
    expect(() => canonicalizeCurriculumSnapshot(circular)).toThrow(/circular/);
    expect(() => canonicalizeCurriculumSnapshot({ score: Number.NaN })).toThrow(/non-finite/);
    expect(() => canonicalizeCurriculumSnapshot({ value: undefined })).toThrow(/JSON-safe/);
  });

  it('accepts only declared roles', () => {
    expect(isCurriculumCmsRole('super_admin')).toBe(true);
    expect(isCurriculumCmsRole('editor')).toBe(true);
    expect(isCurriculumCmsRole('instructor')).toBe(false);
  });

  it('validates server-derived actors', () => {
    expect(validateCmsActor({ userId: ' admin-1 ', email: 'ADMIN@EXAMPLE.COM ' }))
      .toEqual({ userId: 'admin-1', email: 'admin@example.com' });
    expect(() => validateCmsActor({ userId: '', email: 'admin@example.com' })).toThrow(/ID/);
    expect(() => validateCmsActor({ userId: 'admin', email: 'bad' })).toThrow(/email/);
  });

  it('requires bounded revision summaries', () => {
    expect(validateChangeSummary(' revise lesson ')).toBe('revise lesson');
    expect(() => validateChangeSummary(' ')).toThrow(/summary/);
    expect(() => validateChangeSummary('x'.repeat(2001))).toThrow(/summary/);
  });

  it('accepts every currently authored canonical lesson', () => {
    expect(canonicalLessons.length).toBe(152);
    for (const lesson of canonicalLessons) {
      expect(validateLessonDraft(lesson), lesson.id).toEqual([]);
    }
  });

  it('validates nested lesson fields and JSON Schema constraints', () => {
    const invalid = structuredClone(validLesson) as unknown as {
      exercises: Array<{ durationMinutes: number }>;
      demonstrationOrReference: { steps: string[] };
      lessonBlocks: Array<{ content: unknown }>;
      commonMistakesAndCorrections: Array<Record<string, unknown>>;
    };
    invalid.exercises[0].durationMinutes = 0;
    invalid.demonstrationOrReference.steps = [''];
    invalid.lessonBlocks[0].content = { unsupported: true } as unknown as string;
    invalid.commonMistakesAndCorrections[0].unexpected = 'not allowed';
    const issues = validateLessonDraft(invalid);
    expect(issues.some((issue) => issue.includes('exercises[0].durationMinutes'))).toBe(true);
    expect(issues.some((issue) => issue.includes('demonstrationOrReference.steps[0]'))).toBe(true);
    expect(issues.some((issue) => issue.includes('lessonBlocks[0].content'))).toBe(true);
    expect(issues.some((issue) => issue.includes('commonMistakesAndCorrections[0].unexpected'))).toBe(true);
  });

  it('checks unique skill IDs and accepts a nullable starting tempo', () => {
    const valid = { ...structuredClone(validLesson), startingTempoBpm: null };
    expect(validateLessonDraft(valid)).toEqual([]);
    const invalid = { ...valid, skillIds: [valid.skillIds[0], valid.skillIds[0]] };
    expect(validateLessonDraft(invalid)).toContain('$.skillIds: items must be unique.');
  });

  it('reports added, removed and changed JSON paths for revision comparisons', () => {
    const diff = diffCurriculumSnapshots(
      { title: 'Before', nested: { keep: true, remove: 'old' }, list: [1] },
      { title: 'After', nested: { keep: true, add: 'new' }, list: [1, 2] }
    );
    expect(diff.truncated).toBe(false);
    expect(diff.changes).toEqual(expect.arrayContaining([
      expect.objectContaining({ path: '$.title', kind: 'changed' }),
      expect.objectContaining({ path: '$.nested.add', kind: 'added' }),
      expect.objectContaining({ path: '$.nested.remove', kind: 'removed' }),
      expect.objectContaining({ path: '$.list', kind: 'changed' })
    ]));
  });

  it('bounds large revision comparisons', () => {
    const before = Object.fromEntries(Array.from({ length: 205 }, (_, index) => [`field${index}`, index]));
    const after = Object.fromEntries(Array.from({ length: 205 }, (_, index) => [`field${index}`, index + 1]));
    const diff = diffCurriculumSnapshots(before, after);
    expect(diff.changes).toHaveLength(200);
    expect(diff.truncated).toBe(true);
  });
});
