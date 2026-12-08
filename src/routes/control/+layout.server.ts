import { error, redirect } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import type { LayoutServerLoad } from './$types';
import {
  ControlPanelAuthorizationError,
  resolveControlPanelAccess
} from '../../lib/server/control-panel/authorization';

interface ControlPanelEnvironment {
  AUTH_DB?: D1Database;
  CURRICULUM_CMS_DB?: D1Database;
  CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST?: string;
  INSTRUCTOR_EMAIL_ALLOWLIST?: string;
}

export const load: LayoutServerLoad = async ({ locals, setHeaders }) => {
  setHeaders({ 'Cache-Control': 'private, no-store' });

  if (!locals.authUser || !locals.authSession) {
    redirect(303, '/login');
  }

  const runtime = env as unknown as ControlPanelEnvironment;
  if (!runtime.AUTH_DB) {
    error(503, 'Control Panel identity storage is unavailable.');
  }

  try {
    const access = await resolveControlPanelAccess({
      locals,
      authDatabase: runtime.AUTH_DB,
      cmsDatabase: runtime.CURRICULUM_CMS_DB,
      allowlist: runtime.CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST,
      instructorAllowlist: runtime.INSTRUCTOR_EMAIL_ALLOWLIST
    });

    return {
      administrator: {
        name: access.actor.name,
        email: access.actor.email
      },
      roles: [...access.roles],
      capabilities: [...access.capabilities],
      isSuperAdmin: access.isSuperAdmin,
      isQualifiedInstructor: access.isQualifiedInstructor
    };
  } catch (cause) {
    if (
      cause instanceof ControlPanelAuthorizationError &&
      cause.code === 'FORBIDDEN'
    ) {
      error(404, 'Not found');
    }
    error(503, 'Control Panel access could not be verified.');
  }
};
