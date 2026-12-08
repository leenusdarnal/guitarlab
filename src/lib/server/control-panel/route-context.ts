import { error } from '@sveltejs/kit';
import type { ResolvedControlPanelAccess } from './authorization';
import {
  ControlPanelAuthorizationError,
  resolveControlPanelAccess
} from './authorization';

export interface ControlPanelRuntimeEnvironment {
  AUTH_DB?: D1Database;
  CURRICULUM_CMS_DB?: D1Database;
  CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST?: string;
  INSTRUCTOR_EMAIL_ALLOWLIST?: string;
}

export interface ControlPanelCmsContext {
  database: D1Database;
  access: ResolvedControlPanelAccess;
}

/** Shared server-only context for every CMS page load and form action. */
export async function resolveControlPanelCmsContext(
  locals: App.Locals,
  runtime: ControlPanelRuntimeEnvironment
): Promise<ControlPanelCmsContext> {
  if (!locals.authUser || !locals.authSession) {
    error(401, 'Authentication required.');
  }
  if (!runtime.AUTH_DB || !runtime.CURRICULUM_CMS_DB) {
    error(503, 'Control Panel CMS storage is unavailable.');
  }

  try {
    const access = await resolveControlPanelAccess({
      locals,
      authDatabase: runtime.AUTH_DB,
      cmsDatabase: runtime.CURRICULUM_CMS_DB,
      allowlist: runtime.CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST,
      instructorAllowlist: runtime.INSTRUCTOR_EMAIL_ALLOWLIST
    });
    return { database: runtime.CURRICULUM_CMS_DB, access };
  } catch (cause) {
    if (
      cause instanceof ControlPanelAuthorizationError &&
      cause.code === 'FORBIDDEN'
    ) {
      error(404, 'Not found');
    }
    if (
      cause instanceof ControlPanelAuthorizationError &&
      cause.code === 'UNAUTHENTICATED'
    ) {
      error(401, 'Authentication required.');
    }
    error(503, 'Control Panel access could not be verified.');
  }
}
