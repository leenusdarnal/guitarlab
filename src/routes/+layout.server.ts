import { env } from 'cloudflare:workers';
import type { LayoutServerLoad } from './$types';
import { isAuthorizedInstructor } from '../lib/server/instructor-access';

interface InstructorEnvironment {
  INSTRUCTOR_EMAIL_ALLOWLIST?: string;
}

export const load: LayoutServerLoad = ({ locals }) => ({
  instructor: isAuthorizedInstructor(
    locals.authUser,
    (env as unknown as InstructorEnvironment).INSTRUCTOR_EMAIL_ALLOWLIST
  ),
  account: locals.authUser
    ? {
        name: locals.authUser.name,
        email: locals.authUser.email,
        emailVerified: locals.authUser.emailVerified
      }
    : null
});
