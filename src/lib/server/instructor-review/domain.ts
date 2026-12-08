import { isAuthorizedInstructor, type InstructorIdentity } from '../instructor-access';

export const INSTRUCTOR_REVIEW_RUBRIC_VERSION = 1;

export const INSTRUCTOR_REVIEW_DIMENSIONS = [
  'musical_accuracy',
  'pedagogical_quality',
  'exercise_quality',
  'skill_alignment',
  'assessment_validity',
  'accessibility_and_inclusion',
  'references_and_rights',
  'cross_curriculum_coherence'
] as const;

export type InstructorReviewDimension = (typeof INSTRUCTOR_REVIEW_DIMENSIONS)[number];
export type InstructorReviewOutcome = 'pass' | 'needs_changes' | 'not_applicable';
export type InstructorReviewDecision = 'approve' | 'request_changes' | 'reject';

export interface InstructorReviewFinding {
  dimension: InstructorReviewDimension;
  outcome: InstructorReviewOutcome;
  rationale: string;
}

export interface InstructorReviewSubmission {
  decision: InstructorReviewDecision;
  findings: InstructorReviewFinding[];
  comments?: string;
}

export interface InstructorReviewEvent {
  id: string;
  lessonId: string;
  curriculumReleaseId: string;
  lessonContentSha256: string;
  rubricVersion: number;
  reviewerUserId: string;
  reviewerEmailSnapshot: string;
  decision: InstructorReviewDecision;
  findings: InstructorReviewFinding[];
  comments: string | null;
  createdAt: number;
}

function canonicalize(value: unknown, ancestors = new Set<object>()): string {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') {
    return JSON.stringify(value) ?? 'null';
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new TypeError('Lesson content contains a non-finite number.');
    return JSON.stringify(value) ?? 'null';
  }
  if (Array.isArray(value)) {
    if (ancestors.has(value)) throw new TypeError('Lesson content must not contain cycles.');
    ancestors.add(value);
    const result = '[' + value.map((item) => canonicalize(item, ancestors)).join(',') + ']';
    ancestors.delete(value);
    return result;
  }
  if (typeof value === 'object') {
    const object = value as Record<string, unknown>;
    if (ancestors.has(object)) throw new TypeError('Lesson content must not contain cycles.');
    ancestors.add(object);
    const entries = Object.keys(object).sort().map((key) => {
      const item = object[key];
      if (item === undefined) throw new TypeError('Lesson content must not contain undefined values.');
      return JSON.stringify(key) + ':' + canonicalize(item, ancestors);
    });
    ancestors.delete(object);
    return '{' + entries.join(',') + '}';
  }
  throw new TypeError('Lesson content contains an unsupported value.');
}

/** Stable across object-key insertion order; arrays retain authored order. */
export function canonicalizeLessonContent(lesson: unknown): string {
  return canonicalize(lesson);
}

export async function fingerprintLessonContent(lesson: unknown): Promise<string> {
  const bytes = new TextEncoder().encode(canonicalizeLessonContent(lesson));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function validateInstructorReviewSubmission(
  input: unknown
): InstructorReviewSubmission {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new TypeError('Review submission must be an object.');
  }
  const value = input as Record<string, unknown>;
  const decisions: InstructorReviewDecision[] = ['approve', 'request_changes', 'reject'];
  if (!decisions.includes(value.decision as InstructorReviewDecision)) {
    throw new TypeError('Review decision is invalid.');
  }
  if (!Array.isArray(value.findings) || value.findings.length !== INSTRUCTOR_REVIEW_DIMENSIONS.length) {
    throw new TypeError('A finding is required for every rubric dimension.');
  }

  const seen = new Set<string>();
  const findings = value.findings.map((raw): InstructorReviewFinding => {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new TypeError('Each rubric finding must be an object.');
    }
    const finding = raw as Record<string, unknown>;
    if (!INSTRUCTOR_REVIEW_DIMENSIONS.includes(finding.dimension as InstructorReviewDimension)) {
      throw new TypeError('Rubric dimension is invalid.');
    }
    const dimension = finding.dimension as InstructorReviewDimension;
    if (seen.has(dimension)) throw new TypeError('Rubric dimensions must be unique.');
    seen.add(dimension);
    if (!['pass', 'needs_changes', 'not_applicable'].includes(String(finding.outcome))) {
      throw new TypeError('Rubric outcome is invalid.');
    }
    if (typeof finding.rationale !== 'string' || finding.rationale.trim().length > 2000) {
      throw new TypeError('Rubric rationale must be text of at most 2000 characters.');
    }
    const outcome = finding.outcome as InstructorReviewOutcome;
    if (outcome === 'not_applicable' && finding.rationale.trim().length < 3) {
      throw new TypeError('Not-applicable findings require a rationale.');
    }
    return { dimension, outcome, rationale: finding.rationale.trim() };
  });
  if (seen.size !== INSTRUCTOR_REVIEW_DIMENSIONS.length) {
    throw new TypeError('A finding is required for every rubric dimension.');
  }

  if (value.comments !== undefined && value.comments !== null && typeof value.comments !== 'string') {
    throw new TypeError('Review comments must be text.');
  }
  const comments = typeof value.comments === 'string' ? value.comments.trim() : undefined;
  if (comments && comments.length > 5000) throw new TypeError('Review comments exceed 5000 characters.');

  return {
    decision: value.decision as InstructorReviewDecision,
    findings,
    ...(comments ? { comments } : {})
  };
}

export function assertAuthorizedReviewSubmission(
  identity: InstructorIdentity | null | undefined,
  allowlist: string | undefined
): asserts identity is InstructorIdentity {
  if (!isAuthorizedInstructor(identity, allowlist)) {
    throw new Error('Instructor authorization required.');
  }
}
