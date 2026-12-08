-- Immutable, validated candidate bundles. This table is editorial staging only;
-- it does not change the learner-facing Git curriculum or publish a release.
CREATE TABLE IF NOT EXISTS curriculum_cms_release_candidates (
  id TEXT PRIMARY KEY NOT NULL CHECK(length(id) BETWEEN 1 AND 80),
  base_release_id TEXT NOT NULL CHECK(length(base_release_id) BETWEEN 1 AND 120),
  candidate_release_id TEXT NOT NULL CHECK(length(candidate_release_id) BETWEEN 1 AND 120),
  candidate_version TEXT NOT NULL CHECK(length(candidate_version) BETWEEN 1 AND 40),
  content_sha256 TEXT NOT NULL CHECK(length(content_sha256)=64 AND content_sha256 NOT GLOB '*[^0-9a-f]*'),
  source_revision_ids_json TEXT NOT NULL CHECK(json_valid(source_revision_ids_json)),
  bundle_gzip BLOB NOT NULL CHECK(length(bundle_gzip) > 0),
  actor_user_id TEXT NOT NULL CHECK(length(actor_user_id) BETWEEN 1 AND 128),
  actor_email_snapshot TEXT NOT NULL CHECK(length(actor_email_snapshot) BETWEEN 3 AND 320),
  created_at INTEGER NOT NULL CHECK(created_at > 0)
);
CREATE INDEX IF NOT EXISTS curriculum_cms_release_candidates_created_idx
  ON curriculum_cms_release_candidates(created_at DESC);
CREATE TRIGGER IF NOT EXISTS curriculum_cms_release_candidates_no_update
  BEFORE UPDATE ON curriculum_cms_release_candidates
  BEGIN SELECT RAISE(ABORT,'curriculum CMS release candidates are immutable'); END;
CREATE TRIGGER IF NOT EXISTS curriculum_cms_release_candidates_no_delete
  BEFORE DELETE ON curriculum_cms_release_candidates
  BEGIN SELECT RAISE(ABORT,'curriculum CMS release candidates are immutable'); END;
