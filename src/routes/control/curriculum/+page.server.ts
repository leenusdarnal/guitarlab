import { error, fail, redirect } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import type { Actions, PageServerLoad } from './$types';
import { isAuthorizedControlPanelAdmin } from '../../../lib/server/control-panel-access';
import { appendCurriculumCmsAuditEvent, createCurriculumCmsDraft, listCurriculumCmsDrafts } from '../../../lib/server/curriculum-cms/repository';
import { validateLessonDraft } from '../../../lib/server/curriculum-cms/domain';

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
  return { drafts: await listCurriculumCmsDrafts(database), storageMode: 'Local/CI editorial storage' };
};
export const actions: Actions = {
  create: async (event) => {
    const { database, actor } = context(event);
    const form = await event.request.formData();
    const title = String(form.get('title') ?? '').trim();
    const summary = String(form.get('changeSummary') ?? '').trim();
    const raw = String(form.get('content') ?? '');
    if (!title || title.length > 200) return fail(400, { message: 'Enter a draft title of 1–200 characters.' });
    if (raw.length > 1_000_000) return fail(413, { message: 'Lesson JSON exceeds the 1 MB draft limit.' });
    let content: unknown;
    try { content = JSON.parse(raw) as unknown; } catch { return fail(400, { message: 'Lesson content must be valid JSON.' }); }
    const issues = validateLessonDraft(content);
    if (issues.length) return fail(400, { message: 'Lesson JSON does not meet the required lesson structure: ' + issues.join(' ') });
    let revision;
    try { revision = await createCurriculumCmsDraft({ database, actor, title, content, schemaVersion: 1, changeSummary: summary }); }
    catch (cause) { return fail(400, { message: cause instanceof Error ? cause.message : 'Could not create the curriculum draft.' }); }
    await appendCurriculumCmsAuditEvent({ database, actor, action: 'draft.created', targetType: 'curriculum_draft', targetId: revision.draftId, reason: summary, metadata: { revisionId: revision.id, contentSha256: revision.contentSha256 } });
    redirect(303, `/control/curriculum/${revision.draftId}`);
  }
};
