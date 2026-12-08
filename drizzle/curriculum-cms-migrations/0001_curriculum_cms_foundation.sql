-- Dedicated editorial database. Never apply to AUTH_DB, INSTRUCTOR_REVIEW_DB, or learner DB.
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS curriculum_cms_drafts (
 id TEXT PRIMARY KEY NOT NULL CHECK(length(id) BETWEEN 1 AND 80),
 title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 200),
 status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','in_review','approved','archived')),
 current_revision_id TEXT,
 created_by_user_id TEXT NOT NULL CHECK(length(created_by_user_id) BETWEEN 1 AND 128),
 created_by_email_snapshot TEXT NOT NULL CHECK(length(created_by_email_snapshot) BETWEEN 3 AND 320),
 created_at INTEGER NOT NULL CHECK(created_at > 0),
 updated_at INTEGER NOT NULL CHECK(updated_at >= created_at)
);
CREATE TABLE IF NOT EXISTS curriculum_cms_revisions (
 id TEXT PRIMARY KEY NOT NULL CHECK(length(id) BETWEEN 1 AND 80),
 draft_id TEXT NOT NULL REFERENCES curriculum_cms_drafts(id) ON DELETE RESTRICT,
 parent_revision_id TEXT REFERENCES curriculum_cms_revisions(id) ON DELETE RESTRICT,
 revision_number INTEGER NOT NULL CHECK(revision_number > 0),
 content_json TEXT NOT NULL CHECK(json_valid(content_json)),
 content_sha256 TEXT NOT NULL CHECK(length(content_sha256)=64 AND content_sha256 NOT GLOB '*[^0-9a-f]*'),
 schema_version INTEGER NOT NULL CHECK(schema_version > 0),
 change_summary TEXT NOT NULL CHECK(length(change_summary) BETWEEN 1 AND 2000),
 author_user_id TEXT NOT NULL CHECK(length(author_user_id) BETWEEN 1 AND 128),
 author_email_snapshot TEXT NOT NULL CHECK(length(author_email_snapshot) BETWEEN 3 AND 320),
 created_at INTEGER NOT NULL CHECK(created_at > 0),
 UNIQUE(draft_id, revision_number),
 UNIQUE(draft_id, id)
);
CREATE INDEX IF NOT EXISTS curriculum_cms_revisions_draft_history_idx ON curriculum_cms_revisions(draft_id, revision_number DESC);
CREATE INDEX IF NOT EXISTS curriculum_cms_revisions_parent_idx ON curriculum_cms_revisions(parent_revision_id);
CREATE TRIGGER IF NOT EXISTS curriculum_cms_revisions_no_update BEFORE UPDATE ON curriculum_cms_revisions BEGIN SELECT RAISE(ABORT,'curriculum CMS revisions are immutable'); END;
CREATE TRIGGER IF NOT EXISTS curriculum_cms_revisions_no_delete BEFORE DELETE ON curriculum_cms_revisions BEGIN SELECT RAISE(ABORT,'curriculum CMS revisions are immutable'); END;
CREATE TABLE IF NOT EXISTS curriculum_cms_role_events (
 id TEXT PRIMARY KEY NOT NULL,
 target_user_id TEXT NOT NULL CHECK(length(target_user_id) BETWEEN 1 AND 128),
 target_email_snapshot TEXT NOT NULL CHECK(length(target_email_snapshot) BETWEEN 3 AND 320),
 role TEXT NOT NULL CHECK(role IN ('super_admin','curriculum_admin','editor','instructor_reviewer','release_manager','read_only_auditor')),
 action TEXT NOT NULL CHECK(action IN ('grant','revoke')),
 actor_user_id TEXT NOT NULL CHECK(length(actor_user_id) BETWEEN 1 AND 128),
 actor_email_snapshot TEXT NOT NULL CHECK(length(actor_email_snapshot) BETWEEN 3 AND 320),
 reason TEXT NOT NULL CHECK(length(reason) BETWEEN 1 AND 2000),
 created_at INTEGER NOT NULL CHECK(created_at > 0)
);
CREATE INDEX IF NOT EXISTS curriculum_cms_role_events_target_idx ON curriculum_cms_role_events(target_user_id, role, created_at DESC);
CREATE TRIGGER IF NOT EXISTS curriculum_cms_role_events_no_update BEFORE UPDATE ON curriculum_cms_role_events BEGIN SELECT RAISE(ABORT,'curriculum CMS role events are append-only'); END;
CREATE TRIGGER IF NOT EXISTS curriculum_cms_role_events_no_delete BEFORE DELETE ON curriculum_cms_role_events BEGIN SELECT RAISE(ABORT,'curriculum CMS role events are append-only'); END;
CREATE TABLE IF NOT EXISTS curriculum_cms_workflow_events (
 id TEXT PRIMARY KEY NOT NULL,
 draft_id TEXT NOT NULL REFERENCES curriculum_cms_drafts(id) ON DELETE RESTRICT,
 revision_id TEXT NOT NULL REFERENCES curriculum_cms_revisions(id) ON DELETE RESTRICT,
 event_type TEXT NOT NULL CHECK(event_type IN ('submitted','review_assigned','changes_requested','approved','rejected','withdrawn')),
 assigned_reviewer_user_id TEXT,
 actor_user_id TEXT NOT NULL CHECK(length(actor_user_id) BETWEEN 1 AND 128),
 actor_email_snapshot TEXT NOT NULL CHECK(length(actor_email_snapshot) BETWEEN 3 AND 320),
 reason TEXT CHECK(reason IS NULL OR length(reason) <= 2000),
 created_at INTEGER NOT NULL CHECK(created_at > 0)
);
CREATE INDEX IF NOT EXISTS curriculum_cms_workflow_events_revision_idx ON curriculum_cms_workflow_events(revision_id, created_at DESC);
CREATE TRIGGER IF NOT EXISTS curriculum_cms_workflow_events_no_update BEFORE UPDATE ON curriculum_cms_workflow_events BEGIN SELECT RAISE(ABORT,'curriculum CMS workflow events are append-only'); END;
CREATE TRIGGER IF NOT EXISTS curriculum_cms_workflow_events_no_delete BEFORE DELETE ON curriculum_cms_workflow_events BEGIN SELECT RAISE(ABORT,'curriculum CMS workflow events are append-only'); END;
CREATE TABLE IF NOT EXISTS curriculum_cms_audit_events (
 id TEXT PRIMARY KEY NOT NULL,
 actor_user_id TEXT NOT NULL CHECK(length(actor_user_id) BETWEEN 1 AND 128),
 actor_email_snapshot TEXT NOT NULL CHECK(length(actor_email_snapshot) BETWEEN 3 AND 320),
 action TEXT NOT NULL CHECK(length(action) BETWEEN 1 AND 120),
 target_type TEXT NOT NULL CHECK(length(target_type) BETWEEN 1 AND 80),
 target_id TEXT CHECK(target_id IS NULL OR length(target_id) <= 160),
 reason TEXT CHECK(reason IS NULL OR length(reason) <= 2000),
 metadata_json TEXT NOT NULL DEFAULT '{}' CHECK(json_valid(metadata_json)),
 created_at INTEGER NOT NULL CHECK(created_at > 0)
);
CREATE INDEX IF NOT EXISTS curriculum_cms_audit_events_created_idx ON curriculum_cms_audit_events(created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS curriculum_cms_audit_events_actor_idx ON curriculum_cms_audit_events(actor_user_id, created_at DESC);
CREATE TRIGGER IF NOT EXISTS curriculum_cms_audit_events_no_update BEFORE UPDATE ON curriculum_cms_audit_events BEGIN SELECT RAISE(ABORT,'curriculum CMS audit events are append-only'); END;
CREATE TRIGGER IF NOT EXISTS curriculum_cms_audit_events_no_delete BEFORE DELETE ON curriculum_cms_audit_events BEGIN SELECT RAISE(ABORT,'curriculum CMS audit events are append-only'); END;
