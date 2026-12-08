import { createCanonicalSnapshot, validateCmsActor, type CmsActor } from './domain';

export interface AssignCurriculumCmsReviewerInput {
  database: D1Database;
  actor: CmsActor;
  reviewer: CmsActor;
  draftId: string;
  revisionId: string;
  reason: string;
}

/** Append a revision-scoped reviewer assignment and audit event atomically. */
export async function assignCurriculumCmsReviewer(
  input: AssignCurriculumCmsReviewerInput
): Promise<{ eventId: string }> {
  const actor = validateCmsActor(input.actor);
  const reviewer = validateCmsActor(input.reviewer);
  const draftId = input.draftId.trim();
  const revisionId = input.revisionId.trim();
  const reason = input.reason.trim();
  if (!draftId || draftId.length > 80 || !revisionId || revisionId.length > 80) {
    throw new TypeError('Draft and revision IDs are required.');
  }
  if (!reason || reason.length > 2000) {
    throw new TypeError('A reviewer assignment reason of 1–2000 characters is required.');
  }
  if (actor.userId === reviewer.userId) {
    throw new TypeError('A curriculum editor cannot assign themselves as the reviewer.');
  }

  const eventId = crypto.randomUUID();
  const auditId = crypto.randomUUID();
  const now = Date.now();
  const metadataJson = (await createCanonicalSnapshot({
    eventId, revisionId, reviewerUserId: reviewer.userId, reviewerEmail: reviewer.email
  })).json;
  const results = await input.database.batch([
    input.database.prepare(`INSERT INTO curriculum_cms_workflow_events
      (id,draft_id,revision_id,event_type,assigned_reviewer_user_id,actor_user_id,actor_email_snapshot,reason,created_at)
      SELECT ?,d.id,?,'review_assigned',?,?,?,?,? FROM curriculum_cms_drafts d
      WHERE d.id=? AND d.status='in_review' AND d.current_revision_id=?
        AND EXISTS (SELECT 1 FROM curriculum_cms_revisions r WHERE r.id=? AND r.draft_id=d.id)`)
      .bind(eventId, revisionId, reviewer.userId, actor.userId, actor.email, reason, now,
        draftId, revisionId, revisionId),
    input.database.prepare(`INSERT INTO curriculum_cms_audit_events
      (id,actor_user_id,actor_email_snapshot,action,target_type,target_id,reason,metadata_json,created_at)
      SELECT ?,?,?,?,?,?,?,?,? WHERE EXISTS (
        SELECT 1 FROM curriculum_cms_workflow_events WHERE id=? AND event_type='review_assigned')`)
      .bind(auditId, actor.userId, actor.email, 'draft.reviewer_assigned',
        'curriculum_revision', revisionId, reason, metadataJson, now, eventId)
  ]);
  if (results.length !== 2 || results.some((result) => result.meta?.changes !== 1)) {
    throw new Error('The revision is no longer awaiting review or changed during reviewer assignment.');
  }
  return { eventId };
}

export type CurriculumCmsReviewDecision = 'approved' | 'rejected' | 'changes_requested';

export interface DecideCurriculumCmsReviewInput {
  database: D1Database;
  actor: CmsActor;
  draftId: string;
  revisionId: string;
  decision: CurriculumCmsReviewDecision;
  reason: string;
}

/**
 * Record a decision only while the actor is the latest assignee of the exact
 * current revision. The decision, draft transition and audit record are atomic.
 */
export async function decideCurriculumCmsReview(
  input: DecideCurriculumCmsReviewInput
): Promise<{ eventId: string; status: 'approved' | 'archived' | 'draft' }> {
  const actor = validateCmsActor(input.actor);
  const draftId = input.draftId.trim();
  const revisionId = input.revisionId.trim();
  const reason = input.reason.trim();
  if (!draftId || draftId.length > 80 || !revisionId || revisionId.length > 80) {
    throw new TypeError('Draft and revision IDs are required.');
  }
  if (!['approved', 'rejected', 'changes_requested'].includes(input.decision)) {
    throw new TypeError('Unsupported curriculum review decision.');
  }
  if (input.decision !== 'approved' && !reason) {
    throw new TypeError('A reason is required when rejecting or requesting changes.');
  }
  if (reason.length > 2000) throw new TypeError('Review decision reason is too long.');

  const nextStatus = input.decision === 'approved'
    ? 'approved'
    : input.decision === 'rejected'
      ? 'archived'
      : 'draft';
  const action = input.decision === 'approved'
    ? 'draft.review_approved'
    : input.decision === 'rejected'
      ? 'draft.review_rejected'
      : 'draft.changes_requested';
  const eventId = crypto.randomUUID();
  const auditId = crypto.randomUUID();
  const now = Date.now();
  const metadataJson = (await createCanonicalSnapshot({
    eventId, revisionId, decision: input.decision
  })).json;

  const results = await input.database.batch([
    input.database.prepare(`INSERT INTO curriculum_cms_workflow_events
      (id,draft_id,revision_id,event_type,assigned_reviewer_user_id,actor_user_id,actor_email_snapshot,reason,created_at)
      SELECT ?,d.id,?, ?,NULL,?,?,?,? FROM curriculum_cms_drafts d
      WHERE d.id=? AND d.status='in_review' AND d.current_revision_id=?
        AND EXISTS (
          SELECT 1 FROM curriculum_cms_workflow_events assigned
          WHERE assigned.revision_id=? AND assigned.event_type='review_assigned'
            AND assigned.assigned_reviewer_user_id=? AND NOT EXISTS (
              SELECT 1 FROM curriculum_cms_workflow_events newer
              WHERE newer.revision_id=assigned.revision_id
                AND (newer.created_at>assigned.created_at
                  OR (newer.created_at=assigned.created_at AND newer.rowid>assigned.rowid))
            )
        )`)
      .bind(eventId, revisionId, input.decision, actor.userId, actor.email, reason || null, now,
        draftId, revisionId, revisionId, actor.userId),
    input.database.prepare(`UPDATE curriculum_cms_drafts SET status=?,updated_at=?
      WHERE id=? AND status='in_review' AND current_revision_id=?
        AND EXISTS (SELECT 1 FROM curriculum_cms_workflow_events e
          WHERE e.id=? AND e.draft_id=? AND e.revision_id=? AND e.actor_user_id=?)`)
      .bind(nextStatus, now, draftId, revisionId, eventId, draftId, revisionId, actor.userId),
    input.database.prepare(`INSERT INTO curriculum_cms_audit_events
      (id,actor_user_id,actor_email_snapshot,action,target_type,target_id,reason,metadata_json,created_at)
      SELECT ?,?,?,?,?,?,?,?,? WHERE EXISTS (
        SELECT 1 FROM curriculum_cms_workflow_events WHERE id=? AND event_type=?)
        AND EXISTS (SELECT 1 FROM curriculum_cms_drafts WHERE id=? AND status=? AND current_revision_id=?)`)
      .bind(auditId, actor.userId, actor.email, action,
        'curriculum_revision', revisionId, reason || null, metadataJson, now,
        eventId, input.decision, draftId, nextStatus, revisionId)
  ]);
  if (results.length !== 3 || results.some((result) => result.meta?.changes !== 1)) {
    throw new Error('The revision is no longer assigned to you or its review state changed. Reload before deciding.');
  }
  return { eventId, status: nextStatus };
}
