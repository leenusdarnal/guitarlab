import { error } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import type { RequestHandler } from './$types';
import { CONTROL_PANEL_CAPABILITIES } from '../../../../lib/server/control-panel/permissions';
import { requireCapability } from '../../../../lib/server/control-panel/authorization';
import {
  resolveControlPanelCmsContext,
  type ControlPanelRuntimeEnvironment
} from '../../../../lib/server/control-panel/route-context';
import { getCurriculumCmsReleaseCandidate } from '../../../../lib/server/curriculum-cms/release';

export const GET: RequestHandler = async (event) => {
  const { database, access } = await resolveControlPanelCmsContext(
    event.locals,
    env as unknown as ControlPanelRuntimeEnvironment
  );
  try {
    requireCapability(access, CONTROL_PANEL_CAPABILITIES.releaseValidate);
  } catch {
    error(404, 'Not found');
  }
  const candidate = await getCurriculumCmsReleaseCandidate(database, event.params.candidateId);
  if (!candidate) error(404, 'Release candidate not found.');
  return new Response(candidate.bundleJson, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="guitarlab-${candidate.summary.candidateVersion}-candidate.json"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff'
    }
  });
};
