import type { InstructorIdentity } from '../instructor-access';
import {
  assertAuthorizedReviewSubmission,
  fingerprintLessonContent,
  INSTRUCTOR_REVIEW_RUBRIC_VERSION,
  validateInstructorReviewSubmission,
  type InstructorReviewEvent,
  type InstructorReviewSubmission
} from './domain';

interface ReviewDatabase {
  prepare(query: string): {
    bind(...values: (string | number | null)[]): {
      run(): Promise<unknown>;
      all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
    };
  };
}

export interface AppendInstructorReviewInput {
  database: ReviewDatabase;
  identity: InstructorIdentity & { id: string };
  allowlist: string | undefined;
  lessonId: string;
  curriculumReleaseId: string;
  lessonContent: unknown;
  submission: unknown;
}

export async function appendInstructorReviewEvent(
  input: AppendInstructorReviewInput
): Promise<InstructorReviewEvent> {
  assertAuthorizedReviewSubmission(input.identity, input.allowlist);
  if (!input.identity.id.trim() || input.identity.id.length > 128) {
    throw new TypeError('Authenticated reviewer ID is invalid.');
  }
  if (!input.lessonId.trim() || input.lessonId.length > 160) {
    throw new TypeError('Lesson ID is invalid.');
  }
  if (!input.curriculumReleaseId.trim() || input.curriculumReleaseId.length > 80) {
    throw new TypeError('Curriculum release ID is invalid.');
  }

  const submission: InstructorReviewSubmission = validateInstructorReviewSubmission(input.submission);
  const lessonContentSha256 = await fingerprintLessonContent(input.lessonContent);
  const event: InstructorReviewEvent = {
    id: crypto.randomUUID(),
    lessonId: input.lessonId,
    curriculumReleaseId: input.curriculumReleaseId,
    lessonContentSha256,
    rubricVersion: INSTRUCTOR_REVIEW_RUBRIC_VERSION,
    reviewerUserId: input.identity.id,
    reviewerEmailSnapshot: input.identity.email.trim().toLowerCase(),
    decision: submission.decision,
    findings: submission.findings,
    comments: submission.comments ?? null,
    createdAt: Date.now()
  };

  await input.database.prepare(
    `INSERT INTO instructor_review_events
      (id, lesson_id, curriculum_release_id, lesson_content_sha256, rubric_version,
       reviewer_user_id, reviewer_email_snapshot, decision, findings_json, comments, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    event.id,
    event.lessonId,
    event.curriculumReleaseId,
    event.lessonContentSha256,
    event.rubricVersion,
    event.reviewerUserId,
    event.reviewerEmailSnapshot,
    event.decision,
    JSON.stringify(event.findings),
    event.comments,
    event.createdAt
  ).run();

  return event;
}

export async function listInstructorReviewHistory(
  database: ReviewDatabase,
  lessonId: string,
  curriculumReleaseId: string
): Promise<InstructorReviewEvent[]> {
  const result = await database.prepare(
    `SELECT id, lesson_id AS lessonId, curriculum_release_id AS curriculumReleaseId,
       lesson_content_sha256 AS lessonContentSha256, rubric_version AS rubricVersion,
       reviewer_user_id AS reviewerUserId, reviewer_email_snapshot AS reviewerEmailSnapshot,
       decision, findings_json AS findingsJson, comments, created_at AS createdAt
     FROM instructor_review_events
     WHERE lesson_id = ? AND curriculum_release_id = ?
     ORDER BY created_at DESC, id DESC`
  ).bind(lessonId, curriculumReleaseId).all<Record<string, unknown>>();

  return (result.results ?? []).map((row) => ({
    id: String(row.id),
    lessonId: String(row.lessonId),
    curriculumReleaseId: String(row.curriculumReleaseId),
    lessonContentSha256: String(row.lessonContentSha256),
    rubricVersion: Number(row.rubricVersion),
    reviewerUserId: String(row.reviewerUserId),
    reviewerEmailSnapshot: String(row.reviewerEmailSnapshot),
    decision: row.decision as InstructorReviewEvent['decision'],
    findings: JSON.parse(String(row.findingsJson)) as InstructorReviewEvent['findings'],
    comments: row.comments === null ? null : String(row.comments),
    createdAt: Number(row.createdAt)
  }));
}
