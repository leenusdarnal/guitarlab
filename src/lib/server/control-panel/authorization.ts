import { isAuthorizedInstructor } from '../instructor-access';
import {
  ControlPanelIdentityError,
  findVerifiedAuthUser,
  requireControlPanelActor,
  type ControlPanelActor
} from './identity';
import { hasControlPanelCapability, getControlPanelCapabilities, type ControlPanelCapability } from './permissions';
import { listRoleEvents } from './role-repository';
import {
  resolveBootstrapSuperAdmin,
  resolveEffectiveRoles,
  RoleResolutionError,
  type ControlPanelRole,
  type RoleEvent
} from './roles';

export type ControlPanelAuthorizationErrorCode =
  | 'UNAUTHENTICATED'
  | 'IDENTITY_UNAVAILABLE'
  | 'STORAGE_UNAVAILABLE'
  | 'ROLE_HISTORY_UNAVAILABLE'
  | 'ROLE_HISTORY_INVALID'
  | 'FORBIDDEN'
  | 'ASSIGNMENT_UNAVAILABLE';

export class ControlPanelAuthorizationError extends Error {
  constructor(
    readonly code: ControlPanelAuthorizationErrorCode,
    message: string
  ) {
    super(message);
    this.name = 'ControlPanelAuthorizationError';
  }
}

export interface ResolvedControlPanelAccess {
  actor: ControlPanelActor;
  isSuperAdmin: boolean;
  roles: Set<ControlPanelRole>;
  capabilities: Set<ControlPanelCapability>;
  isQualifiedInstructor: boolean;
}

export interface ResolveControlPanelAccessInput {
  locals: App.Locals;
  authDatabase: D1Database;
  cmsDatabase?: D1Database;
  allowlist?: string;
  instructorAllowlist?: string;
}

/** Resolve current identity and permissions from server-trusted sources only. */
export async function resolveControlPanelAccess(
  input: ResolveControlPanelAccessInput
): Promise<ResolvedControlPanelAccess> {
  let sessionActor: ControlPanelActor;
  try {
    sessionActor = requireControlPanelActor(input.locals);
  } catch (cause) {
    throw new ControlPanelAuthorizationError(
      'UNAUTHENTICATED',
      cause instanceof ControlPanelIdentityError
        ? cause.message
        : 'A verified authenticated Control Panel identity is required.'
    );
  }

  let verifiedIdentity;
  try {
    verifiedIdentity = await findVerifiedAuthUser(input.authDatabase, sessionActor.userId);
  } catch {
    throw new ControlPanelAuthorizationError(
      'IDENTITY_UNAVAILABLE',
      'The authenticated identity could not be verified against the account database.'
    );
  }
  if (!verifiedIdentity || verifiedIdentity.email !== sessionActor.email) {
    throw new ControlPanelAuthorizationError(
      'IDENTITY_UNAVAILABLE',
      'The authenticated identity is no longer verified or does not match the account database.'
    );
  }

  const actor: ControlPanelActor = {
    userId: verifiedIdentity.userId,
    name: verifiedIdentity.name,
    email: verifiedIdentity.email,
    emailVerified: true
  };
  const isSuperAdmin = resolveBootstrapSuperAdmin(actor, input.allowlist);
  const isQualifiedInstructor = isAuthorizedInstructor(actor, input.instructorAllowlist);

  // Bootstrap authority is independent of the CMS event log. CMS operations
  // still check their database binding and their own resource-level rules.
  if (isSuperAdmin) {
    return {
      actor,
      isSuperAdmin: true,
      roles: new Set(),
      capabilities: getControlPanelCapabilities([], true),
      isQualifiedInstructor
    };
  }

  if (!input.cmsDatabase) {
    throw new ControlPanelAuthorizationError(
      'STORAGE_UNAVAILABLE',
      'Curriculum CMS role storage is unavailable.'
    );
  }

  let events: RoleEvent[];
  try {
    events = await listRoleEvents(input.cmsDatabase, [actor.userId]);
  } catch {
    throw new ControlPanelAuthorizationError(
      'ROLE_HISTORY_UNAVAILABLE',
      'Curriculum CMS role history could not be verified.'
    );
  }

  let roles: Set<ControlPanelRole>;
  try {
    roles = resolveEffectiveRoles(events, actor.userId);
  } catch (cause) {
    const code = cause instanceof RoleResolutionError
      ? 'ROLE_HISTORY_INVALID'
      : 'ROLE_HISTORY_UNAVAILABLE';
    throw new ControlPanelAuthorizationError(
      code,
      'Curriculum CMS role history is invalid or unavailable.'
    );
  }

  const capabilities = getControlPanelCapabilities(roles);
  if (roles.size === 0 || capabilities.size === 0) {
    throw new ControlPanelAuthorizationError(
      'FORBIDDEN',
      'No active Control Panel role is assigned to this account.'
    );
  }

  return { actor, isSuperAdmin: false, roles, capabilities, isQualifiedInstructor };
}

export function requireCapability(
  access: ResolvedControlPanelAccess,
  capability: ControlPanelCapability
): void {
  if (!hasControlPanelCapability(access.roles, capability, access.isSuperAdmin)) {
    throw new ControlPanelAuthorizationError(
      'FORBIDDEN',
      'The current Control Panel role does not grant this capability.'
    );
  }
}

export type ReviewerAssignmentLookup = (
  revisionId: string,
  reviewerUserId: string
) => Promise<boolean>;

/**
 * A review decision requires all three independent facts: reviewer role,
 * instructor qualification, and an assignment to this exact revision.
 */
export async function requireAssignedReviewer(
  access: ResolvedControlPanelAccess,
  revisionId: string,
  assignmentLookup: ReviewerAssignmentLookup
): Promise<void> {
  const id = revisionId.trim();
  if (
    !id ||
    !access.roles.has('instructor_reviewer') ||
    !access.isQualifiedInstructor
  ) {
    throw new ControlPanelAuthorizationError(
      'FORBIDDEN',
      'A qualified Instructor Reviewer role is required.'
    );
  }

  let assigned: boolean;
  try {
    assigned = await assignmentLookup(id, access.actor.userId);
  } catch {
    throw new ControlPanelAuthorizationError(
      'ASSIGNMENT_UNAVAILABLE',
      'The reviewer assignment could not be verified.'
    );
  }
  if (!assigned) {
    throw new ControlPanelAuthorizationError(
      'FORBIDDEN',
      'The reviewer is not assigned to this exact curriculum revision.'
    );
  }
}
