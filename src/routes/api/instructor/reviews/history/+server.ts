import { env } from 'cloudflare:workers';
import type { RequestHandler } from './$types';
import { isAuthorizedInstructor } from '../../../../../lib/server/instructor-access';
import { deleteOwnInstructorReviewHistory } from '../../../../../lib/server/instructor-review/repository';

interface InstructorReviewEnvironment {
  INSTRUCTOR_EMAIL_ALLOWLIST?: string;
  INSTRUCTOR_REVIEW_DB?: D1Database;
}

const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'Content-Type': 'application/json; charset=utf-8',
  'X-Content-Type-Options': 'nosniff',
  Vary: 'Cookie'
};

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: privateHeaders });
}

export const DELETE: RequestHandler = async ({ request, url, locals }) => {
  const configuration = env as unknown as InstructorReviewEnvironment;
  const user = locals.authUser;
  const session = locals.authSession;

  if (
    !user ||
    !session ||
    session.userId !== user.id ||
    !user.emailVerified ||
    !isAuthorizedInstructor(user, configuration.INSTRUCTOR_EMAIL_ALLOWLIST)
  ) {
    return json({ error: 'Not found' }, 404);
  }

  if (request.headers.get('origin') !== url.origin) {
    return json({ error: 'Cross-origin deletion is not allowed.' }, 403);
  }

  if (!configuration.INSTRUCTOR_REVIEW_DB) {
    return json({ error: 'Instructor review storage is unavailable.' }, 503);
  }

  try {
    const receipt = await deleteOwnInstructorReviewHistory(
      configuration.INSTRUCTOR_REVIEW_DB,
      { id: user.id, email: user.email, emailVerified: user.emailVerified },
      configuration.INSTRUCTOR_EMAIL_ALLOWLIST
    );
    return json({ deletion: receipt });
  } catch {
    return json({ error: 'Unable to delete your instructor review history.' }, 503);
  }
};
