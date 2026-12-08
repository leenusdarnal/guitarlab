import { spawnSync } from 'node:child_process';

const database = 'guitarlab-instructor-review-local';

function query(sql) {
  const result = spawnSync(
    'npx',
    ['wrangler', 'd1', 'execute', database, '--local', '--command', sql],
    { encoding: 'utf8' }
  );
  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout);
    process.exit(result.status ?? 1);
  }
  return result.stdout;
}

const schema = query(
  "SELECT name, type FROM sqlite_master WHERE name IN ('instructor_review_events', 'instructor_review_events_no_update', 'instructor_review_events_no_delete', 'instructor_review_events_lesson_revision_idx', 'instructor_review_events_reviewer_idx') ORDER BY name"
);
for (const required of [
  'instructor_review_events',
  'instructor_review_events_no_update',
  'instructor_review_events_no_delete',
  'instructor_review_events_lesson_revision_idx',
  'instructor_review_events_reviewer_idx'
]) {
  if (!schema.includes(required)) throw new Error(`Missing review database object: ${required}`);
}

const invalidDecision = spawnSync(
  'npx',
  [
    'wrangler',
    'd1',
    'execute',
    database,
    '--local',
    '--command',
    "INSERT INTO instructor_review_events (id, lesson_id, curriculum_release_id, lesson_content_sha256, rubric_version, reviewer_user_id, reviewer_email_snapshot, decision, findings_json, created_at) VALUES ('invalid-decision-test', 'lesson', 'release', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 1, 'reviewer', 'teacher@example.com', 'maybe', '{}', 1)"
  ],
  { encoding: 'utf8' }
);
if (invalidDecision.status === 0) throw new Error('Database accepted an invalid review decision.');

console.log('Instructor review D1 migration passed: table, indexes, append-only triggers and decision constraint verified.');
