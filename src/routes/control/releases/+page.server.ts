import { error, fail } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import type { Actions, PageServerLoad } from './$types';
import { CONTROL_PANEL_CAPABILITIES } from '../../../lib/server/control-panel/permissions';
import { requireCapability } from '../../../lib/server/control-panel/authorization';
import {
  resolveControlPanelCmsContext,
  type ControlPanelRuntimeEnvironment
} from '../../../lib/server/control-panel/route-context';
import {
  createCurriculumCmsReleaseCandidate,
  listCurriculumCmsReleaseCandidates
} from '../../../lib/server/curriculum-cms/release';
import {
  createCurriculumCmsGitHubProposal,
  listCurriculumCmsPublications,
  reconcileCurriculumCmsGitHubPublication
} from '../../../lib/server/curriculum-cms/publication';

function requireReleaseValidation(access: Parameters<typeof requireCapability>[0]): void {
  try {
    requireCapability(access, CONTROL_PANEL_CAPABILITIES.releaseValidate);
  } catch {
    error(404, 'Not found');
  }
}

interface ReleaseRouteEnvironment extends ControlPanelRuntimeEnvironment {
  GITHUB_APP_ID?: string;
  GITHUB_APP_INSTALLATION_ID?: string;
  GITHUB_APP_PRIVATE_KEY?: string;
}

export const load: PageServerLoad = async (event) => {
  event.setHeaders({ 'Cache-Control': 'private, no-store' });
  const runtime = env as unknown as ReleaseRouteEnvironment;
  const { database, access } = await resolveControlPanelCmsContext(event.locals, runtime);
  requireReleaseValidation(access);
  const candidates = await listCurriculumCmsReleaseCandidates(database);
  const publications = await listCurriculumCmsPublications(database, candidates.map((candidate) => candidate.id));
  const candidatesWithPublication = candidates.map((candidate) => ({
    ...candidate,
    publication: publications.get(candidate.id) ?? null
  }));
  return {
    candidates: candidatesWithPublication,
    canPublish: access.capabilities.has(CONTROL_PANEL_CAPABILITIES.releasePublish),
    githubPublishingConfigured: Boolean(runtime.GITHUB_APP_ID && runtime.GITHUB_APP_INSTALLATION_ID && runtime.GITHUB_APP_PRIVATE_KEY)
  };
};

export const actions: Actions = {
  prepare: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const runtime = env as unknown as ReleaseRouteEnvironment;
    const { database, access } = await resolveControlPanelCmsContext(event.locals, runtime);
    requireReleaseValidation(access);
    const form = await event.request.formData();
    const summary = String(form.get('summary') ?? '').trim();
    try {
      const candidate = await createCurriculumCmsReleaseCandidate({
        database,
        actor: { userId: access.actor.userId, email: access.actor.email },
        summary
      });
      return {
        saved: true,
        message: `Prepared ${candidate.candidateReleaseId} from ${candidate.sourceRevisionIds.length} approved revision(s). This is a review bundle only; learner-facing content is unchanged.`
      };
    } catch (cause) {
      return fail(400, {
        message: cause instanceof Error ? cause.message : 'Could not prepare the curriculum release candidate.'
      });
    }
  },
  publish: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const runtime = env as unknown as ReleaseRouteEnvironment;
    const { database, access } = await resolveControlPanelCmsContext(event.locals, runtime);
    try {
      requireCapability(access, CONTROL_PANEL_CAPABILITIES.releasePublish);
    } catch {
      error(404, 'Not found');
    }
    const form = await event.request.formData();
    const candidateId = String(form.get('candidateId') ?? '').trim();
    try {
      const publication = await createCurriculumCmsGitHubProposal({
        database,
        actor: { userId: access.actor.userId, email: access.actor.email },
        candidateId,
        githubApp: {
          appId: runtime.GITHUB_APP_ID,
          installationId: runtime.GITHUB_APP_INSTALLATION_ID,
          privateKey: runtime.GITHUB_APP_PRIVATE_KEY
        }
      });
      return {
        proposalCreated: true,
        message: publication.status === 'pr_open'
          ? 'Draft GitHub PR #' + publication.pullRequestNumber + ' is ready for repository review. It has not been merged or deployed.'
          : 'GitHub PR #' + publication.pullRequestNumber + ' is closed; no new PR was created.',
        publication
      };
    } catch (cause) {
      return fail(400, {
        message: cause instanceof Error ? cause.message : 'Could not create the GitHub release proposal.'
      });
    }
  }
  ,
  reconcile: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const runtime = env as unknown as ReleaseRouteEnvironment;
    const { database, access } = await resolveControlPanelCmsContext(event.locals, runtime);
    try { requireCapability(access, CONTROL_PANEL_CAPABILITIES.releasePublish); }
    catch { error(404, 'Not found'); }
    const form = await event.request.formData();
    const candidateId = String(form.get('candidateId') ?? '').trim();
    try {
      const publication = await reconcileCurriculumCmsGitHubPublication({
        database, actor: { userId: access.actor.userId, email: access.actor.email }, candidateId,
        githubApp: { appId: runtime.GITHUB_APP_ID, installationId: runtime.GITHUB_APP_INSTALLATION_ID, privateKey: runtime.GITHUB_APP_PRIVATE_KEY }
      });
      return {
        reconciled: true,
        message: publication.verification
          ? 'Merged release verified against the exact immutable candidate at commit ' + publication.verification.mergeCommitSha + '. No deployment or manifest timestamp change was performed.'
          : 'No verified merge was recorded.',
        publication
      };
    } catch (cause) {
      return fail(400, { message: cause instanceof Error ? cause.message : 'Could not verify the merged GitHub release.' });
    }
  }

};
