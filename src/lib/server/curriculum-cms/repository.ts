import { createCanonicalSnapshot, validateChangeSummary, validateCmsActor, type CmsActor } from './domain';

export interface CreateCurriculumCmsDraftInput {
  database: D1Database; actor: CmsActor; title: string; content: unknown;
  schemaVersion: number; changeSummary: string;
}
export interface AppendCurriculumCmsRevisionInput {
  database: D1Database; actor: CmsActor; draftId: string; expectedParentRevisionId: string;
  content: unknown; schemaVersion: number; changeSummary: string;
}
export interface CurriculumCmsRevision {
  id: string; draftId: string; parentRevisionId: string | null; revisionNumber: number;
  content: unknown; contentSha256: string; schemaVersion: number; changeSummary: string;
  authorUserId: string; authorEmailSnapshot: string; createdAt: number;
}
export type CurriculumCmsRevisionSummary = Omit<CurriculumCmsRevision, 'content'>;
export interface CurriculumCmsDraft {
  id: string; title: string; status: string; currentRevisionId: string;
  updatedAt: number; currentRevision: CurriculumCmsRevision | null;
}
function validateTitle(title: string): string {
  const value = title.trim();
  if (!value || value.length > 200) throw new TypeError('Draft title must contain 1–200 characters.');
  return value;
}
function validateSchemaVersion(version: number): number {
  if (!Number.isSafeInteger(version) || version < 1) throw new TypeError('Curriculum schema version must be a positive integer.');
  return version;
}
function mapRevision(row: Record<string, unknown>): CurriculumCmsRevision {
  return {
    id: String(row.id), draftId: String(row.draftId),
    parentRevisionId: row.parentRevisionId === null ? null : String(row.parentRevisionId),
    revisionNumber: Number(row.revisionNumber), content: JSON.parse(String(row.contentJson)) as unknown,
    contentSha256: String(row.contentSha256), schemaVersion: Number(row.schemaVersion),
    changeSummary: String(row.changeSummary), authorUserId: String(row.authorUserId),
    authorEmailSnapshot: String(row.authorEmailSnapshot), createdAt: Number(row.createdAt)
  };
}
const revisionSelect = `SELECT id, draft_id AS draftId, parent_revision_id AS parentRevisionId,
  revision_number AS revisionNumber, content_json AS contentJson, content_sha256 AS contentSha256,
  schema_version AS schemaVersion, change_summary AS changeSummary, author_user_id AS authorUserId,
  author_email_snapshot AS authorEmailSnapshot, created_at AS createdAt FROM curriculum_cms_revisions`;

export async function createCurriculumCmsDraft(input: CreateCurriculumCmsDraftInput): Promise<CurriculumCmsRevision> {
  const actor = validateCmsActor(input.actor);
  const title = validateTitle(input.title);
  const schemaVersion = validateSchemaVersion(input.schemaVersion);
  const changeSummary = validateChangeSummary(input.changeSummary);
  const snapshot = await createCanonicalSnapshot(input.content);
  const now = Date.now();
  const draftId = crypto.randomUUID();
  const revisionId = crypto.randomUUID();
  const results = await input.database.batch([
    input.database.prepare(`INSERT INTO curriculum_cms_drafts
      (id,title,status,current_revision_id,created_by_user_id,created_by_email_snapshot,created_at,updated_at)
      VALUES (?,?,'draft',NULL,?,?,?,?)`).bind(draftId,title,actor.userId,actor.email,now,now),
    input.database.prepare(`INSERT INTO curriculum_cms_revisions
      (id,draft_id,parent_revision_id,revision_number,content_json,content_sha256,schema_version,
       change_summary,author_user_id,author_email_snapshot,created_at)
      VALUES (?,?,NULL,1,?,?,?,?,?,?,?)`).bind(revisionId,draftId,snapshot.json,snapshot.sha256,schemaVersion,changeSummary,actor.userId,actor.email,now),
    input.database.prepare('UPDATE curriculum_cms_drafts SET current_revision_id = ? WHERE id = ? AND current_revision_id IS NULL')
      .bind(revisionId,draftId)
  ]);
  if (results.length !== 3 || results.some((result) => result.meta?.changes !== 1)) {
    throw new Error('Curriculum CMS draft creation did not complete atomically.');
  }
  return { id:revisionId,draftId,parentRevisionId:null,revisionNumber:1,content:JSON.parse(snapshot.json) as unknown,
    contentSha256:snapshot.sha256,schemaVersion,changeSummary,authorUserId:actor.userId,
    authorEmailSnapshot:actor.email,createdAt:now };
}

/** Optimistic concurrency prevents an editor from silently overwriting a newer draft head. */
export async function appendCurriculumCmsRevision(input: AppendCurriculumCmsRevisionInput): Promise<CurriculumCmsRevision> {
  const actor = validateCmsActor(input.actor);
  const draftId = input.draftId.trim();
  const parentId = input.expectedParentRevisionId.trim();
  if (!draftId || draftId.length > 80 || !parentId || parentId.length > 80) throw new TypeError('Draft and expected parent revision IDs are required.');
  const schemaVersion = validateSchemaVersion(input.schemaVersion);
  const changeSummary = validateChangeSummary(input.changeSummary);
  const snapshot = await createCanonicalSnapshot(input.content);
  const revisionId = crypto.randomUUID();
  const now = Date.now();
  const results = await input.database.batch([
    input.database.prepare(`INSERT INTO curriculum_cms_revisions
      (id,draft_id,parent_revision_id,revision_number,content_json,content_sha256,schema_version,
       change_summary,author_user_id,author_email_snapshot,created_at)
      SELECT ?,d.id,?,COALESCE((SELECT MAX(revision_number)+1 FROM curriculum_cms_revisions WHERE draft_id=d.id),1),
       ?,?,?,?,?,?,?,? FROM curriculum_cms_drafts d
      WHERE d.id=? AND d.status='draft' AND d.current_revision_id=? AND EXISTS
       (SELECT 1 FROM curriculum_cms_revisions p WHERE p.id=? AND p.draft_id=d.id)`)
      .bind(revisionId,parentId,snapshot.json,snapshot.sha256,schemaVersion,changeSummary,actor.userId,actor.email,now,draftId,parentId,parentId),
    input.database.prepare(`UPDATE curriculum_cms_drafts SET current_revision_id=?,updated_at=?
      WHERE id=? AND status='draft' AND current_revision_id=? AND EXISTS
       (SELECT 1 FROM curriculum_cms_revisions WHERE id=? AND draft_id=?)`)
      .bind(revisionId,now,draftId,parentId,revisionId,draftId)
  ]);
  if (results.length !== 2 || results.some((result) => result.meta?.changes !== 1)) {
    throw new Error('Draft changed or is no longer editable; reload its latest revision before editing.');
  }
  const revision = await getCurriculumCmsRevision(input.database,revisionId);
  if (!revision) throw new Error('New curriculum revision could not be read back.');
  return revision;
}


export type CurriculumCmsWorkflowTransition = 'submitted' | 'withdrawn';

export interface TransitionCurriculumCmsDraftWorkflowInput {
  database: D1Database;
  actor: CmsActor;
  draftId: string;
  expectedRevisionId: string;
  transition: CurriculumCmsWorkflowTransition;
  reason?: string;
}

/**
 * Move the current immutable draft revision into or out of review.
 * The workflow event, draft status change and audit record are committed in
 * one D1 batch. The current-revision and status predicates make retries and
 * stale forms fail closed.
 */
export async function transitionCurriculumCmsDraftWorkflow(
  input: TransitionCurriculumCmsDraftWorkflowInput
): Promise<{ eventId: string; status: 'in_review' | 'draft' }> {
  const actor = validateCmsActor(input.actor);
  const draftId = input.draftId.trim();
  const revisionId = input.expectedRevisionId.trim();
  if (!draftId || draftId.length > 80 || !revisionId || revisionId.length > 80) {
    throw new TypeError('Draft and expected revision IDs are required.');
  }
  if (input.transition !== 'submitted' && input.transition !== 'withdrawn') {
    throw new TypeError('Unsupported curriculum workflow transition.');
  }
  const reason = input.reason?.trim() || null;
  if (reason && reason.length > 2000) throw new TypeError('Workflow reason is too long.');

  const previousStatus = input.transition === 'submitted' ? 'draft' : 'in_review';
  const nextStatus = input.transition === 'submitted' ? 'in_review' : 'draft';
  const action = input.transition === 'submitted'
    ? 'draft.submitted_for_review'
    : 'draft.withdrawn_from_review';
  const eventId = crypto.randomUUID();
  const auditId = crypto.randomUUID();
  const now = Date.now();
  const metadataJson = (await createCanonicalSnapshot({
    eventId,
    revisionId,
    transition: input.transition
  })).json;

  const results = await input.database.batch([
    input.database.prepare(`INSERT INTO curriculum_cms_workflow_events
      (id,draft_id,revision_id,event_type,assigned_reviewer_user_id,actor_user_id,actor_email_snapshot,reason,created_at)
      SELECT ?,d.id,?,?,NULL,?,?,?,? FROM curriculum_cms_drafts d
      WHERE d.id=? AND d.status=? AND d.current_revision_id=?
        AND EXISTS (SELECT 1 FROM curriculum_cms_revisions r WHERE r.id=? AND r.draft_id=d.id)`)
      .bind(eventId, revisionId, input.transition, actor.userId, actor.email, reason, now,
        draftId, previousStatus, revisionId, revisionId),
    input.database.prepare(`UPDATE curriculum_cms_drafts SET status=?,updated_at=?
      WHERE id=? AND status=? AND current_revision_id=?
        AND EXISTS (SELECT 1 FROM curriculum_cms_workflow_events e WHERE e.id=? AND e.draft_id=? AND e.revision_id=?)`)
      .bind(nextStatus, now, draftId, previousStatus, revisionId, eventId, draftId, revisionId),
    input.database.prepare(`INSERT INTO curriculum_cms_audit_events
      (id,actor_user_id,actor_email_snapshot,action,target_type,target_id,reason,metadata_json,created_at)
      SELECT ?,?,?,?,?,?,?,?,? WHERE EXISTS (
        SELECT 1 FROM curriculum_cms_workflow_events WHERE id=? AND draft_id=? AND revision_id=? AND event_type=?)
        AND EXISTS (SELECT 1 FROM curriculum_cms_drafts WHERE id=? AND status=? AND current_revision_id=?)`)
      .bind(auditId, actor.userId, actor.email, action, 'curriculum_draft', draftId,
        reason, metadataJson, now, eventId, draftId, revisionId, input.transition,
        draftId, nextStatus, revisionId)
  ]);

  if (results.length !== 3 || results.some((result) => result.meta?.changes !== 1)) {
    throw new Error('The draft changed or its workflow state no longer permits this action. Reload before trying again.');
  }
  return { eventId, status: nextStatus };
}

export async function getCurriculumCmsRevision(database: D1Database, revisionId: string): Promise<CurriculumCmsRevision | null> {
  const row = await database.prepare(`${revisionSelect} WHERE id=? LIMIT 1`).bind(revisionId).first<Record<string,unknown>>();
  return row ? mapRevision(row) : null;
}
const revisionSummarySelect = `SELECT id, draft_id AS draftId, parent_revision_id AS parentRevisionId,
  revision_number AS revisionNumber, content_sha256 AS contentSha256,
  schema_version AS schemaVersion, change_summary AS changeSummary, author_user_id AS authorUserId,
  author_email_snapshot AS authorEmailSnapshot, created_at AS createdAt FROM curriculum_cms_revisions`;
function mapRevisionSummary(row: Record<string, unknown>): CurriculumCmsRevisionSummary {
  return {
    id: String(row.id), draftId: String(row.draftId),
    parentRevisionId: row.parentRevisionId === null ? null : String(row.parentRevisionId),
    revisionNumber: Number(row.revisionNumber), contentSha256: String(row.contentSha256),
    schemaVersion: Number(row.schemaVersion), changeSummary: String(row.changeSummary),
    authorUserId: String(row.authorUserId), authorEmailSnapshot: String(row.authorEmailSnapshot),
    createdAt: Number(row.createdAt)
  };
}
export async function listCurriculumCmsDraftRevisions(database: D1Database,draftId: string,limit=50): Promise<CurriculumCmsRevisionSummary[]> {
  if (!Number.isSafeInteger(limit) || limit<1 || limit>100) throw new TypeError('Revision history limit must be between 1 and 100.');
  const result = await database.prepare(`${revisionSummarySelect} WHERE draft_id=? ORDER BY revision_number DESC LIMIT ?`)
    .bind(draftId,limit).all<Record<string,unknown>>();
  return (result.results ?? []).map(mapRevisionSummary);
}
export async function getCurriculumCmsDraft(database: D1Database,draftId: string): Promise<CurriculumCmsDraft | null> {
  const row=await database.prepare(`SELECT id,title,status,current_revision_id AS currentRevisionId,updated_at AS updatedAt
    FROM curriculum_cms_drafts WHERE id=? LIMIT 1`).bind(draftId).first<Record<string,unknown>>();
  if(!row) return null;
  const currentRevisionId=String(row.currentRevisionId ?? '');
  const currentRevision=currentRevisionId ? await getCurriculumCmsRevision(database,currentRevisionId) : null;
  return {id:String(row.id),title:String(row.title),status:String(row.status),currentRevisionId,
    updatedAt:Number(row.updatedAt),currentRevision};
}
export async function listCurriculumCmsDrafts(database: D1Database,limit=100): Promise<CurriculumCmsDraft[]> {
  if(!Number.isSafeInteger(limit)||limit<1||limit>200) throw new TypeError('Draft list limit must be between 1 and 200.');
  const rows=await database.prepare(`SELECT id,title,status,current_revision_id AS currentRevisionId,updated_at AS updatedAt
    FROM curriculum_cms_drafts ORDER BY updated_at DESC LIMIT ?`).bind(limit).all<Record<string,unknown>>();
  return Promise.all((rows.results??[]).map(async(row)=>{
    const currentRevisionId=String(row.currentRevisionId??'');
    const currentRevision=currentRevisionId?await getCurriculumCmsRevision(database,currentRevisionId):null;
    return {id:String(row.id),title:String(row.title),status:String(row.status),currentRevisionId,
      updatedAt:Number(row.updatedAt),currentRevision};
  }));
}
export interface AppendCurriculumCmsAuditEventInput {
  database: D1Database; actor: CmsActor; action: string; targetType: string;
  targetId?: string | null; reason?: string | null; metadata?: Record<string,unknown>;
}
export async function appendCurriculumCmsAuditEvent(input: AppendCurriculumCmsAuditEventInput): Promise<string> {
  const actor=validateCmsActor(input.actor);
  const action=input.action.trim(); const targetType=input.targetType.trim(); const reason=input.reason?.trim() || null;
  if (!action || action.length>120 || !targetType || targetType.length>80) throw new TypeError('CMS audit action and target type are required and bounded.');
  if (input.targetId && input.targetId.length>160) throw new TypeError('CMS audit target ID is too long.');
  if (reason && reason.length>2000) throw new TypeError('CMS audit reason is too long.');
  const metadataJson=(await createCanonicalSnapshot(input.metadata ?? {})).json;
  const id=crypto.randomUUID();
  await input.database.prepare(`INSERT INTO curriculum_cms_audit_events
    (id,actor_user_id,actor_email_snapshot,action,target_type,target_id,reason,metadata_json,created_at)
    VALUES (?,?,?,?,?,?,?,?,?)`)
    .bind(id,actor.userId,actor.email,action,targetType,input.targetId ?? null,reason,metadataJson,Date.now()).run();
  return id;
}
