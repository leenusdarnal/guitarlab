-- Request IDs make role-change retries idempotent without mutating event history.
-- NULL remains valid for legacy events and fixtures that predate idempotency keys.
ALTER TABLE curriculum_cms_role_events ADD COLUMN request_id TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS curriculum_cms_role_events_request_id_unique_idx
  ON curriculum_cms_role_events(request_id)
  WHERE request_id IS NOT NULL;
