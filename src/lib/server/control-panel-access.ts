export interface ControlPanelIdentity {
  email: string;
  emailVerified: boolean;
}

/**
 * Bootstrap access to the Control Panel is explicit and fail-closed.
 * This allowlist grants the initial Super Admin boundary only; it is not
 * a substitute for the planned persisted CMS role-assignment system.
 */
export function isAuthorizedControlPanelAdmin(
  identity: ControlPanelIdentity | null | undefined,
  configuredAllowlist: string | undefined
): boolean {
  if (!identity?.emailVerified || !identity.email || !configuredAllowlist) return false;

  const email = identity.email.trim().toLocaleLowerCase();
  if (!email) return false;

  const allowedEmails = configuredAllowlist
    .split(',')
    .map((entry) => entry.trim().toLocaleLowerCase())
    .filter(Boolean);

  return allowedEmails.includes(email);
}
