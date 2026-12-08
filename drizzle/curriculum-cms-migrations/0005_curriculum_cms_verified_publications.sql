-- Record only a GitHub merge whose exact merge-commit curriculum matches the immutable CMS candidate.
-- This is a separate append-only verification record; it does not mutate Git or stamp publishedAt.
CREATE TABLE IF NOT EXISTS curriculum_cms_publication_verifications (
  id TEXT PRIMARY KEY NOT NULL,
  candidate_id TEXT NOT NULL UNIQUE REFERENCES curriculum_cms_publications(candidate_id) ON DELETE RESTRICT,
  pull_request_number INTEGER NOT NULL CHECK(pull_request_number > 0),
  merge_commit_sha TEXT NOT NULL CHECK(length(merge_commit_sha) = 40),
  merged_at TEXT NOT NULL CHECK(length(merged_at) BETWEEN 20 AND 40),
  verified_at INTEGER NOT NULL CHECK(verified_at > 0),
  content_sha256 TEXT NOT NULL CHECK(length(content_sha256) = 64),
  actor_user_id TEXT NOT NULL CHECK(length(actor_user_id) BETWEEN 1 AND 128),
  actor_email_snapshot TEXT NOT NULL CHECK(length(actor_email_snapshot) BETWEEN 3 AND 320),
  created_at INTEGER NOT NULL CHECK(created_at > 0)
);
CREATE INDEX IF NOT EXISTS curriculum_cms_publication_verifications_verified_idx
  ON curriculum_cms_publication_verifications(verified_at DESC);
CREATE TRIGGER IF NOT EXISTS curriculum_cms_publication_verifications_no_update
  BEFORE UPDATE ON curriculum_cms_publication_verifications
  BEGIN SELECT RAISE(ABORT,'verified curriculum publications cannot be updated'); END;
CREATE TRIGGER IF NOT EXISTS curriculum_cms_publication_verifications_no_delete
  BEFORE DELETE ON curriculum_cms_publication_verifications
  BEGIN SELECT RAISE(ABORT,'verified curriculum publications cannot be deleted'); END;
