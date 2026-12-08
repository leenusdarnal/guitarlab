# Curriculum Release Bundle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an auditable, deterministic ZIP export of exact approved CMS lesson revisions that a Release Manager can apply through the normal GitHub PR workflow.

**Architecture:** Keep the feature inside the existing SvelteKit application and Cloudflare Worker. Server-only modules will resolve authorization, validate exact CMS workflow evidence, construct a candidate against the canonical curriculum base, persist append-only candidate events in the existing `CURRICULUM_CMS_DB`, and generate a bounded ZIP response. The Worker will have no GitHub write credentials or repository mutation path; GitHub CI and branch protection remain the publication gate.

**Tech Stack:** SvelteKit 3, Svelte 5, TypeScript, Cloudflare Workers/D1, existing CMS repositories, Vitest, Node test runner, existing curriculum validation scripts, Web APIs available in Workers.

**Spec:** `docs/superpowers/specs/2026-12-08-curriculum-release-bundle-design.md`

## Global Constraints

- Use the existing GuitarLab application and Worker; do not create another Worker, app, hostname, deployment pipeline, database, queue, storage service or CMS product.
- Use `CURRICULUM_CMS_DB` for CMS candidate/workflow state and `AUTH_DB` for identity/session only.
- Never add GitHub write credentials, OAuth scope expansion, repository mutation, automatic PR creation, merge, tag, release or deployment.
- Git under `content/curriculum/` remains the only published curriculum source.
- Only the Release Manager capability or allowlist-derived Super Admin may prepare or download a candidate.
- Require current qualified review of each exact immutable revision; reject a Release Manager who authored or approved any selected revision.
- Recompute revision hashes; pin candidates to exact base release ID and canonical file hashes.
- Keep candidate lifecycle append-only; downloading is not publication.
- Use private/no-store responses, same-origin/CSRF protections for state-changing actions, server-resolved actors, idempotency and fail-closed authorization.
- Do not include secrets, sessions, learner records, private instructor notes or unrelated CMS/admin data.
- Bound revision count, payload size, file count, ZIP size and Worker execution/memory use.
- Do not provision/bind/migrate the production CMS database, change secrets, or deploy. Local/CI migrations and tests only.
- Do not change published curriculum or perform the separate curriculum audit under this plan.

## Task 1 Read-only discovery record (main baseline `3edcfa4e085e6bcdd5fd85fd69e8a5f77658788e`)

- Canonical lesson datasets are exactly `content/curriculum/year-1-lessons.json` (52 lessons), `year-2-lessons.json` (52) and `year-3-specialisation-lessons.json` (48). A read-only scan found 152 lesson IDs and 152 unique IDs across all three datasets. Each lesson contains stable `id`, `curriculumId`, `curriculumWeekId`, `week` and `route` fields. Target resolution can therefore scan the three allowlisted datasets and must require exactly one ID match; no client path is needed.
- Current canonical curriculum JSON files relevant to validation total approximately 2,156,063 bytes (about 2.06 MiB): the three lesson datasets are approximately 1.996 MB, with outlines, Year 1 dashboard index, skill catalogue, skill-assessment profiles, taxonomy and release manifest making up the remainder.
- `scripts/validate-curriculum.mjs` and `scripts/validate-practice-taxonomy.mjs` are Node CLI scripts with top-level filesystem reads and local validation closures; neither currently exports a pure validator API. The first checks all 152 lessons, outlines, skill references, release linkage, assessment profiles and the generated Year 1 dashboard index. The second checks current/historical exercise taxonomy references and exact source-evidence excerpts. Shared extraction is possible but must preserve the full existing rule set and CLI behavior.
- The existing lesson JSON Schema is imported by `src/lib/server/curriculum-cms/domain.ts`; `validateLessonDraft` is already Worker-compatible and can validate an individual CMS lesson snapshot.
- The CMS migration location is `drizzle/curriculum-cms-migrations/`; the instructor review database is separately migrated under `drizzle/instructor-review-migrations/`. Local CMS tests run through `npm run db:curriculum-cms:setup:local` / `npm run db:curriculum-cms:test:local`. Production `wrangler.production.jsonc` still binds only `AUTH_DB`, not `CURRICULUM_CMS_DB`.
- Critical discovery: `curriculum_cms_workflow_events` already defines append-only event types (`submitted`, `review_assigned`, `changes_requested`, `approved`, `rejected`, `withdrawn`), but the current CMS server directory contains only draft/revision/audit repositories and a reviewer-assignment reader. The Control Panel pages have no submit, assignment-write or decision actions/forms. The existing separate `INSTRUCTOR_REVIEW_DB` events are keyed to a published `curriculum_release_id`, canonical `lesson_id` and lesson content hash; they cannot approve an unpublished CMS revision. Therefore Task 4 has been added to implement the missing workflow on the existing CMS event table before release eligibility. Do not treat an instructor-review event for published content as approval of a CMS draft.
- Release metadata has dependency edges: `skill-catalog.json`, `skill-assessment-profiles.json` and `practice-taxonomy.json` reference the active release; the Year 1 dashboard index must be regenerated when Year 1 lesson content changes. The practice-taxonomy validator requires current `sourceEvidence` to remain an exact excerpt from the authored exercise. Candidate composition may update mechanical release references and the derived dashboard index, but must fail with an actionable issue when a lesson edit requires a taxonomy evidence change that is not represented in an explicitly authored, reviewed source.
- In-memory memory headroom looks plausible for a bounded bundle (current curriculum JSON is about 2.06 MiB), but CPU time and peak allocation have not been measured in a Worker runtime. Task 7 must benchmark the maximum supported candidate under the actual configured Worker limits; do not ship an unbounded full-validation/archive path based only on file sizes.
- The current CMS reviewer helper treats an assignment as active only while the latest workflow event is `review_assigned`; after a decision, the event log must be replayed to prove the preceding assignment that authorized that decision. Tests must cover same-timestamp ordering via `rowid`.
- Repository state check: main push CI run #2252 completed successfully; docs-only PR #262 CI run #2253 completed successfully and PR #262 remains open at this discovery point.

## Review Focus

- Malformed or tampered CMS snapshots and SHA-256 mismatch — test that preparation fails closed and writes no prepared candidate.
- Stale, reassigned, rejected, withdrawn or superseded review evidence — test that only the current approval for the exact revision is accepted.
- A Release Manager who authored or approved one selected revision — test that the entire candidate is rejected.
- Path traversal, duplicate archive entries, oversized JSON and ZIP boundary conditions — test rejection before any downloadable response is produced.
- Base release/file hashes changing between preparation and download — test that the candidate becomes stale and cannot be downloaded as applicable.

---

## File structure and responsibilities

Final exact migration and route paths must follow the repository's existing conventions, confirmed in Task 1 before implementation.

- `src/lib/server/curriculum-release-bundle/lesson-targets.ts`: explicit stable lesson ID to canonical dataset mapping; reject unknown or ambiguous IDs.
- `src/lib/server/curriculum-release-bundle/candidate.ts`: pure candidate composition, manifest construction and deterministic serialization.
- `src/lib/server/curriculum-release-bundle/zip.ts`: bounded deterministic ZIP writer/reader integrity helpers; no filesystem access.
- `src/lib/server/curriculum-release-bundle/repository.ts`: D1 candidate/event persistence, idempotency, bounded reads and lifecycle replay.
- `src/lib/server/curriculum-release-bundle/workflow-repository.ts`: append-only submission, assignment and review-decision transitions over the existing `curriculum_cms_workflow_events` table, with audit/idempotency support.
- `src/lib/server/curriculum-release-bundle/authorization.ts`: release-specific eligibility checks composed from existing Control Panel authorization and CMS workflow evidence.
- `src/routes/control/curriculum/[draftId]/+page.server.ts` and `+page.svelte`: add explicit submit, assign-reviewer and assigned-review decision actions/forms using existing CMS workflow storage.
- `src/routes/control/curriculum/releases/+page.server.ts` and `+page.svelte`: Release Manager candidate preparation/list/download UI, only if consistent with route conventions found in Task 1.
- Existing curriculum validator modules/scripts: extract shared pure checks so Node CI and Worker preflight execute the same substantive rules.
- Existing CMS migration directory: candidate event/idempotency schema, additive only.
- Focused tests beside existing server modules and in existing scripts/browser acceptance conventions.

## Task 1: Read-only implementation discovery and architecture lock

**Files:** No application files changed. Deliverable is a short implementation note in the plan branch or an updated plan section before coding.

**Interfaces:**
- Consumes: approved design spec and current `main` repository.
- Produces: confirmed file paths, exact workflow event/API names and schemas, canonical lesson mapping, validator extraction boundary, D1 migration convention, static Worker runtime configuration review and an explicit benchmark gate for in-memory ZIP generation.

- [x] Inspect all CMS workflow event writers/readers, review routes, reviewer qualification checks and migrations. Confirmed event names/fields and append-only triggers; no CMS workflow write actions or review decision UI currently exist, so Task 4 adds them before release eligibility.
- [x] Inspect all three authored lesson datasets and their outline relationships. Verified 152 lesson records have 152 globally unique stable IDs across the three allowlisted files; each record carries canonical linkage fields.
- [x] Inspect `scripts/validate-curriculum.mjs`, `scripts/validate-practice-taxonomy.mjs`, their fixtures and CI invocation. Confirmed both are Node CLI scripts with top-level filesystem reads and no reusable pure validator exports.
- [x] Inspect `wrangler.jsonc`, `wrangler.production.jsonc`, current D1 migration layout, CMS repository patterns, route guards and browser acceptance scripts. Confirmed local CMS D1 migrations and browser acceptance paths; production config remains without a CMS binding.
- [x] Measure current canonical curriculum bytes and worst-case dataset sizes. The relevant JSON set is 2,156,063 bytes; Worker response/CPU limits are not explicitly configured in the repo, and actual Worker CPU/peak-memory measurements are not available from static inspection. The bounded ZIP decision is gated on Task 7 benchmark/acceptance; do not ship if that benchmark exceeds the actual account/runtime limits.
- [x] Update this plan with the exact migration path, route path, event names, stable lesson mapping and function signatures. The missing workflow implementation scope is now Task 4; runtime limits remain an explicit Task 7 benchmark gate.

**Verification:** Read-only repository inspection only; no code, migration or infrastructure change. The task is complete only when every open implementation question in spec section 14 has a documented evidence-based answer or a clearly stated blocker.

## Task 2: Extract shared curriculum validation without changing rules

**Files:**
- Modify: `scripts/validate-curriculum.mjs`
- Modify: `scripts/validate-practice-taxonomy.mjs`
- Create: pure shared validator module(s) under the established curriculum validation source path.
- Test: focused unit tests for the extracted validators and existing curriculum validation scripts.

**Interfaces:**
- Consumes: Task 1's confirmed pure validation boundary.
- Produces: importable synchronous/pure validation functions with typed input and structured issue output; Node scripts remain thin filesystem adapters and preserve their current CLI output/exit semantics.

- [ ] Write tests that exercise representative valid and invalid outline, lesson, skill catalogue, assessment profile and taxonomy data using current repository fixtures.
- [ ] Run the focused tests and confirm the new extraction tests fail before implementation.
- [ ] Extract the existing substantive checks without weakening, rewording or dropping any rule; preserve current issue messages where scripts/tests rely on them.
- [ ] Refactor both Node scripts to load files and call the shared functions; do not make Worker modules import Node filesystem/process APIs.
- [ ] Run `npm run curriculum:validate` and focused tests; verify the current checked-in curriculum passes with the same validation coverage.
- [ ] Commit the validator extraction independently.

## Task 3: Stable lesson targeting and deterministic candidate composition

**Files:**
- Create: `src/lib/server/curriculum-release-bundle/lesson-targets.ts`
- Create: `src/lib/server/curriculum-release-bundle/candidate.ts`
- Test: focused Vitest files for target resolution, candidate composition and serialization.

**Interfaces:**
- Consumes: Task 1 mapping evidence and Task 2 shared validators.
- Produces: `resolveCanonicalLessonTarget(lessonId: string, canonicalFiles: CanonicalCurriculumFiles): LessonTarget`; `buildReleaseCandidate(input: CandidateInput): CandidateBuildResult`; `serializeCanonicalJson(value: unknown): string`.
- `CandidateInput` contains the canonical base file map, parsed release manifest, selected immutable revision snapshots, exact eligible-review evidence and a single creation timestamp. `LessonTarget` contains one allowlisted relative path and the unique lesson array index/record identity. `CandidateBuildResult` contains only changed canonical files, proposed release metadata, manifest data and validation report; it does not persist or publish.
- `CanonicalCurriculumFiles` is a readonly map of allowlisted relative paths to parsed JSON values. `CandidateBuildResult.files` is a readonly map of relative paths to UTF-8 text; manifest file entries are sorted by path and include SHA-256 hashes. Define these types in the module and export only the types consumed by later tasks.

- [ ] Write tests proving each supported stable lesson ID resolves to exactly one canonical dataset record and unknown/ambiguous IDs fail closed.
- [ ] Write tests proving a revision replaces only its matching lesson record and preserves unrelated records, stable IDs, outline links and dataset schema metadata.
- [ ] Write tests for release ID/version progression, parent release ID, compatibility metadata and preservation of learner-history policy; reject unsupported or ambiguous compatibility changes.
- [ ] Write tests proving identical canonical base plus identical revision set yields byte-identical JSON, manifest ordering and SHA-256 values.
- [ ] Include the validator dependency closure: update release references in skill catalogue, assessment profiles and practice taxonomy; regenerate the Year 1 dashboard index with behavior byte-compatible with `scripts/generate-curriculum-index.mjs` when Year 1 lessons change. Preserve taxonomy `sourceEvidence`; fail candidate validation if a lesson edit makes evidence stale rather than silently rewriting taxonomy.
- [ ] Implement the explicit allowlisted mapping and pure candidate composition; reject attempts to write arbitrary paths or fields outside the supported lesson/release contract.
- [ ] Run focused tests and shared curriculum validation against composed candidate fixtures; commit.

## Task 4: Complete the existing CMS review workflow

**Files:**
- Create: `src/lib/server/curriculum-cms/workflow-repository.ts` and focused tests.
- Modify: `src/routes/control/curriculum/+page.server.ts`, `src/routes/control/curriculum/+page.svelte`, `src/routes/control/curriculum/[draftId]/+page.server.ts`, `src/routes/control/curriculum/[draftId]/+page.svelte`.
- Add an additive migration under `drizzle/curriculum-cms-migrations/` only if the tests prove a workflow idempotency field/index is required.

**Interfaces:**
- Consumes: existing role/capability resolution, CMS draft/revision repository, `curriculum_cms_workflow_events` schema and reviewer qualification.
- Produces: tested server-only transitions for `submitted`, `review_assigned`, `approved`, `changes_requested`, `rejected` and `withdrawn`; all events bind an exact immutable revision ID.
- Add repository functions with explicit input/output types for submit, assign, decide, latest revision state and review-history reads. Use database sequence/rowid as the deterministic tie-breaker when timestamps match.
- Submission and decision actors are always resolved from verified session/role state. Reviewer qualification requires both the existing `instructor_reviewer` role and the verified instructor allowlist; reviewer decisions additionally require the latest applicable assignment for that exact revision.
- A reviewer must not approve their own authored revision. Candidate eligibility later rechecks the exact revision, latest decision, reviewer qualification and current role so revoked authority cannot be used for release.

- [ ] Write tests for legal and illegal workflow transitions, stale/non-head revisions, duplicate submissions, duplicate assignments, reassignment, decision after reassignment, and decisions after withdrawal/rejection.
- [ ] Write tests proving only Curriculum Admin/Super Admin with `review.assign` can assign a qualified existing reviewer; never accept reviewer identity or email from form data.
- [ ] Write tests proving only a qualified Instructor Reviewer with exact active assignment can approve/request changes/reject; editors, release managers, auditors and unassigned reviewers are denied on direct requests.
- [ ] Write tests preventing self-review and proving a decision is bound to the exact immutable revision fingerprint and author.
- [ ] Run the focused tests and confirm each new behavior fails for the expected reason before implementation.
- [ ] Implement append-only event writes and required audit writes atomically where supported; add request-id uniqueness only if needed to make retries safe. Never mutate or delete historical workflow events.
- [ ] Add minimal submit/assign/review forms to the existing draft and reviewer views. Keep reviewer visibility scoped to the assigned revision and preserve private/no-store headers.
- [ ] Verify a decision ends the active assignment queue while retaining enough prior event history to prove which assigned reviewer made the decision.
- [ ] Run focused tests, local CMS migration tests and the full existing suite; commit.

**Expected:** a real CMS workflow can submit a revision, assign a qualified reviewer, and record an exact-revision approval or rejection. No release candidate can be prepared until this workflow has produced valid evidence.

## Task 5: Qualified review evidence and separation-of-duties gate

**Files:**
- Create: `src/lib/server/curriculum-release-bundle/authorization.ts`
- Modify only existing workflow readers if Task 1 proves a narrowly scoped read API is missing.
- Test: focused authorization/review eligibility tests.

**Interfaces:**
- Consumes: existing `resolveControlPanelAccess`, current CMS workflow repository and instructor qualification source.
- Produces: `assertReleaseCandidateEligibility(input: EligibilityInput): Promise<EligibleRevision[]>`; `EligibilityInput` contains the authenticated actor, selected `{ draftId, revisionId }[]`, D1 database handles required by the verified workflow source, and the request timestamp. Each `EligibleRevision` pins draft ID, revision ID/number, content hash, author ID, current approval event ID and minimized reviewer identity snapshot. The function throws a typed eligibility error with a stable code and safe, bounded message.

- [ ] Write tests for Release Manager and Super Admin eligibility, and denial for Curriculum Admin without Release Manager, Editor, Reviewer and Auditor.
- [ ] Write tests for exact-revision assignment, qualified reviewer status, current approval, and invalidation after reassignment, requested changes, rejection, withdrawal or a later revision.
- [ ] Write tests rejecting a candidate if the actor authored or approved any selected revision, including mixed batches where only one item violates separation of duties.
- [ ] Implement eligibility using the existing canonical workflow event source; if required qualified evidence lives in the instructor-review store, use its established repository/API and do not infer approval from CMS admin audit events.
- [ ] Re-read all source revisions and workflow evidence server-side at preparation and download; ignore client-supplied role, status, actor, author, timestamp and content.
- [ ] Run focused tests; commit.

## Task 6: Candidate persistence, append-only lifecycle and idempotency

**Files:**
- Create: additive migration in the confirmed existing CMS migration directory.
- Create: `src/lib/server/curriculum-release-bundle/repository.ts`
- Test: repository tests using the existing local D1 test harness.

**Interfaces:**
- Consumes: Task 5 eligible revision snapshots and Task 3 candidate manifest.
- Produces: `createReleaseCandidate(input: CreateReleaseCandidateInput): Promise<ReleaseCandidate>`, `appendReleaseCandidateEvent(input: AppendReleaseCandidateEventInput): Promise<void>`, `getReleaseCandidate(id: string): Promise<ReleaseCandidate | null>`, `listReleaseCandidates(limit: number): Promise<ReleaseCandidateSummary[]>`, `getLatestCandidateState(id: string): Promise<ReleaseCandidateState>`.
- `CreateReleaseCandidateInput` contains idempotency key, actor snapshot, base release ID/hash map, proposed release ID, exact eligible revision references/fingerprints, manifest JSON and bundle hash. `ReleaseCandidate` contains candidate ID, creation timestamp, immutable input references, manifest and current derived state. `AppendReleaseCandidateEventInput` contains candidate ID, one allowed event type, actor snapshot, timestamp and bounded metadata; never accepts arbitrary client metadata.
- Candidate creation and its initial `prepared` event must be atomic; events are immutable and ordered by database sequence, not timestamp alone.

- [ ] Write migration/repository tests for candidate creation, append-only events, state replay, idempotency-key uniqueness and atomic failure behavior.
- [ ] Run tests against the current local CMS migration baseline and confirm the new tests fail before implementation.
- [ ] Add only the candidate metadata and event/idempotency structures required by the approved design; do not copy full revision payloads into candidate event rows.
- [ ] Implement bounded candidate metadata reads and deterministic event replay; duplicate idempotency keys return the original candidate or a clear conflict, never a second ambiguous candidate.
- [ ] Test prepared, downloaded, stale, rejected and withdrawn states; permit `merged` only for a separately verified reconciliation input, not a user-entered claim or download.
- [ ] Run the established local CMS migration and database tests; commit. Do not apply any remote/production migration.

## Task 7: Safe deterministic ZIP generation

**Files:**
- Create: `src/lib/server/curriculum-release-bundle/zip.ts`
- Modify: `src/lib/server/curriculum-release-bundle/candidate.ts` only as needed for bundle file assembly.
- Test: ZIP format, checksum, determinism and resource-bound tests.

**Interfaces:**
- Consumes: immutable candidate manifest, validation report and allowlisted candidate files.
- Produces: `createDeterministicReleaseZip(input: ZipInput): Uint8Array`; fixed archive ordering, fixed metadata fields, UTF-8 names and no compression unless Task 1 demonstrates a safe supported alternative.

- [ ] Write tests for archive extraction compatibility, exact file list, SHA-256 checksum verification and byte-for-byte determinism.
- [ ] Benchmark maximum supported candidate preparation, full shared validation (if extracted), ZIP generation CPU time and peak memory under the actual Worker compatibility/runtime limits. Include representative Year 1, Year 2 and Year 3 updates plus a multi-dataset candidate; fail closed or reduce the supported candidate cap if the budget is exceeded.
- [ ] Write tests rejecting absolute paths, `..` traversal, duplicate paths, directory/file collisions, unsupported entry types, malformed names and unapproved file roots.
- [ ] Write tests for revision-count, per-file, total uncompressed, file-count and final ZIP byte limits; test boundary and one-byte-over cases.
- [ ] Implement a small dependency-free ZIP writer only if Task 1 confirms it is safe within Worker limits; otherwise stop for owner-approved design revision.
- [ ] Verify output with an independent ZIP parser in tests and confirm no partial artifact is returned on error; commit.

## Task 8: Release candidate server routes and Control Panel UI

**Files:**
- Create: confirmed release-candidate route `+page.server.ts` and `+page.svelte`.
- Modify: existing Control Panel navigation only if needed to expose the release workspace to authorized roles.
- Test: server action/load tests and Control Panel browser acceptance.

**Interfaces:**
- Consumes: Tasks 2–6.
- Produces: authenticated candidate preparation, candidate listing and authorized download endpoints; downloads regenerate/verify from persisted candidate references and never trust a client-provided file path or payload.

- [ ] Write tests for direct GET/POST access by every role, unauthenticated requests, missing CMS binding, missing identity, CSRF/cross-origin requests and private/no-store headers.
- [ ] Write tests for successful preparation by eligible Release Manager, bounded actionable validation failure, repeated idempotent submission and download of the same immutable candidate.
- [ ] Implement server load/actions with fresh actor/capability resolution on every request; ensure Super Admin remains allowlist-derived and no role is accepted from form data.
- [ ] Implement a concise Control Panel workflow showing candidate ID, base/proposed release, selected revisions, review evidence summary, validation state, file list, checksum and explicit unpublished status.
- [ ] Implement ZIP download with safe content disposition, private/no-store headers and no service-worker caching; record download event without changing draft/review/published state.
- [ ] Extend browser acceptance to cover the authorized happy path and direct-request denials; commit.

## Task 9: End-to-end acceptance, documentation and CI

**Files:**
- Modify: relevant curriculum CMS browser acceptance and CI scripts only where needed.
- Create/modify: focused documentation for the Release Manager handoff and bundle application process.
- Test: existing full validation and CI suite.

**Interfaces:**
- Consumes: complete candidate workflow.
- Produces: verified release bundle workflow with no publication authority added to the Worker.

- [ ] Add end-to-end tests for exact approved revisions, mixed batches, stale base, tampered revision hash, stale approvals, author/reviewer conflict, ZIP checksum and deterministic regeneration.
- [ ] Test failure atomicity: validator, candidate persistence, audit append or ZIP creation failure must never return a successful prepared candidate.
- [ ] Test interrupted/repeated download; a re-download returns the same candidate artifact while remaining unpublished.
- [ ] Document fresh-branch application, checksum verification, `npm run curriculum:validate`, standard CI, qualified review, PR candidate ID and rejection/stale handling.
- [ ] Run `npm run format:check`, `npm run lint`, `npm run check`, `npm run test:run`, `npm run curriculum:validate`, `npm run build`, relevant browser acceptance and the full GitHub Actions workflow.
- [ ] Inspect the generated PR diff and confirm there are no GitHub credentials, repository mutation calls, new services, production bindings, production migrations, deployment changes or published curriculum modifications.
- [ ] Commit documentation and tests; open a normal implementation PR for review. Do not merge unless the owner authorizes it under the project's merge instruction and all required CI passes.

## Task 10: Release candidate reconciliation — explicitly out of scope

A candidate may not be marked `merged` based only on a pasted PR URL, user assertion, branch name or download event. The approved design requires verified reconciliation with the merged Git release, but no GitHub credentials or repository mutation may be added. The implementation must leave candidates unpublished unless a separately approved, trustworthy reconciliation mechanism is designed. Do not implement reconciliation as an undocumented shortcut in this plan.

## Final safety gate

- No production D1 binding/provisioning, remote migration, secret update or deployment.
- No GitHub token, App installation credential, OAuth scope change or repository write call in the Worker.
- No candidate state can cause learner-facing content to change.
- No generated/downloaded ZIP is described as published.
- Any unresolved validator parity, qualified review evidence, mapping ambiguity or Worker resource constraint blocks release and must be raised for owner decision.
