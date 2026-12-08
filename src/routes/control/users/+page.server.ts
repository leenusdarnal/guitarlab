import { error, fail, redirect } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import type { Actions, PageServerLoad } from './$types';
import { CONTROL_PANEL_CAPABILITIES } from '../../../lib/server/control-panel/permissions';
import { requireCapability } from '../../../lib/server/control-panel/authorization';
import {
  resolveControlPanelCmsContext,
  type ControlPanelRuntimeEnvironment
} from '../../../lib/server/control-panel/route-context';
import {
  ControlPanelRoleManagementError,
  changeUserRole
} from '../../../lib/server/control-panel/role-management';
import {
  loadControlPanelUserDirectory
} from '../../../lib/server/control-panel/users';
import type { ControlPanelRole, RoleManagementAuthority } from '../../../lib/server/control-panel/roles';

export const load: PageServerLoad = async (event) => {
  event.setHeaders({ 'Cache-Control': 'private, no-store' });
  const runtime = env as unknown as ControlPanelRuntimeEnvironment;
  const { database, access } = await resolveControlPanelCmsContext(event.locals, runtime);
  requireCapability(access, CONTROL_PANEL_CAPABILITIES.rolesManage);
  if (!runtime.AUTH_DB) error(503, 'Control Panel identity storage is unavailable.');

  let directory;
  try {
    directory = await loadControlPanelUserDirectory({
      authDatabase: runtime.AUTH_DB,
      cmsDatabase: database,
      query: event.url.searchParams.get('q') ?? '',
      cursor: event.url.searchParams.get('cursor'),
      limit: 25,
      actorAccess: {
        isSuperAdmin: access.isSuperAdmin,
        roles: access.roles,
        capabilities: access.capabilities
      },
      bootstrapAllowlist: runtime.CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST
    });
  } catch (cause) {
    if (cause instanceof RangeError) error(400, 'The user search or pagination value is invalid.');
    error(503, 'The Control Panel user directory could not be loaded.');
  }

  return {
    ...directory,
    requestId: crypto.randomUUID(),
    actorIsSuperAdmin: access.isSuperAdmin
  };
};

export const actions: Actions = {
  change: async (event) => {
    event.setHeaders({ 'Cache-Control': 'private, no-store' });
    const runtime = env as unknown as ControlPanelRuntimeEnvironment;
    const { database, access } = await resolveControlPanelCmsContext(event.locals, runtime);
    requireCapability(access, CONTROL_PANEL_CAPABILITIES.rolesManage);
    if (!runtime.AUTH_DB) error(503, 'Control Panel identity storage is unavailable.');

    const form = await event.request.formData();
    const targetUserId = String(form.get('targetUserId') ?? '');
    const role = String(form.get('role') ?? '') as ControlPanelRole;
    const action = String(form.get('action') ?? '');
    const reason = String(form.get('reason') ?? '');
    const requestId = String(form.get('requestId') ?? '');
    if (String(form.get('confirm') ?? '') !== 'yes') {
      return fail(400, { message: 'Confirm the requested role change before submitting.' });
    }
    const actorAccess: RoleManagementAuthority = {
      isSuperAdmin: access.isSuperAdmin,
      roles: access.roles,
      capabilities: access.capabilities
    };

    try {
      await changeUserRole({
        cmsDatabase: database,
        authDatabase: runtime.AUTH_DB,
        actor: access.actor,
        targetUserId,
        role,
        action: action as 'grant' | 'revoke',
        reason,
        requestId,
        actorAccess
      });
    } catch (cause) {
      if (cause instanceof ControlPanelRoleManagementError) {
        if (cause.code === 'FORBIDDEN' || cause.code === 'TARGET_NOT_FOUND') {
          error(404, 'Not found');
        }
        return fail(400, { message: cause.message });
      }
      error(503, 'The role change could not be completed. No success was recorded.');
    }

    redirect(303, `${event.url.pathname}${event.url.search}`);
  }
};
