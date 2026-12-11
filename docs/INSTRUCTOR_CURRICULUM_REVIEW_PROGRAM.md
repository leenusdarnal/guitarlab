# Instructor Curriculum Review Program

## Purpose

GuitarLab requires qualified human review of the complete authored curriculum before the curriculum is represented as instructor-verified. Automated validation and instructor approval are separate evidence and must never be conflated.

The instructor dashboard is the operational workspace for this programme. It must cover every lesson in the canonical curriculum catalogue, not only the newest pull request.

## Scope

The current canonical catalogue contains six routes and 152 lessons:

| Route | Lessons |
| --- | ---: |
| Year 1 | 52 |
| Year 2 | 52 |
| Rock & Blues | 12 |
| Fingerstyle Acoustic | 12 |
| Jazz & Harmony | 12 |
| All-Round Musician | 12 |
| **Total** | **152** |

The dashboard must derive route and lesson inventory from `src/lib/server/curriculum/catalog.ts`; it must not maintain a second hard-coded catalogue.

## Review dimensions

Every lesson receives an individual review against the following dimensions:

1. **Musical accuracy** — notes, intervals, chord spelling, chord quality, voicings, fretboard positions, tuning assumptions, rhythm, notation, TAB, voice leading and terminology.
2. **Pedagogical quality** — clear objectives, accurate explanations, appropriate sequencing, scaffolding, practice guidance and progression from prior knowledge.
3. **Exercise quality** — exercises match the lesson objective, are feasible on the stated instrument/setup, include useful feedback/corrections and progress appropriately.
4. **Skill alignment** — lesson-to-skill mappings are supported by the actual teaching and assessment evidence; no unsupported tags.
5. **Assessment validity** — success criteria are observable and fair. Draft assessment profiles and unapproved automated grading must remain explicitly draft/unapproved.
6. **Accessibility and inclusion** — readable instructions, accessible alternatives, inclusive language, reasonable physical adaptations and no reliance on colour or audio alone where avoidable.
7. **References and rights** — cited resources are relevant, available, accurately described and appropriately licensed; original examples are distinguished from quoted material.
8. **Cross-curriculum coherence** — terminology, tuning, notation conventions, prerequisite references, review topics and difficulty progression remain consistent across routes.

A review record must support an overall decision plus dimension-level findings and actionable comments. A dimension may be marked pass, needs changes, or not applicable, with a rationale where required.

## Review states

Use explicit states and never infer approval from the absence of findings:

- **Not reviewed** — no qualified instructor has submitted a review for this lesson revision.
- **In review** — a qualified instructor has started but not completed the review.
- **Changes requested** — one or more findings require author action.
- **Approved** — a qualified instructor explicitly approved the exact lesson revision.
- **Rejected** — a qualified instructor explicitly rejected the exact lesson revision.
- **Stale** — the reviewed lesson revision changed after the decision; a new review is required.

Automated checks are displayed independently as pass, fail, or not run. A passing CI run is not an instructor approval.

## Revision and audit requirements

- Every review is bound to the exact curriculum release and a stable lesson content fingerprint (or equivalent immutable revision identifier).
- A content change invalidates the approval for the changed lesson. Unchanged lessons may retain their approval only when their content fingerprints remain identical.
- Record reviewer identity, verified instructor authorization, timestamp, decision, rubric version, reviewed revision, comments and change requests.
- Preserve review history; do not overwrite prior decisions.
- Only authorized instructors may create or change review records.
- Authorization is denied by default. A normal authenticated learner must never gain instructor access merely by signing in.
- Review APIs and pages must be private, non-cacheable and protected on the server.
- Do not expose instructor allowlists, secrets or private review records to client bundles or unauthorised users.

## Dashboard requirements

The dashboard must provide:

- Curriculum-wide coverage summary across all six routes and 152 lessons.
- Filters by year/route, review state, reviewer, and outstanding findings.
- A queue showing every lesson, its current revision, automated-check state and instructor-review state.
- A lesson detail view with the authored content, exercises, references, skill mappings and structured rubric.
- Clear distinction between content review, automated validation and learner acceptance.
- Review history and stale-approval indicators.
- Keyboard-accessible controls, semantic headings, visible focus, responsive layout and accessible status text.
- The existing GuitarLab Modern Music Studio design direction; no new visual framework or competing theme.

## PR #244 treatment

PR #244 (`curriculum: complete Year 3 specialist lesson authoring`) is the first candidate batch, not the entire review scope. Its 16 new/updated specialist lessons should enter the queue alongside the other 136 lessons. Its curriculum changes remain unmerged until:

1. Required CI and migration-fingerprint checks pass.
2. Browser/learner acceptance is complete.
3. A qualified guitar instructor reviews the affected lessons and records approval against the exact revision.

The dashboard must not auto-approve PR #244 or treat the PR's technical checks as musical sign-off.

## Delivery sequence

1. **Inventory and secure entry point:** derive all 152 lessons from the canonical catalogue; add a server-enforced instructor authorization gate that denies access by default.
2. **Read-only review workspace:** curriculum-wide queue, filters, lesson detail and rubric, with automated validation shown separately from human review.
3. **Persistent review records:** design and test storage, reviewer identity, immutable revision binding, history and stale-review invalidation before enabling decisions.
4. **Review actions:** allow authorized instructors to submit dimension findings, comments, change requests and explicit decisions.
5. **Release gate:** report curriculum review coverage and block claims of instructor verification until the required review scope is complete.

No production configuration, secrets, remote database, production deployment or remote migration may be changed as part of the initial read-only dashboard stage.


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

## Acceptance criteria

- [ ] The queue includes exactly the lessons returned by the canonical catalogue (currently 152 across six routes).
- [ ] No second hard-coded route or lesson inventory is introduced.
- [ ] Unreviewed lessons are shown as **Not reviewed**, never implicitly approved.
- [ ] Access is denied when no instructor authorization is configured.
- [ ] Unauthenticated, unverified, and non-allowlisted users cannot access instructor pages or data.
- [ ] Private responses use a no-store cache policy.
- [ ] Automated validation and human review are displayed as independent statuses.
- [ ] Review decisions are bound to exact lesson revisions and become stale after relevant content changes.
- [ ] Review history is append-only and includes reviewer identity and timestamps.
- [ ] PR #244 is represented as a 16-lesson candidate within the full 152-lesson review scope.
- [ ] Keyboard, screen-reader, responsive and browser acceptance tests cover the dashboard.
- [ ] No production deployment or remote migration is performed without separate authorization.


## Implementation status and remaining delivery — 11 December 2026

This section records the implementation boundary and the remaining work for the instructor-facing review workspace. The live engineering task state and verification evidence belong in [ENGINEERING_QUALITY_TRACKER.md](ENGINEERING_QUALITY_TRACKER.md) under **IR-01**; this programme document owns the functional requirements and acceptance contract.

### Delivered foundations

The following capabilities are present on the repository's mainline as delivered by the referenced merged pull requests:

| Area | Delivered scope | Boundary |
|---|---|---|
| Protected read-only workspace | PR #250 adds the instructor queue, route/search filtering, lesson detail and the eight-dimension rubric preview for the canonical catalogue. | It does not submit rubric decisions or comments. |
| Persistence foundation | PR #252 adds the isolated instructor-review D1 schema and append-only database constraints, with local/CI binding only. | No production D1 resource or production binding is provisioned. |
| Review domain | PR #253 adds revision fingerprinting, rubric validation, server-only repository operations and review-history retrieval. | Domain/repository support is not itself an instructor-facing submission workflow. |
| Authenticated review API | PR #254 adds revision-bound authenticated review read/write endpoints, server-derived reviewer identity and allowlist checks. | The dashboard has not yet integrated the full rubric submission and decision experience. |
| Personal history control | PR #255 adds the authenticated endpoint and confirmation flow for deleting the current reviewer's own history, with a receipt record. | This does not permit deletion or mutation of append-only review events. |

### Current user-facing gap

The current instructor dashboard remains a read-only review preview. The lesson detail page renders authored lesson content and the eight rubric dimensions, but it does not yet expose the complete rubric form, actionable findings/comments, explicit overall decision controls, or a usable review-history view. Curriculum-wide reviewed/approved/remaining coverage must be derived from current revision-bound review records; hard-coded zero-reviewed counters are not acceptable as the completed experience.

Do not describe the instructor review workspace as complete or instructor-verified until the remaining acceptance criteria below pass. The CMS /control editorial workflow is a separate system: its exact-draft-revision assignment and approve/reject/request-changes events in CURRICULUM_CMS_DB must not be conflated with canonical lesson rubric reviews in INSTRUCTOR_REVIEW_DB.

### Remaining implementation sequence

1. **Integrate the rubric form:** provide explicit `pass`, `needs_changes` and `not_applicable` outcomes for all eight dimensions; require a rationale for every not-applicable outcome; validate bounded evidence/comments and actionable findings.
2. **Add overall decisions:** allow an authorized instructor to explicitly submit `approved`, `changes_requested` or `rejected` for the exact current lesson revision. Show the revision/release being reviewed before submission and confirm the saved result from the server response.
3. **Connect live status and history:** derive lesson state, reviewer/timestamp, findings and history from the authenticated review API and current content fingerprint. Show stale decisions as stale, never as current approval. Replace placeholder coverage totals with catalogue-derived, API-backed metrics.
4. **Complete queue filters:** support route, review state, reviewer and outstanding findings without exposing private review records to unauthorized users.
5. **Harden and verify the experience:** add API/UI integration tests for unauthorized access, forged identity, missing database binding, stale fingerprints, malformed rubric payloads, append-only history, duplicate submissions, private/no-store headers and reviewer scope. Add browser acceptance for keyboard, screen-reader semantics, responsive layouts, error/retry and successful submission/history refresh.
6. **Keep production activation separate:** local/CI migrations and tests may be implemented and verified, but production D1 provisioning, production binding, remote migration and deployment require separate explicit owner authorization.

### Completion definition

- [ ] Every one of the eight dimensions has a required explicit outcome and validated evidence/rationale rules.
- [ ] An authorized instructor can submit an overall decision and actionable findings against the exact current lesson revision.
- [ ] The server derives reviewer identity and authorization; client-supplied identity or role fields are ignored/rejected.
- [ ] A changed lesson fingerprint makes the previous review visibly stale and cannot count toward current approval coverage.
- [ ] Review history is visible to authorized instructors and remains append-only; self-history deletion follows the separately documented privacy workflow without mutating review events.
- [ ] Queue filters and coverage metrics reflect current API-backed review records across the canonical catalogue.
- [ ] Automated API, unit, Svelte/type, lint, browser and accessibility checks pass on the final PR head; manual instructor/browser acceptance is recorded separately.
- [ ] No production database resource, binding, remote migration or deployment is changed without separate authorization.
