import type { ControlPanelRole } from './roles';

export const CONTROL_PANEL_CAPABILITIES = {
  curriculumView: 'curriculum.view',
  curriculumEdit: 'curriculum.edit',
  reviewAssign: 'review.assign',
  reviewAssigned: 'review.assigned',
  reviewDecide: 'review.decide',
  releaseValidate: 'release.validate',
  releasePublish: 'release.publish',
  rolesManage: 'roles.manage',
  auditView: 'audit.view',
  settingsManage: 'settings.manage'
} as const;

export type ControlPanelCapability =
  (typeof CONTROL_PANEL_CAPABILITIES)[keyof typeof CONTROL_PANEL_CAPABILITIES];

export const ROLE_CAPABILITIES: Readonly<Record<ControlPanelRole, readonly ControlPanelCapability[]>> = {
  // This role is never resolved from the event log. Its capabilities are
  // granted separately by the bootstrap allowlist check.
  super_admin: [],
  curriculum_admin: [
    CONTROL_PANEL_CAPABILITIES.curriculumView,
    CONTROL_PANEL_CAPABILITIES.curriculumEdit,
    CONTROL_PANEL_CAPABILITIES.reviewAssign,
    CONTROL_PANEL_CAPABILITIES.releaseValidate,
    CONTROL_PANEL_CAPABILITIES.rolesManage,
    CONTROL_PANEL_CAPABILITIES.auditView,
    CONTROL_PANEL_CAPABILITIES.settingsManage
  ],
  editor: [
    CONTROL_PANEL_CAPABILITIES.curriculumView,
    CONTROL_PANEL_CAPABILITIES.curriculumEdit
  ],
  instructor_reviewer: [
    CONTROL_PANEL_CAPABILITIES.curriculumView,
    CONTROL_PANEL_CAPABILITIES.reviewAssigned,
    CONTROL_PANEL_CAPABILITIES.reviewDecide
  ],
  release_manager: [
    CONTROL_PANEL_CAPABILITIES.curriculumView,
    CONTROL_PANEL_CAPABILITIES.releaseValidate,
    CONTROL_PANEL_CAPABILITIES.releasePublish
  ],
  read_only_auditor: [
    CONTROL_PANEL_CAPABILITIES.curriculumView,
    CONTROL_PANEL_CAPABILITIES.auditView
  ]
};

const ALL_CAPABILITIES = Object.values(CONTROL_PANEL_CAPABILITIES);

export function getControlPanelCapabilities(
  roles: Iterable<ControlPanelRole>,
  isSuperAdmin = false
): Set<ControlPanelCapability> {
  if (isSuperAdmin) return new Set(ALL_CAPABILITIES);

  const capabilities = new Set<ControlPanelCapability>();
  for (const role of roles) {
    // A persisted or client-supplied super_admin label is not authority.
    if (role === 'super_admin') continue;
    for (const capability of ROLE_CAPABILITIES[role] ?? []) capabilities.add(capability);
  }
  return capabilities;
}

export function hasControlPanelCapability(
  roles: Iterable<ControlPanelRole>,
  capability: ControlPanelCapability,
  isSuperAdmin = false
): boolean {
  return getControlPanelCapabilities(roles, isSuperAdmin).has(capability);
}

export function canManageControlPanelRole(
  roles: Iterable<ControlPanelRole>,
  targetRole: ControlPanelRole,
  isSuperAdmin = false
): boolean {
  if (targetRole === 'super_admin') return false;
  if (isSuperAdmin) return true;

  const actorRoles = new Set(roles);
  if (!hasControlPanelCapability(actorRoles, CONTROL_PANEL_CAPABILITIES.rolesManage)) return false;

  return actorRoles.has('curriculum_admin') &&
    ['editor', 'instructor_reviewer', 'read_only_auditor'].includes(targetRole);
}
