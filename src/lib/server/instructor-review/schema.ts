import { sql } from 'drizzle-orm';
import { check, index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

/**
 * Dedicated instructor-review store. Deliberately has no FK to AUTH_DB:
 * D1 databases cannot enforce cross-database identity references. The server
 * derives reviewer identity from the verified Better Auth session.
 */
export const instructorReviewEvents = sqliteTable(
  'instructor_review_events',
  {
    id: text('id').primaryKey(),
    lessonId: text('lesson_id').notNull(),
    curriculumReleaseId: text('curriculum_release_id').notNull(),
    lessonContentSha256: text('lesson_content_sha256').notNull(),
    rubricVersion: integer('rubric_version').notNull(),
    reviewerUserId: text('reviewer_user_id').notNull(),
    reviewerEmailSnapshot: text('reviewer_email_snapshot').notNull(),
    decision: text('decision', {
      enum: ['approve', 'request_changes', 'reject']
    }).notNull(),
    findingsJson: text('findings_json').notNull(),
    comments: text('comments'),
    createdAt: integer('created_at').notNull()
  },
  (table) => [
    index('instructor_review_events_lesson_revision_idx').on(
      table.curriculumReleaseId,
      table.lessonId,
      table.lessonContentSha256,
      table.createdAt
    ),
    index('instructor_review_events_reviewer_idx').on(
      table.reviewerUserId,
      table.createdAt
    ),
    check(
      'instructor_review_events_sha256_format',
      sql.raw("length(lesson_content_sha256) = 64 and lesson_content_sha256 not glob '*[^0-9a-f]*'")
    ),
    check('instructor_review_events_rubric_positive', sql.raw('rubric_version > 0')),
    check(
      'instructor_review_events_identity_lengths',
      sql.raw('length(reviewer_user_id) between 1 and 128 and length(reviewer_email_snapshot) between 3 and 320')
    ),
    check(
      'instructor_review_events_findings_json_valid',
      sql.raw('json_valid(findings_json)')
    ),
    check(
      'instructor_review_events_comments_length',
      sql.raw('comments is null or length(comments) <= 5000')
    )
  ]
);
