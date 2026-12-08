# Instructor review storage architecture

**Status:** Proposed implementation contract; production provisioning not authorized or performed  
**Scope:** Persistent instructor review records for the GuitarLab curriculum.

## Persistence architecture gate

The read-only workspace is merged in PR #250. Persistent decisions remain disabled until the storage boundary below is implemented and verified.

### Current repository facts

- `AUTH_DB` is the dedicated Better Auth identity/session database. It must not be reused for curriculum review records.
- The learner-domain Drizzle schema and `DB` binding are local/CI foundations only. The accepted architecture explicitly says learner-domain cloud sync is not enabled.
- `wrangler.production.jsonc` currently binds only `AUTH_DB`; there is no production application-data D1 binding.
- Browser IndexedDB is the learner's private local-first store and is not an appropriate authoritative store for shared instructor decisions.

### Decision

Use a **dedicated instructor-review D1 database** as the authoritative store, isolated from both Better Auth identity data and learner-local data. Bind it server-side as `INSTRUCTOR_REVIEW_DB`. Do not place review data in browser storage, public curriculum JSON, Git, or the Better Auth database.

Provisioning the production D1 database and adding its production binding are separate infrastructure operations. Until the project owner authorizes and provisions that resource, implementation must remain read-only. Do not silently fall back to `AUTH_DB`, local-only `DB`, or an in-memory store.

### Data contract

1. Keep an append-only review-event table. Each submission is a new event; never update a prior decision.
2. Bind every event to `lesson_id`, immutable curriculum release identifier, SHA-256 lesson-content fingerprint, rubric version, reviewer account ID, verified reviewer email snapshot, decision, dimension findings, comments, and server timestamp.
3. Use the authenticated session identity from server locals. Never accept reviewer ID, email, role, timestamp, or decision authority from client-supplied identity fields.
4. Validate the current server-side allowlist on every write, not only when rendering the dashboard. Empty or malformed configuration denies all writes.
5. Derive current review state from the newest event for the exact current lesson fingerprint. A changed fingerprint makes the earlier decision stale without mutating history.
6. Preserve the full event history and expose only authorized instructor endpoints. Responses remain private and `no-store`.
7. Require an overall explicit decision and dimension-level findings for all eight rubric dimensions. Use explicit `pass`, `needs_changes`, or `not_applicable` outcomes; require rationale for `not_applicable`.
8. Store comments/findings as bounded validated text/JSON. Do not store learner personal data or audio evidence in this review system.

### Required implementation and release gates

- [ ] Provision dedicated D1 resource and add `INSTRUCTOR_REVIEW_DB` to local/preview/production bindings with environment-specific IDs.
- [ ] Add Drizzle schema and committed migration for append-only review events, checks, indexes, and foreign-key constraints where the release model supports them.
- [ ] Compute a deterministic SHA-256 fingerprint from canonical serialized lesson content; test that semantically unchanged canonical content hashes identically and any authored-field change changes the hash.
- [ ] Add server-only repository/use-case layer and authenticated, allowlist-protected write/read endpoints.
- [ ] Enforce append-only semantics in the database (including rejecting UPDATE/DELETE), not only by application convention.
- [ ] Add tests for unauthorized writes, forged reviewer identity, stale approvals, duplicate submissions, malformed rubric data, event-history preservation, and private cache headers.
- [ ] Add dashboard state/history/findings views. Keep all decision actions disabled until the persistence migration and endpoint tests pass.
- [ ] Apply migrations to local and isolated test D1 in CI. Production migration and deployment require a separate explicit release authorization.
- [ ] Obtain qualified instructor review; automated checks and dashboard status never imply musical approval.

PR #250 is the completed read-only stage only. It does not satisfy the persistence, human-review, or curriculum sign-off gates above.
