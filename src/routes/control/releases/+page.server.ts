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

function requireReleaseValidation(access: Parameters<typeof requireCapability>[0]): void {
  try {
    requireCapability(access, CONTROL_PANEL_CAPABILITIES.releaseValidate);
  } catch {
    error(404, 'Not found');
  }
}

export const load: PageServerLoad = async (event) => {
  event.setHeaders({ 'Cache-Control': 'private, no-store' });
  const { database, access } = await resolveControlPanelCmsContext(
    event.locals,
    env as unknown as ControlPanelRuntimeEnvironment
  );
  requireReleaseValidation(access);
  return { candidates: await listCurriculumCmsReleaseCandidates(database) };
};

export const actions: Actions = {
  prepare: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const { database, access } = await resolveControlPanelCmsContext(
      event.locals,
      env as unknown as ControlPanelRuntimeEnvironment
    );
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
  }
};
