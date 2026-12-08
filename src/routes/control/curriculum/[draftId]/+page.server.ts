import { error, fail } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import type { Actions, PageServerLoad } from './$types';
import { isAuthorizedControlPanelAdmin } from '../../../../lib/server/control-panel-access';
import { appendCurriculumCmsAuditEvent, appendCurriculumCmsRevision, getCurriculumCmsDraft, getCurriculumCmsRevision, listCurriculumCmsDraftRevisions } from '../../../../lib/server/curriculum-cms/repository';
import { diffCurriculumSnapshots, validateLessonDraft, type CurriculumRevisionDiff } from '../../../../lib/server/curriculum-cms/domain';
import type { CurriculumCmsRevision } from '../../../../lib/server/curriculum-cms/repository';
interface CmsEnvironment { CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST?: string; CURRICULUM_CMS_DB?: D1Database }
type CmsEvent = { locals: App.Locals };
function context(event: CmsEvent) {
  if (!event.locals.authUser || !event.locals.authSession) error(401, 'Authentication required.');
  const runtime = env as unknown as CmsEnvironment;
  if (!isAuthorizedControlPanelAdmin(event.locals.authUser, runtime.CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST)) error(404, 'Not found');
  if (!runtime.CURRICULUM_CMS_DB) error(503, 'Curriculum CMS storage is not connected in this environment.');
  return { database: runtime.CURRICULUM_CMS_DB, actor: { userId: event.locals.authUser.id, email: event.locals.authUser.email } };
}
export const load: PageServerLoad = async (event) => {
  const { database } = context(event);
  const draft = await getCurriculumCmsDraft(database, event.params.draftId);
  if (!draft) error(404, 'Curriculum draft not found.');
  const revisions = await listCurriculumCmsDraftRevisions(database, draft.id);
  const defaultFromId = revisions.length > 1 ? revisions[revisions.length - 1].id : '';
  const fromId = event.url.searchParams.get('compareFrom') ?? defaultFromId;
  const toId = event.url.searchParams.get('compareTo') ?? draft.currentRevisionId;
  let comparison: { from: CurriculumCmsRevision; to: CurriculumCmsRevision } & CurriculumRevisionDiff | null = null;
  if (fromId && toId && fromId !== toId) {
    const fromSummary = revisions.find((revision) => revision.id === fromId);
    const toSummary = revisions.find((revision) => revision.id === toId);
    if (!fromSummary || !toSummary) error(404, 'One or both comparison revisions are not in this draft history window.');
    const [from, to] = await Promise.all([
      getCurriculumCmsRevision(database, fromSummary.id),
      getCurriculumCmsRevision(database, toSummary.id)
    ]);
    if (!from || !to || from.draftId !== draft.id || to.draftId !== draft.id) {
      error(404, 'One or both comparison revisions do not belong to this draft.');
    }
    comparison = { from, to, ...diffCurriculumSnapshots(from.content, to.content) };
  }
  return { draft, revisions, comparison };
};
export const actions: Actions = {
  save: async (event) => {
    const { database, actor } = context(event);
    const draft = await getCurriculumCmsDraft(database, event.params.draftId);
    if (!draft) error(404, 'Curriculum draft not found.');
    const form = await event.request.formData();
    const expectedParentRevisionId = String(form.get('expectedParentRevisionId') ?? '');
    const changeSummary = String(form.get('changeSummary') ?? '').trim();
    const raw = String(form.get('content') ?? '');
    if (raw.length > 1_000_000) return fail(413, { message: 'Lesson JSON exceeds the 1 MB draft limit.' });
    let content: unknown;
    try { content = JSON.parse(raw) as unknown; } catch { return fail(400, { message: 'Lesson content must be valid JSON.' }); }
    const issues = validateLessonDraft(content);
    if (issues.length) return fail(400, { message: 'Lesson JSON does not meet the required lesson structure: ' + issues.join(' ') });
    let revision;
    try {
      revision = await appendCurriculumCmsRevision({ database, actor, draftId: draft.id, expectedParentRevisionId, content, schemaVersion: 1, changeSummary });
    } catch (cause) {
      return fail(409, { message: cause instanceof Error ? cause.message : 'Could not save this revision. Reload and try again.' });
    }
    await appendCurriculumCmsAuditEvent({ database, actor, action: 'draft.revision.created', targetType: 'curriculum_draft', targetId: draft.id, reason: changeSummary, metadata: { revisionId: revision.id, parentRevisionId: revision.parentRevisionId, contentSha256: revision.contentSha256 } });
    return { saved: true, message: `Saved as revision ${revision.revisionNumber}.` };
  },
  restore: async (event) => {
    const { database, actor } = context(event);
    const draft = await getCurriculumCmsDraft(database, event.params.draftId);
    if (!draft) error(404, 'Curriculum draft not found.');
    const form = await event.request.formData();
    const sourceRevisionId = String(form.get('sourceRevisionId') ?? '');
    const source = await getCurriculumCmsRevision(database, sourceRevisionId);
    if (!source || source.draftId !== draft.id) return fail(404, { message: 'That revision does not belong to this draft.' });
    let revision;
    try {
      revision = await appendCurriculumCmsRevision({ database, actor, draftId: draft.id, expectedParentRevisionId: draft.currentRevisionId, content: source.content, schemaVersion: source.schemaVersion, changeSummary: `Restore revision ${source.revisionNumber}` });
    } catch (cause) {
      return fail(409, { message: cause instanceof Error ? cause.message : 'Could not restore this revision.' });
    }
    await appendCurriculumCmsAuditEvent({ database, actor, action: 'draft.revision.restored', targetType: 'curriculum_draft', targetId: draft.id, reason: `Restore revision ${source.revisionNumber}`, metadata: { sourceRevisionId: source.id, newRevisionId: revision.id } });
    return { saved: true, message: `Restored revision ${source.revisionNumber} as new revision ${revision.revisionNumber}.` };
  }
};
