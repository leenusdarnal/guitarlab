# Instructor review database migrations

This migration directory belongs exclusively to the `INSTRUCTOR_REVIEW_DB` binding.
It must never be passed to the learner `DB` or Better Auth `AUTH_DB` migration commands.

The local Worker configuration uses a local-only D1 placeholder. Preview/production
bindings must be provisioned separately and reviewed before adding them to deployment
configuration. No production binding is defined by this change.

Review events are immutable. The database rejects UPDATE and DELETE operations with
triggers; corrections and changed decisions must be represented by a new event.
