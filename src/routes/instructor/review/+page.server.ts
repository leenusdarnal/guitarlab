import { error, redirect } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import { listCurriculumRoutes, getCurriculumStats } from '../../../lib/server/curriculum/catalog';
import { isAuthorizedInstructor } from '../../../lib/server/instructor-access';
import type { PageServerLoad } from './$types';

interface InstructorEnvironment {
  INSTRUCTOR_EMAIL_ALLOWLIST?: string;
}

export const load: PageServerLoad = ({ locals, setHeaders }) => {
  setHeaders({ 'Cache-Control': 'private, no-store' });

  if (!locals.authUser || !locals.authSession) {
    redirect(303, '/login');
  }

  const instructorEnv = env as unknown as InstructorEnvironment;
  if (!isAuthorizedInstructor(locals.authUser, instructorEnv.INSTRUCTOR_EMAIL_ALLOWLIST)) {
    error(404, 'Not found');
  }

  const routes = listCurriculumRoutes();
  const lessons = routes.flatMap((route) =>
    route.weeks.map((week) => ({
      id: week.lessonId,
      title: week.title,
      focus: week.focus,
      week: week.week,
      routeId: route.id,
      routeTitle: route.title,
      tier: route.tier,
      contentVersion: route.contentVersion,
      estimatedMinutes: week.estimatedMinutes
    }))
  );

  return {
    reviewer: { name: locals.authUser.name },
    stats: getCurriculumStats(),
    routes: routes.map(({ id, title, tier, totalLessons }) => ({
      id, title, tier, totalLessons
    })),
    lessons
  };
};
