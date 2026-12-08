import { error, fail, redirect } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import type { Actions, PageServerLoad } from './$types';
import {
  CONTROL_PANEL_CAPABILITIES,
  hasControlPanelCapability
} from '../../../lib/server/control-panel/permissions';
import { requireCapability } from '../../../lib/server/control-panel/authorization';
import {
  resolveControlPanelCmsContext,
  type ControlPanelRuntimeEnvironment
} from '../../../lib/server/control-panel/route-context';
import {
  appendCurriculumCmsAuditEvent,
  createCurriculumCmsDraft,
  listCurriculumCmsDrafts
} from '../../../lib/server/curriculum-cms/repository';
import { listAssignedReviewerRevisions } from '../../../lib/server/curriculum-cms/reviewer-assignment';
import { validateLessonDraft } from '../../../lib/server/curriculum-cms/domain';

function requireCurriculumEdit(access: Awaited<ReturnType<typeof resolveControlPanelCmsContext>>['access']): void {
  try {
    requireCapability(access, CONTROL_PANEL_CAPABILITIES.curriculumEdit);
  } catch {
    error(404, 'Not found');
  }
}

export const load: PageServerLoad = async (event) => {
  const { database, access } = await resolveControlPanelCmsContext(
    event.locals,
    env as unknown as ControlPanelRuntimeEnvironment
  );
  requireCapability(access, CONTROL_PANEL_CAPABILITIES.curriculumView);

  const hasReviewerRole = access.roles.has('instructor_reviewer');
  const hasOtherLibraryRole = access.isSuperAdmin ||
    access.roles.has('curriculum_admin') ||
    access.roles.has('editor') ||
    access.roles.has('release_manager') ||
    access.roles.has('read_only_auditor');
  const reviewerOnly = hasReviewerRole && !hasOtherLibraryRole;

  const reviewAssignments = hasReviewerRole && access.isQualifiedInstructor
    ? await listAssignedReviewerRevisions(database, access.actor.userId)
    : [];
  const drafts = reviewerOnly ? [] : await listCurriculumCmsDrafts(database);

  return {
    drafts,
    reviewAssignments,
    canCreate: hasControlPanelCapability(
      access.roles,
      CONTROL_PANEL_CAPABILITIES.curriculumEdit,
      access.isSuperAdmin
    ),
    viewMode: reviewerOnly ? 'reviewer' : 'library',
    storageMode: 'Local/CI editorial storage'
  };
};

export const actions: Actions = {
  create: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const { database, access } = await resolveControlPanelCmsContext(
      event.locals,
      env as unknown as ControlPanelRuntimeEnvironment
    );
    requireCurriculumEdit(access);
    const actor = access.actor;

    const form = await event.request.formData();
    const title = String(form.get('title') ?? '').trim();
    const summary = String(form.get('changeSummary') ?? '').trim();
    const raw = String(form.get('content') ?? '');
    if (!title || title.length > 200) return fail(400, { message: 'Enter a draft title of 1–200 characters.' });
    if (raw.length > 1_000_000) return fail(413, { message: 'Lesson JSON exceeds the 1 MB draft limit.' });
    let content: unknown;
    try {
      content = JSON.parse(raw) as unknown;
    } catch {
      return fail(400, { message: 'Lesson content must be valid JSON.' });
    }
    const issues = validateLessonDraft(content);
    if (issues.length) {
      return fail(400, { message: 'Lesson JSON does not meet the required lesson structure: ' + issues.join(' ') });
    }

    let revision;
    try {
      revision = await createCurriculumCmsDraft({
        database,
        actor: { userId: actor.userId, email: actor.email },
        title,
        content,
        schemaVersion: 1,
        changeSummary: summary
      });
    } catch (cause) {
      return fail(400, { message: cause instanceof Error ? cause.message : 'Could not create the curriculum draft.' });
    }
    await appendCurriculumCmsAuditEvent({
      database,
      actor: { userId: actor.userId, email: actor.email },
      action: 'draft.created',
      targetType: 'curriculum_draft',
      targetId: revision.draftId,
      reason: summary,
      metadata: { revisionId: revision.id, contentSha256: revision.contentSha256 }
    });
    redirect(303, `/control/curriculum/${revision.draftId}`);
  }
};
