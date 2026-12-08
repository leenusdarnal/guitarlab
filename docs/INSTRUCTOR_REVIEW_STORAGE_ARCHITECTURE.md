# Instructor review storage architecture

**Status:** Implemented locally/CI; production provisioning not authorized or performed  
**Scope:** Persistent instructor review records for the GuitarLab curriculum.

## Persistence architecture

- `AUTH_DB` is the dedicated Better Auth identity/session database. It must not be reused for curriculum review records.
- The learner-domain Drizzle schema and `DB` binding are local/CI foundations only. Learner-domain cloud sync is not enabled.
- `wrangler.production.jsonc` binds only `AUTH_DB`; there is no production application-data D1 binding.
- A dedicated instructor-review D1 database is authoritative, isolated from both Better Auth identity data and learner-local data. Bind it server-side as `INSTRUCTOR_REVIEW_DB`.
- Production D1 provisioning and production binding remain separate infrastructure operations requiring explicit owner authorization.

## Review-event contract

1. Every submission is a new append-only event; prior decisions are never updated.
2. Bind every event to lesson ID, immutable curriculum release identifier, SHA-256 lesson-content fingerprint, rubric version, reviewer account ID, verified reviewer email snapshot, decision, dimension findings, comments, and server timestamp.
3. Derive reviewer identity from the authenticated server session. Never accept reviewer ID, email, role, timestamp, or decision authority from client-supplied identity fields.
4. Validate the current server-side allowlist on every read and write. Empty or malformed configuration denies access.
5. Derive current review state from the newest event for the exact current lesson fingerprint. A changed fingerprint makes the earlier decision stale without mutating history.
6. Keep endpoints private and responses `no-store`.
7. Require an explicit decision and findings for all eight rubric dimensions.

## Reviewer self-service deletion

- A verified, allowlisted reviewer may delete **only their own** instructor review events.
- The API derives reviewer ID from the Better Auth session and requires a same-origin DELETE request. There is no client-supplied reviewer ID, lesson selector, or arbitrary deletion target.
- The operation is atomic in the dedicated D1 database: create a processing receipt, delete events for that reviewer ID only, and complete the receipt in one D1 batch.
- Database triggers continue to reject ordinary event UPDATE/DELETE operations. The delete trigger permits deletion only while a matching self-deletion receipt is processing.
- Retain a minimal receipt containing request ID, reviewer account ID, request/completion timestamps, deleted event count and status. Do not copy review text, lesson IDs, decisions, rubric findings, or content fingerprints into the receipt.
- A completed receipt cannot be modified or deleted. It is a minimal record that a privacy erasure occurred, not a copy of the erased review history.
- No endpoint permits deletion of another reviewer's history or all history for a lesson.
- Broader retention and cleanup remains an administrator-controlled operational process; no scheduled global purge or automatic retention window is enabled by this change.

## Required release gates

- [x] Dedicated D1 schema and migration with append-only constraints.
- [x] Reviewer-scoped self-deletion endpoint and database-enforced deletion gate.
- [x] Local D1 tests for unauthorised deletion, owner-only deletion, preservation of other reviewers' records, and immutable receipts.
- [ ] CI and security integration tests pass on the final PR head.
- [ ] Production D1 provisioning/binding and migration; requires separate explicit authorization.
- [x] Dashboard deletion control with an irreversible-action confirmation and outcome message; API availability remains subject to the dedicated DB binding and CI/release gates.
- [ ] Qualified instructor review; automated checks and dashboard status never imply musical approval.
