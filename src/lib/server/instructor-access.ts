export interface InstructorIdentity {
  email: string;
  emailVerified: boolean;
}

/**
 * Instructor access is explicitly opt-in. An empty or malformed allowlist
 * grants nobody access; ordinary authenticated accounts are not instructors.
 */
export function isAuthorizedInstructor(
  identity: InstructorIdentity | null | undefined,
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
