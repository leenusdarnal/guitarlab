-- Git-backed release proposals are staged as an idempotent saga.
-- This records the GitHub draft PR hand-off only; it does not merge or publish.
CREATE TABLE IF NOT EXISTS curriculum_cms_publications (
  candidate_id TEXT PRIMARY KEY NOT NULL REFERENCES curriculum_cms_release_candidates(id) ON DELETE RESTRICT,
  status TEXT NOT NULL CHECK(status IN ('preparing','pr_open','pr_closed','failed')),
  branch_name TEXT NOT NULL UNIQUE CHECK(length(branch_name) BETWEEN 1 AND 200),
  lease_token TEXT,
  lease_expires_at INTEGER,
  base_commit_sha TEXT,
  commit_sha TEXT,
  pull_request_number INTEGER,
  pull_request_url TEXT,
  error_message TEXT CHECK(error_message IS NULL OR length(error_message) <= 2000),
  actor_user_id TEXT NOT NULL CHECK(length(actor_user_id) BETWEEN 1 AND 128),
  actor_email_snapshot TEXT NOT NULL CHECK(length(actor_email_snapshot) BETWEEN 3 AND 320),
  created_at INTEGER NOT NULL CHECK(created_at > 0),
  updated_at INTEGER NOT NULL CHECK(updated_at >= created_at),
  CHECK (
    (status = 'preparing' AND lease_token IS NOT NULL AND lease_expires_at IS NOT NULL
      AND pull_request_number IS NULL AND pull_request_url IS NULL)
    OR
    (status IN ('pr_open','pr_closed') AND lease_token IS NULL AND lease_expires_at IS NULL
      AND base_commit_sha IS NOT NULL AND commit_sha IS NOT NULL
      AND pull_request_number IS NOT NULL AND pull_request_url IS NOT NULL)
    OR
    (status = 'failed' AND lease_token IS NULL AND lease_expires_at IS NULL
      AND error_message IS NOT NULL)
  )
);
CREATE INDEX IF NOT EXISTS curriculum_cms_publications_status_idx
  ON curriculum_cms_publications(status, updated_at DESC);
CREATE TRIGGER IF NOT EXISTS curriculum_cms_publications_transition_guard
  BEFORE UPDATE ON curriculum_cms_publications
  WHEN NOT (
    (OLD.status = 'failed' AND NEW.status = 'preparing')
    OR
    (OLD.status = 'preparing' AND NEW.status = 'preparing'
      AND OLD.lease_expires_at < NEW.updated_at)
    OR
    (OLD.status = 'preparing' AND NEW.status IN ('pr_open','pr_closed','failed'))
  )
  BEGIN SELECT RAISE(ABORT,'invalid curriculum CMS publication state transition'); END;
CREATE TRIGGER IF NOT EXISTS curriculum_cms_publications_no_delete
  BEFORE DELETE ON curriculum_cms_publications
  BEGIN SELECT RAISE(ABORT,'curriculum CMS publication history cannot be deleted'); END;
