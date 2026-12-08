import { error, redirect } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import type { LayoutServerLoad } from './$types';
import { isAuthorizedControlPanelAdmin } from '../../lib/server/control-panel-access';

interface ControlPanelEnvironment {
  CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST?: string;
}

export const load: LayoutServerLoad = ({ locals, setHeaders }) => {
  setHeaders({ 'Cache-Control': 'private, no-store' });

  if (!locals.authUser || !locals.authSession) {
    redirect(303, '/login');
  }

  const controlPanelEnv = env as unknown as ControlPanelEnvironment;
  if (!isAuthorizedControlPanelAdmin(
    locals.authUser,
    controlPanelEnv.CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST
  )) {
    error(404, 'Not found');
  }

  return {
    administrator: {
      name: locals.authUser.name,
      email: locals.authUser.email
    }
  };
};
