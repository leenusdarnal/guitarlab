import { describe, expect, it } from 'vitest';
import {
  CONTROL_PANEL_CAPABILITIES,
  ROLE_CAPABILITIES,
  canManageControlPanelRole,
  getControlPanelCapabilities,
  hasControlPanelCapability
} from './permissions';
import type { ControlPanelRole } from './roles';

describe('Control Panel capability matrix', () => {
  it('allows all roles to view the Control Panel while scoping reviewers separately', () => {
    const roles: ControlPanelRole[] = [
      'super_admin',
      'curriculum_admin',
      'editor',
      'instructor_reviewer',
      'release_manager',
      'read_only_auditor'
    ];

    for (const role of roles) {
      expect(hasControlPanelCapability([role], CONTROL_PANEL_CAPABILITIES.curriculumView, role === 'super_admin')).toBe(true);
    }
    expect(ROLE_CAPABILITIES.instructor_reviewer).toContain(CONTROL_PANEL_CAPABILITIES.reviewAssigned);
  });

  it('limits curriculum editing to Super Admin, Curriculum Admin and Editor', () => {
    expect(hasControlPanelCapability([], CONTROL_PANEL_CAPABILITIES.curriculumEdit, true)).toBe(true);
    expect(hasControlPanelCapability(['curriculum_admin'], CONTROL_PANEL_CAPABILITIES.curriculumEdit)).toBe(true);
    expect(hasControlPanelCapability(['editor'], CONTROL_PANEL_CAPABILITIES.curriculumEdit)).toBe(true);
    expect(hasControlPanelCapability(['instructor_reviewer'], CONTROL_PANEL_CAPABILITIES.curriculumEdit)).toBe(false);
    expect(hasControlPanelCapability(['release_manager'], CONTROL_PANEL_CAPABILITIES.curriculumEdit)).toBe(false);
    expect(hasControlPanelCapability(['read_only_auditor'], CONTROL_PANEL_CAPABILITIES.curriculumEdit)).toBe(false);
  });

  it('separates review assignment, release validation and publication capabilities', () => {
    expect(hasControlPanelCapability(['curriculum_admin'], CONTROL_PANEL_CAPABILITIES.reviewAssign)).toBe(true);
    expect(hasControlPanelCapability(['editor'], CONTROL_PANEL_CAPABILITIES.reviewAssign)).toBe(false);
    expect(hasControlPanelCapability(['instructor_reviewer'], CONTROL_PANEL_CAPABILITIES.reviewDecide)).toBe(true);
    expect(hasControlPanelCapability(['release_manager'], CONTROL_PANEL_CAPABILITIES.releaseValidate)).toBe(true);
    expect(hasControlPanelCapability(['curriculum_admin'], CONTROL_PANEL_CAPABILITIES.releaseValidate)).toBe(true);
    expect(hasControlPanelCapability(['release_manager'], CONTROL_PANEL_CAPABILITIES.releasePublish)).toBe(true);
    expect(hasControlPanelCapability(['curriculum_admin'], CONTROL_PANEL_CAPABILITIES.releasePublish)).toBe(false);
  });

  it('gives auditors read-only audit access without mutation capabilities', () => {
    expect(hasControlPanelCapability(['read_only_auditor'], CONTROL_PANEL_CAPABILITIES.auditView)).toBe(true);
    expect(hasControlPanelCapability(['read_only_auditor'], CONTROL_PANEL_CAPABILITIES.curriculumEdit)).toBe(false);
    expect(hasControlPanelCapability(['read_only_auditor'], CONTROL_PANEL_CAPABILITIES.rolesManage)).toBe(false);
  });

  it('allows Super Admin to manage ordinary privileged roles but never grant Super Admin', () => {
    expect(canManageControlPanelRole([], 'curriculum_admin', true)).toBe(true);
    expect(canManageControlPanelRole([], 'release_manager', true)).toBe(true);
    expect(canManageControlPanelRole([], 'editor', true)).toBe(true);
    expect(canManageControlPanelRole([], 'super_admin', true)).toBe(false);
    expect(canManageControlPanelRole(['super_admin'], 'editor')).toBe(false);
  });

  it('limits Curriculum Admin role management to Editor, Reviewer and Auditor', () => {
    expect(canManageControlPanelRole(['curriculum_admin'], 'editor')).toBe(true);
    expect(canManageControlPanelRole(['curriculum_admin'], 'instructor_reviewer')).toBe(true);
    expect(canManageControlPanelRole(['curriculum_admin'], 'read_only_auditor')).toBe(true);
    expect(canManageControlPanelRole(['curriculum_admin'], 'curriculum_admin')).toBe(false);
    expect(canManageControlPanelRole(['curriculum_admin'], 'release_manager')).toBe(false);
    expect(canManageControlPanelRole(['curriculum_admin'], 'super_admin')).toBe(false);
    expect(canManageControlPanelRole(['editor'], 'read_only_auditor')).toBe(false);
  });

  it('unions capabilities without allowing a persisted Super Admin role to confer authority', () => {
    const capabilities = getControlPanelCapabilities(['editor', 'read_only_auditor']);
    expect(capabilities.has(CONTROL_PANEL_CAPABILITIES.curriculumEdit)).toBe(true);
    expect(capabilities.has(CONTROL_PANEL_CAPABILITIES.auditView)).toBe(true);
    expect(getControlPanelCapabilities([], true).size).toBeGreaterThan(0);
    expect(getControlPanelCapabilities(['super_admin']).size).toBe(0);
  });
});
