-- Reviewer self-erasure is narrowly scoped to the authenticated reviewer's
-- own events. The request receipt contains no review content or lesson data.
CREATE TABLE IF NOT EXISTS instructor_review_deletion_requests (
  id TEXT PRIMARY KEY NOT NULL,
  reviewer_user_id TEXT NOT NULL CHECK (length(reviewer_user_id) BETWEEN 1 AND 128),
  requested_at INTEGER NOT NULL CHECK (requested_at > 0),
  completed_at INTEGER,
  deleted_event_count INTEGER NOT NULL DEFAULT 0 CHECK (deleted_event_count >= 0),
  status TEXT NOT NULL CHECK (
    (status = 'processing' AND completed_at IS NULL) OR
    (status = 'completed' AND completed_at IS NOT NULL)
  )
);

CREATE INDEX IF NOT EXISTS instructor_review_deletion_requests_reviewer_idx
  ON instructor_review_deletion_requests (reviewer_user_id, requested_at);

-- A deletion is permitted only while a matching server-created self-deletion
-- request is processing. Normal application deletes remain rejected.
DROP TRIGGER IF EXISTS instructor_review_events_no_delete;
CREATE TRIGGER instructor_review_events_no_delete
BEFORE DELETE ON instructor_review_events
WHEN NOT EXISTS (
  SELECT 1
  FROM instructor_review_deletion_requests
  WHERE reviewer_user_id = OLD.reviewer_user_id
    AND status = 'processing'
)
BEGIN
  SELECT RAISE(ABORT, 'instructor review events require an authorized self-deletion request');
END;

-- Receipts may transition once from processing to completed. Identity and
-- request timestamp cannot be changed, and completed receipts are immutable.
CREATE TRIGGER instructor_review_deletion_requests_transition_only
BEFORE UPDATE ON instructor_review_deletion_requests
WHEN NOT (
  OLD.status = 'processing'
  AND NEW.status = 'completed'
  AND NEW.id = OLD.id
  AND NEW.reviewer_user_id = OLD.reviewer_user_id
  AND NEW.requested_at = OLD.requested_at
  AND OLD.completed_at IS NULL
  AND NEW.completed_at IS NOT NULL
  AND NEW.deleted_event_count >= 0
)
BEGIN
  SELECT RAISE(ABORT, 'deletion receipt transition is not allowed');
END;

CREATE TRIGGER instructor_review_deletion_requests_no_delete
BEFORE DELETE ON instructor_review_deletion_requests
BEGIN
  SELECT RAISE(ABORT, 'deletion receipts are retained as minimal audit records');
END;
