import { error, fail } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import type { Actions, PageServerLoad } from './$types';
import {
  CONTROL_PANEL_CAPABILITIES,
  hasControlPanelCapability
} from '../../../../lib/server/control-panel/permissions';
import { requireAssignedReviewer, requireCapability } from '../../../../lib/server/control-panel/authorization';
import {
  resolveControlPanelCmsContext as resolveCmsRouteContext,
  type ControlPanelRuntimeEnvironment
} from '../../../../lib/server/control-panel/route-context';
import {
  appendCurriculumCmsAuditEvent,
  appendCurriculumCmsRevision,
  getCurriculumCmsDraft,
  getCurriculumCmsRevision,
  listCurriculumCmsDraftRevisions,
  transitionCurriculumCmsDraftWorkflow,
  type CurriculumCmsRevision
} from '../../../../lib/server/curriculum-cms/repository';
import { isReviewerAssignedToRevision } from '../../../../lib/server/curriculum-cms/reviewer-assignment';
import { assignCurriculumCmsReviewer, decideCurriculumCmsReview } from '../../../../lib/server/curriculum-cms/review-workflow';
import { findVerifiedAuthUser } from '../../../../lib/server/control-panel/identity';
import { listRoleEvents } from '../../../../lib/server/control-panel/role-repository';
import { resolveEffectiveRoles } from '../../../../lib/server/control-panel/roles';
import { isAuthorizedInstructor } from '../../../../lib/server/instructor-access';
import {
  diffCurriculumSnapshots,
  type CurriculumRevisionDiff
} from '../../../../lib/server/curriculum-cms/domain';

function requireCurriculumEdit(access: Awaited<ReturnType<typeof resolveCmsRouteContext>>['access']): void {
  try {
    requireCapability(access, CONTROL_PANEL_CAPABILITIES.curriculumEdit);
  } catch {
    error(404, 'Not found');
  }
}

function hasFullLibraryAccess(
  access: Awaited<ReturnType<typeof resolveCmsRouteContext>>['access']
): boolean {
  return access.isSuperAdmin ||
    access.roles.has('curriculum_admin') ||
    access.roles.has('editor') ||
    access.roles.has('release_manager') ||
    access.roles.has('read_only_auditor');
}

export const load: PageServerLoad = async (event) => {
  const { database, access } = await resolveCmsRouteContext(
    event.locals,
    env as unknown as ControlPanelRuntimeEnvironment
  );
  requireCapability(access, CONTROL_PANEL_CAPABILITIES.curriculumView);

  const draft = await getCurriculumCmsDraft(database, event.params.draftId);
  if (!draft) error(404, 'Curriculum draft not found.');

  const reviewerView = access.roles.has('instructor_reviewer') &&
    (!hasFullLibraryAccess(access) || event.url.searchParams.has('revisionId'));
  if (reviewerView) {
    const revisionId = event.url.searchParams.get('revisionId') ?? '';
    try {
      await requireAssignedReviewer(
        access,
        revisionId,
        (assignedRevisionId, reviewerUserId) =>
          isReviewerAssignedToRevision(database, assignedRevisionId, reviewerUserId)
      );
    } catch {
      error(404, 'Not found');
    }

    const assignedRevision = await getCurriculumCmsRevision(database, revisionId);
    if (!assignedRevision || assignedRevision.draftId !== draft.id) {
      error(404, 'Curriculum revision not found.');
    }
    const { content, ...summary } = assignedRevision;
    void content;
    return {
      draft: {
        ...draft,
        currentRevisionId: assignedRevision.id,
        currentRevision: assignedRevision
      },
      revisions: [summary],
      comparison: null,
      canEdit: false,
      canAssign: false,
      isReviewer: true,
      assignedRevisionId: assignedRevision.id
    };
  }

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

  return {
    draft,
    revisions,
    comparison,
    canEdit: hasControlPanelCapability(
      access.roles,
      CONTROL_PANEL_CAPABILITIES.curriculumEdit,
      access.isSuperAdmin
    ),
    canAssign: hasControlPanelCapability(
      access.roles,
      CONTROL_PANEL_CAPABILITIES.reviewAssign,
      access.isSuperAdmin
    ),
    isReviewer: false,
    assignedRevisionId: null
  };
};

export const actions: Actions = {
  assignReviewer: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const { database, access } = await resolveCmsRouteContext(
      event.locals,
      env as unknown as ControlPanelRuntimeEnvironment
    );
    try {
      requireCapability(access, CONTROL_PANEL_CAPABILITIES.reviewAssign);
    } catch {
      error(404, 'Not found');
    }
    const runtime = env as unknown as ControlPanelRuntimeEnvironment;
    if (!runtime.AUTH_DB) error(503, 'Verified account storage is unavailable.');
    const draft = await getCurriculumCmsDraft(database, event.params.draftId);
    if (!draft) error(404, 'Curriculum draft not found.');
    const form = await event.request.formData();
    const reviewerUserId = String(form.get('reviewerUserId') ?? '').trim();
    const revisionId = String(form.get('expectedRevisionId') ?? '').trim();
    const reason = String(form.get('reason') ?? '').trim();
    const reviewer = await findVerifiedAuthUser(runtime.AUTH_DB, reviewerUserId);
    if (!reviewer) return fail(400, { message: 'Choose an existing account with a verified email address.' });
    const assignedRevision = await getCurriculumCmsRevision(database, revisionId);
    if (!assignedRevision || assignedRevision.draftId !== draft.id || assignedRevision.id !== draft.currentRevisionId) {
      return fail(409, { message: 'The selected revision is no longer the current draft revision.' });
    }
    if (assignedRevision.authorUserId === reviewer.userId) {
      return fail(400, { message: 'The revision author cannot review their own work.' });
    }
    const reviewerRoles = resolveEffectiveRoles(
      await listRoleEvents(database, [reviewer.userId]),
      reviewer.userId
    );
    if (!reviewerRoles.has('instructor_reviewer') ||
      !isAuthorizedInstructor(reviewer, runtime.INSTRUCTOR_EMAIL_ALLOWLIST)) {
      return fail(403, { message: 'The selected account must have the Instructor Reviewer role and be on the verified instructor allowlist.' });
    }
    try {
      await assignCurriculumCmsReviewer({
        database,
        actor: { userId: access.actor.userId, email: access.actor.email },
        reviewer: { userId: reviewer.userId, email: reviewer.email },
        draftId: draft.id,
        revisionId,
        reason
      });
    } catch (cause) {
      return fail(409, { message: cause instanceof Error ? cause.message : 'Could not assign this reviewer.' });
    }
    return { saved: true, message: `Assigned ${reviewer.email} to revision review.` };
  },

  decideReview: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const { database, access } = await resolveCmsRouteContext(
      event.locals,
      env as unknown as ControlPanelRuntimeEnvironment
    );
    try {
      requireCapability(access, CONTROL_PANEL_CAPABILITIES.reviewDecide);
    } catch {
      error(404, 'Not found');
    }
    const form = await event.request.formData();
    const revisionId = String(form.get('revisionId') ?? '').trim();
    const decision = String(form.get('decision') ?? '');
    const reason = String(form.get('reason') ?? '').trim();
    try {
      await requireAssignedReviewer(access, revisionId, (id, userId) =>
        isReviewerAssignedToRevision(database, id, userId)
      );
    } catch {
      error(404, 'Not found');
    }
    const revision = await getCurriculumCmsRevision(database, revisionId);
    if (!revision || revision.draftId !== event.params.draftId) error(404, 'Not found');
    try {
      const result = await decideCurriculumCmsReview({
        database,
        actor: { userId: access.actor.userId, email: access.actor.email },
        draftId: revision.draftId,
        revisionId,
        decision: decision as 'approved' | 'rejected' | 'changes_requested',
        reason
      });
      return { saved: true, message: `Review decision recorded. Draft status: ${result.status.replaceAll('_', ' ')}.` };
    } catch (cause) {
      return fail(409, { message: cause instanceof Error ? cause.message : 'Could not record this review decision.' });
    }
  },

  save: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const { database, access } = await resolveCmsRouteContext(
      event.locals,
      env as unknown as ControlPanelRuntimeEnvironment
    );
    requireCurriculumEdit(access);
    const actor = access.actor;
    const draft = await getCurriculumCmsDraft(database, event.params.draftId);
    if (!draft) error(404, 'Curriculum draft not found.');

    const form = await event.request.formData();
    const expectedParentRevisionId = String(form.get('expectedParentRevisionId') ?? '');
    const changeSummary = String(form.get('changeSummary') ?? '').trim();
    const raw = String(form.get('content') ?? '');
    if (raw.length > 1_000_000) return fail(413, { message: 'Lesson JSON exceeds the 1 MB draft limit.' });
    let content: unknown;
    try {
      content = JSON.parse(raw) as unknown;
    } catch {
      return fail(400, { message: 'Lesson content must be valid JSON.' });
    }

    let revision;
    try {
      revision = await appendCurriculumCmsRevision({
        database,
        actor: { userId: actor.userId, email: actor.email },
        draftId: draft.id,
        expectedParentRevisionId,
        content,
        schemaVersion: 1,
        changeSummary
      });
    } catch (cause) {
      return fail(409, { message: cause instanceof Error ? cause.message : 'Could not save this revision. Reload and try again.' });
    }
    await appendCurriculumCmsAuditEvent({
      database,
      actor: { userId: actor.userId, email: actor.email },
      action: 'draft.revision.created',
      targetType: 'curriculum_draft',
      targetId: draft.id,
      reason: changeSummary,
      metadata: {
        revisionId: revision.id,
        parentRevisionId: revision.parentRevisionId,
        contentSha256: revision.contentSha256
      }
    });
    return { saved: true, message: `Saved as revision ${revision.revisionNumber}.` };
  },

  restore: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const { database, access } = await resolveCmsRouteContext(
      event.locals,
      env as unknown as ControlPanelRuntimeEnvironment
    );
    requireCurriculumEdit(access);
    const actor = access.actor;
    const draft = await getCurriculumCmsDraft(database, event.params.draftId);
    if (!draft) error(404, 'Curriculum draft not found.');

    const form = await event.request.formData();
    const sourceRevisionId = String(form.get('sourceRevisionId') ?? '');
    const source = await getCurriculumCmsRevision(database, sourceRevisionId);
    if (!source || source.draftId !== draft.id) {
      return fail(404, { message: 'That revision does not belong to this draft.' });
    }

    let revision;
    try {
      revision = await appendCurriculumCmsRevision({
        database,
        actor: { userId: actor.userId, email: actor.email },
        draftId: draft.id,
        expectedParentRevisionId: draft.currentRevisionId,
        content: source.content,
        schemaVersion: source.schemaVersion,
        changeSummary: `Restore revision ${source.revisionNumber}`
      });
    } catch (cause) {
      return fail(409, { message: cause instanceof Error ? cause.message : 'Could not restore this revision.' });
    }
    await appendCurriculumCmsAuditEvent({
      database,
      actor: { userId: actor.userId, email: actor.email },
      action: 'draft.revision.restored',
      targetType: 'curriculum_draft',
      targetId: draft.id,
      reason: `Restore revision ${source.revisionNumber}`,
      metadata: { sourceRevisionId: source.id, newRevisionId: revision.id }
    });
    return {
      saved: true,
      message: `Restored revision ${source.revisionNumber} as new revision ${revision.revisionNumber}.`
    };
  },

  submitForReview: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const { database, access } = await resolveCmsRouteContext(
      event.locals,
      env as unknown as ControlPanelRuntimeEnvironment
    );
    requireCurriculumEdit(access);
    const draft = await getCurriculumCmsDraft(database, event.params.draftId);
    if (!draft) error(404, 'Curriculum draft not found.');
    const form = await event.request.formData();
    const expectedRevisionId = String(form.get('expectedRevisionId') ?? '');
    try {
      await transitionCurriculumCmsDraftWorkflow({
        database,
        actor: { userId: access.actor.userId, email: access.actor.email },
        draftId: draft.id,
        expectedRevisionId,
        transition: 'submitted'
      });
    } catch (cause) {
      return fail(409, {
        message: cause instanceof Error ? cause.message : 'Could not submit this revision for review.'
      });
    }
    return { saved: true, message: 'Revision submitted for review. Editing is locked until it is withdrawn or review requests changes.' };
  },

  withdrawFromReview: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const { database, access } = await resolveCmsRouteContext(
      event.locals,
      env as unknown as ControlPanelRuntimeEnvironment
    );
    requireCurriculumEdit(access);
    const draft = await getCurriculumCmsDraft(database, event.params.draftId);
    if (!draft) error(404, 'Curriculum draft not found.');
    const form = await event.request.formData();
    const expectedRevisionId = String(form.get('expectedRevisionId') ?? '');
    const reason = String(form.get('reason') ?? '').trim();
    try {
      await transitionCurriculumCmsDraftWorkflow({
        database,
        actor: { userId: access.actor.userId, email: access.actor.email },
        draftId: draft.id,
        expectedRevisionId,
        transition: 'withdrawn',
        reason
      });
    } catch (cause) {
      return fail(409, {
        message: cause instanceof Error ? cause.message : 'Could not withdraw this revision from review.'
      });
    }
    return { saved: true, message: 'Revision withdrawn from review and returned to draft status.' };
  }
};
