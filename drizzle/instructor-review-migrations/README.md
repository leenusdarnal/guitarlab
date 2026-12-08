# Instructor review database migrations

This migration directory belongs exclusively to the `INSTRUCTOR_REVIEW_DB` binding.
It must never be passed to the learner `DB` or Better Auth `AUTH_DB` migration commands.

The local Worker configuration uses a local-only D1 placeholder. Preview/production
bindings must be provisioned separately and reviewed before adding them to deployment
configuration. No production binding is defined by this change.

Review events are immutable during ordinary operation. Corrections and changed
decisions are represented by new events. Migration 0002 adds a narrowly scoped
self-service erasure exception: a verified, allowlisted reviewer can delete only
events whose reviewer ID comes from their authenticated server session. The delete
trigger permits removal only while a matching server-created deletion request is
processing. A D1 batch atomically creates the request, deletes that reviewer's events,
and completes the receipt. The minimal receipt is retained; review text, lesson IDs,
decisions, rubric findings, and content fingerprints are not copied into it.

There is no endpoint to delete another reviewer's history or all lesson history.
Broader retention/cleanup remains an administrator-controlled operational process.
