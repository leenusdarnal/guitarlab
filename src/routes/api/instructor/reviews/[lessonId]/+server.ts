import { env } from 'cloudflare:workers';
import type { RequestHandler } from './$types';
import curriculumRelease from '../../../../../../content/curriculum/release.json';
import { findCurriculumLesson } from '../../../../../lib/server/curriculum/catalog';
import { isAuthorizedInstructor } from '../../../../../lib/server/instructor-access';
import {
  fingerprintLessonContent,
  validateInstructorReviewSubmission
} from '../../../../../lib/server/instructor-review/domain';
import {
  appendInstructorReviewEvent,
  listInstructorReviewHistory
} from '../../../../../lib/server/instructor-review/repository';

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

function authorized(locals: App.Locals, configuration: InstructorReviewEnvironment) {
  return Boolean(
    locals.authUser &&
    locals.authSession &&
    locals.authSession.userId === locals.authUser.id &&
    locals.authUser.emailVerified &&
    isAuthorizedInstructor(locals.authUser, configuration.INSTRUCTOR_EMAIL_ALLOWLIST)
  );
}

export const GET: RequestHandler = async ({ locals, params }) => {
  const configuration = env as unknown as InstructorReviewEnvironment;
  if (!authorized(locals, configuration)) return json({ error: 'Not found' }, 404);
  if (!configuration.INSTRUCTOR_REVIEW_DB) {
    return json({ error: 'Instructor review storage is unavailable.' }, 503);
  }

  const detail = findCurriculumLesson(params.lessonId);
  if (!detail) return json({ error: 'Lesson not found.' }, 404);

  try {
    const currentFingerprint = await fingerprintLessonContent(detail.lesson);
    const events = await listInstructorReviewHistory(
      configuration.INSTRUCTOR_REVIEW_DB,
      detail.lesson.id,
      curriculumRelease.id
    );
    return json({
      lessonId: detail.lesson.id,
      curriculumReleaseId: curriculumRelease.id,
      currentFingerprint,
      history: events.map((event) => ({
        ...event,
        isCurrentRevision: event.lessonContentSha256 === currentFingerprint
      }))
    });
  } catch {
    return json({ error: 'Unable to load instructor review history.' }, 503);
  }
};

export const POST: RequestHandler = async ({ request, url, locals, params }) => {
  const configuration = env as unknown as InstructorReviewEnvironment;
  if (!authorized(locals, configuration)) return json({ error: 'Not found' }, 404);
  if (!configuration.INSTRUCTOR_REVIEW_DB) {
    return json({ error: 'Instructor review storage is unavailable.' }, 503);
  }

  // Require a browser-origin request. Missing Origin is rejected rather than
  // guessing whether a non-browser caller is same-origin.
  if (request.headers.get('origin') !== url.origin) {
    return json({ error: 'Cross-origin review submission is not allowed.' }, 403);
  }
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return json({ error: 'Content-Type must be application/json.' }, 415);
  }

  const declaredLength = Number(request.headers.get('content-length') ?? 0);
  if (declaredLength > 16_384) return json({ error: 'Review submission is too large.' }, 413);

  const detail = findCurriculumLesson(params.lessonId);
  if (!detail) return json({ error: 'Lesson not found.' }, 404);

  let payload: unknown;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > 16_384) {
      return json({ error: 'Review submission is too large.' }, 413);
    }
    payload = JSON.parse(body);
    validateInstructorReviewSubmission(payload);
  } catch {
    return json({ error: 'Review submission is invalid.' }, 400);
  }

  try {
    const event = await appendInstructorReviewEvent({
      database: configuration.INSTRUCTOR_REVIEW_DB,
      identity: {
        id: locals.authUser!.id,
        email: locals.authUser!.email,
        emailVerified: locals.authUser!.emailVerified
      },
      allowlist: configuration.INSTRUCTOR_EMAIL_ALLOWLIST,
      lessonId: detail.lesson.id,
      curriculumReleaseId: curriculumRelease.id,
      lessonContent: detail.lesson,
      submission: payload
    });
    return json({ event }, 201);
  } catch (cause) {
    if (cause instanceof TypeError) {
      return json({ error: 'Review submission is invalid.' }, 400);
    }
    return json({ error: 'Unable to persist instructor review.' }, 503);
  }
};
