export interface AssignedReviewerRevision {
  revisionId: string;
  draftId: string;
  draftTitle: string;
  revisionNumber: number;
  changeSummary: string;
  assignedAt: number;
}

type AssignmentEventRow = {
  eventType?: unknown;
  assignedReviewerUserId?: unknown;
};

type AssignedRevisionRow = {
  revisionId?: unknown;
  draftId?: unknown;
  draftTitle?: unknown;
  revisionNumber?: unknown;
  changeSummary?: unknown;
  assignedAt?: unknown;
};

function validateIdentifier(value: string, label: string): string {
  const id = value.trim();
  if (!id || id.length > 128) throw new RangeError(`Reviewer ${label} is invalid.`);
  return id;
}

function mapAssignedRevision(row: AssignedRevisionRow): AssignedReviewerRevision {
  if (
    typeof row.revisionId !== 'string' ||
    !row.revisionId ||
    typeof row.draftId !== 'string' ||
    !row.draftId ||
    typeof row.draftTitle !== 'string' ||
    typeof row.revisionNumber !== 'number' ||
    !Number.isSafeInteger(row.revisionNumber) ||
    row.revisionNumber < 1 ||
    typeof row.changeSummary !== 'string' ||
    typeof row.assignedAt !== 'number' ||
    !Number.isSafeInteger(row.assignedAt) ||
    row.assignedAt <= 0
  ) {
    throw new Error('Curriculum CMS returned a malformed reviewer assignment.');
  }
  return {
    revisionId: row.revisionId,
    draftId: row.draftId,
    draftTitle: row.draftTitle,
    revisionNumber: row.revisionNumber,
    changeSummary: row.changeSummary,
    assignedAt: row.assignedAt
  };
}

/** Check the latest workflow event for this exact revision, not the draft head. */
export async function isReviewerAssignedToRevision(
  database: D1Database,
  revisionId: string,
  reviewerUserId: string
): Promise<boolean> {
  const id = validateIdentifier(revisionId, 'revision ID');
  const reviewerId = validateIdentifier(reviewerUserId, 'user ID');
  const latest = await database.prepare(
    'SELECT event_type AS eventType, assigned_reviewer_user_id AS assignedReviewerUserId ' +
    'FROM curriculum_cms_workflow_events WHERE revision_id = ? ' +
    'ORDER BY created_at DESC, rowid DESC LIMIT 1'
  ).bind(id).first<AssignmentEventRow>();

  return latest?.eventType === 'review_assigned' &&
    latest.assignedReviewerUserId === reviewerId;
}

/**
 * Return only revisions whose latest workflow event is an assignment to this
 * reviewer. A later reassignment, decision, withdrawal or request-for-changes
 * removes the item from the active review queue.
 */
export async function listAssignedReviewerRevisions(
  database: D1Database,
  reviewerUserId: string,
  limit = 50
): Promise<AssignedReviewerRevision[]> {
  const reviewerId = validateIdentifier(reviewerUserId, 'user ID');
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) {
    throw new RangeError('Reviewer assignment page size must be between 1 and 100.');
  }

  const result = await database.prepare(
    `SELECT workflow.revision_id AS revisionId, workflow.draft_id AS draftId,
       drafts.title AS draftTitle, revisions.revision_number AS revisionNumber,
       revisions.change_summary AS changeSummary, workflow.created_at AS assignedAt
     FROM curriculum_cms_workflow_events AS workflow
     INNER JOIN curriculum_cms_drafts AS drafts ON drafts.id = workflow.draft_id
     INNER JOIN curriculum_cms_revisions AS revisions ON revisions.id = workflow.revision_id
     WHERE workflow.event_type = 'review_assigned'
       AND workflow.assigned_reviewer_user_id = ?
       AND NOT EXISTS (
         SELECT 1 FROM curriculum_cms_workflow_events AS newer
         WHERE newer.revision_id = workflow.revision_id
           AND (newer.created_at > workflow.created_at
             OR (newer.created_at = workflow.created_at AND newer.rowid > workflow.rowid))
       )
     ORDER BY workflow.created_at DESC, workflow.rowid DESC
     LIMIT ?`
  ).bind(reviewerId, limit).all<AssignedRevisionRow>();

  return (result.results ?? []).map(mapAssignedRevision);
}
