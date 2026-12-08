import { describe, expect, it } from 'vitest';
import {
  fingerprintLessonContent,
  INSTRUCTOR_REVIEW_DIMENSIONS,
  validateInstructorReviewSubmission
} from './domain';

const validSubmission = {
  decision: 'approve',
  findings: INSTRUCTOR_REVIEW_DIMENSIONS.map((dimension) => ({
    dimension,
    outcome: 'pass',
    rationale: 'Reviewed against the authored lesson.'
  }))
};

describe('instructor review domain', () => {
  it('canonicalizes object keys before fingerprinting', async () => {
    await expect(fingerprintLessonContent({ b: 2, a: { y: 1, x: 0 } }))
      .resolves.toBe(await fingerprintLessonContent({ a: { x: 0, y: 1 }, b: 2 }));
  });

  it('changes the fingerprint when authored lesson content changes', async () => {
    await expect(fingerprintLessonContent({ title: 'A', blocks: ['one'] }))
      .resolves.not.toBe(await fingerprintLessonContent({ title: 'A', blocks: ['two'] }));
  });

  it('preserves array order in canonical lesson content', async () => {
    await expect(fingerprintLessonContent({ blocks: ['one', 'two'] }))
      .resolves.not.toBe(await fingerprintLessonContent({ blocks: ['two', 'one'] }));
  });

  it('requires all eight unique rubric dimensions', () => {
    expect(() => validateInstructorReviewSubmission({
      ...validSubmission,
      findings: validSubmission.findings.slice(1)
    })).toThrow(/every rubric dimension/i);
  });

  it('requires a rationale for not-applicable findings', () => {
    const findings = validSubmission.findings.map((finding, index) =>
      index === 0 ? { ...finding, outcome: 'not_applicable', rationale: '  ' } : finding
    );
    expect(() => validateInstructorReviewSubmission({ ...validSubmission, findings }))
      .toThrow(/require a rationale/i);
  });

  it('rejects duplicate rubric dimensions and oversized comments', () => {
    const duplicate = validSubmission.findings.map((finding, index) =>
      index === 1 ? { ...finding, dimension: validSubmission.findings[0].dimension } : finding
    );
    expect(() => validateInstructorReviewSubmission({ ...validSubmission, findings: duplicate }))
      .toThrow(/unique/i);
    expect(() => validateInstructorReviewSubmission({ ...validSubmission, comments: 'x'.repeat(5001) }))
      .toThrow(/5000/i);
  });

  it('rejects unsupported values in authored lesson data', async () => {
    await expect(fingerprintLessonContent({ value: Number.NaN })).rejects.toThrow(/non-finite/i);
    const cyclic: Record<string, unknown> = {};
    cyclic.self = cyclic;
    await expect(fingerprintLessonContent(cyclic)).rejects.toThrow(/cycles/i);
  });
});
