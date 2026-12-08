import { spawnSync } from 'node:child_process';

const database = 'guitarlab-instructor-review-local';
const suffix = Date.now().toString();
const reviewA = `self-delete-review-a-${suffix}`;
const reviewB = `self-delete-review-b-${suffix}`;
const requestA = `self-delete-request-a-${suffix}`;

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

function expectFailure(sql, message) {
  const result = spawnSync(
    'npx',
    ['wrangler', 'd1', 'execute', database, '--local', '--command', sql],
    { encoding: 'utf8' }
  );
  if (result.status === 0) throw new Error(message);
}

const schema = query(
  "SELECT name, type FROM sqlite_master WHERE name IN ('instructor_review_events', 'instructor_review_events_no_update', 'instructor_review_events_no_delete', 'instructor_review_events_lesson_revision_idx', 'instructor_review_events_reviewer_idx', 'instructor_review_deletion_requests', 'instructor_review_deletion_requests_transition_only', 'instructor_review_deletion_requests_no_delete') ORDER BY name"
);
for (const required of [
  'instructor_review_events',
  'instructor_review_events_no_update',
  'instructor_review_events_no_delete',
  'instructor_review_events_lesson_revision_idx',
  'instructor_review_events_reviewer_idx',
  'instructor_review_deletion_requests',
  'instructor_review_deletion_requests_transition_only',
  'instructor_review_deletion_requests_no_delete'
]) {
  if (!schema.includes(required)) throw new Error(`Missing review database object: ${required}`);
}

expectFailure(
  "INSERT INTO instructor_review_events (id, lesson_id, curriculum_release_id, lesson_content_sha256, rubric_version, reviewer_user_id, reviewer_email_snapshot, decision, findings_json, created_at) VALUES ('invalid-decision-test', 'lesson', 'release', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 1, 'reviewer', 'teacher@example.com', 'maybe', '{}', 1)",
  'Database accepted an invalid review decision.'
);

const fixture = (id, reviewer) =>
  `INSERT INTO instructor_review_events (id, lesson_id, curriculum_release_id, lesson_content_sha256, rubric_version, reviewer_user_id, reviewer_email_snapshot, decision, findings_json, created_at) VALUES ('${id}', 'lesson', 'release', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 1, '${reviewer}', '${reviewer}@example.com', 'approve', '[]', 10)`;
query(fixture(reviewA, 'reviewer-a'));
query(fixture(reviewB, 'reviewer-b'));

expectFailure(
  `DELETE FROM instructor_review_events WHERE id = '${reviewA}'`,
  'Database allowed deletion without an explicit self-deletion request.'
);

query(
  `INSERT INTO instructor_review_deletion_requests (id, reviewer_user_id, requested_at, completed_at, deleted_event_count, status) VALUES ('${requestA}', 'reviewer-a', 20, NULL, 0, 'processing')`
);
query("DELETE FROM instructor_review_events WHERE reviewer_user_id = 'reviewer-a'");
query(
  `UPDATE instructor_review_deletion_requests SET status = 'completed', completed_at = 21, deleted_event_count = 1 WHERE id = '${requestA}' AND status = 'processing'`
);

const remaining = query(
  `SELECT id FROM instructor_review_events WHERE id IN ('${reviewA}', '${reviewB}') ORDER BY id`
);
if (remaining.includes(reviewA)) throw new Error("Self-deletion did not erase the requester's event.");
if (!remaining.includes(reviewB)) throw new Error('Self-deletion erased another reviewer\'s event.');

expectFailure(
  `UPDATE instructor_review_deletion_requests SET deleted_event_count = 99 WHERE id = '${requestA}'`,
  'Database allowed a completed deletion receipt to be modified.'
);
expectFailure(
  `DELETE FROM instructor_review_deletion_requests WHERE id = '${requestA}'`,
  'Database allowed a deletion receipt to be deleted.'
);
expectFailure(
  `DELETE FROM instructor_review_events WHERE id = '${reviewB}'`,
  'Database allowed deletion of another reviewer\'s event.'
);

console.log('Instructor review D1 migrations passed: append-only constraints, reviewer-scoped self-deletion, and immutable minimal deletion receipts verified.');
