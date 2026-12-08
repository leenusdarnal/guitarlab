import { error, redirect } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import { findCurriculumLesson } from '../../../../lib/server/curriculum/catalog';
import { isAuthorizedInstructor } from '../../../../lib/server/instructor-access';
import type { PageServerLoad } from './$types';

interface InstructorEnvironment {
  INSTRUCTOR_EMAIL_ALLOWLIST?: string;
}

export const load: PageServerLoad = ({ locals, params, setHeaders }) => {
  setHeaders({ 'Cache-Control': 'private, no-store' });

  if (!locals.authUser || !locals.authSession) {
    redirect(303, '/login');
  }

  const instructorEnv = env as unknown as InstructorEnvironment;
  if (!isAuthorizedInstructor(locals.authUser, instructorEnv.INSTRUCTOR_EMAIL_ALLOWLIST)) {
    error(404, 'Not found');
  }

  const detail = findCurriculumLesson(params.lessonId);
  if (!detail) error(404, 'Lesson not found');

  return { detail };
};
