-- Isolated instructor review database. Never apply this migration to AUTH_DB or
-- the learner-domain DB. Identity is verified by the Worker before each write.
CREATE TABLE IF NOT EXISTS instructor_review_events (
  id TEXT PRIMARY KEY NOT NULL,
  lesson_id TEXT NOT NULL CHECK (length(lesson_id) BETWEEN 1 AND 160),
  curriculum_release_id TEXT NOT NULL CHECK (length(curriculum_release_id) BETWEEN 1 AND 80),
  lesson_content_sha256 TEXT NOT NULL
    CHECK (length(lesson_content_sha256) = 64 AND lesson_content_sha256 NOT GLOB '*[^0-9a-f]*'),
  rubric_version INTEGER NOT NULL CHECK (rubric_version > 0),
  reviewer_user_id TEXT NOT NULL CHECK (length(reviewer_user_id) BETWEEN 1 AND 128),
  reviewer_email_snapshot TEXT NOT NULL CHECK (length(reviewer_email_snapshot) BETWEEN 3 AND 320),
  decision TEXT NOT NULL CHECK (decision IN ('approve', 'request_changes', 'reject')),
  findings_json TEXT NOT NULL CHECK (json_valid(findings_json)),
  comments TEXT CHECK (comments IS NULL OR length(comments) <= 5000),
  created_at INTEGER NOT NULL CHECK (created_at > 0)
);

CREATE INDEX IF NOT EXISTS instructor_review_events_lesson_revision_idx
  ON instructor_review_events (curriculum_release_id, lesson_id, lesson_content_sha256, created_at);
CREATE INDEX IF NOT EXISTS instructor_review_events_reviewer_idx
  ON instructor_review_events (reviewer_user_id, created_at);

-- Enforce append-only history at the database boundary, not by convention.
CREATE TRIGGER IF NOT EXISTS instructor_review_events_no_update
BEFORE UPDATE ON instructor_review_events
BEGIN
  SELECT RAISE(ABORT, 'instructor review events are append-only');
END;

CREATE TRIGGER IF NOT EXISTS instructor_review_events_no_delete
BEFORE DELETE ON instructor_review_events
BEGIN
  SELECT RAISE(ABORT, 'instructor review events are append-only');
END;
