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
- `src/lib/server/curriculum-release-bundle/authorization.ts`: release-specific eligibility checks composed from existing Control Panel authorization and CMS workflow evidence.
- `src/routes/control/curriculum/releases/+page.server.ts` and `+page.svelte`: Release Manager candidate preparation/list/download UI, only if consistent with route conventions found in Task 1.
- Existing curriculum validator modules/scripts: extract shared pure checks so Node CI and Worker preflight execute the same substantive rules.
- Existing CMS migration directory: candidate event/idempotency schema, additive only.
- Focused tests beside existing server modules and in existing scripts/browser acceptance conventions.

## Task 1: Read-only implementation discovery and architecture lock

**Files:** No application files changed. Deliverable is a short implementation note in the plan branch or an updated plan section before coding.

**Interfaces:**
- Consumes: approved design spec and current `main` repository.
- Produces: confirmed file paths, exact workflow event/API names and schemas, canonical lesson mapping, validator extraction boundary, D1 migration convention, Worker runtime limits and a go/no-go decision for in-memory ZIP generation.

- [ ] Inspect all CMS workflow event writers/readers, review routes, reviewer qualification checks and migrations. Record exact event types, fields, ordering/tie-break rules and how assignment/decision freshness is established.
- [ ] Inspect all three authored lesson datasets and their outline relationships. Prove how each stable lesson ID resolves to exactly one file and one record; identify whether draft content contains enough canonical linkage fields.
- [ ] Inspect `scripts/validate-curriculum.mjs`, `scripts/validate-practice-taxonomy.mjs`, their fixtures and CI invocation. Identify pure functions that can be imported by both Node and Worker without filesystem/process dependencies.
- [ ] Inspect `wrangler.jsonc`, `wrangler.production.jsonc`, current D1 migration layout, CMS repository patterns, route guards and browser acceptance scripts. Confirm production binding absence remains unchanged.
- [ ] Measure current canonical curriculum bytes, worst-case selected lesson bytes, Worker response limits and practical memory/CPU headroom. Decide whether a dependency-free ZIP store writer is safe within explicit limits.
- [ ] Update this plan with the exact migration path, route path, event names, stable lesson mapping and function signatures. If any requirement needs a new service, production resource, credential, GitHub write capability or unsafe archive strategy, stop and request owner approval rather than expanding scope.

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
- [ ] Implement the explicit allowlisted mapping and pure candidate composition; reject attempts to write arbitrary paths or fields outside the supported lesson/release contract.
- [ ] Run focused tests and shared curriculum validation against composed candidate fixtures; commit.

## Task 4: Qualified review evidence and separation-of-duties gate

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

## Task 5: Candidate persistence, append-only lifecycle and idempotency

**Files:**
- Create: additive migration in the confirmed existing CMS migration directory.
- Create: `src/lib/server/curriculum-release-bundle/repository.ts`
- Test: repository tests using the existing local D1 test harness.

**Interfaces:**
- Consumes: Task 4 eligible revision snapshots and Task 3 candidate manifest.
- Produces: `createReleaseCandidate(input: CreateReleaseCandidateInput): Promise<ReleaseCandidate>`, `appendReleaseCandidateEvent(input: AppendReleaseCandidateEventInput): Promise<void>`, `getReleaseCandidate(id: string): Promise<ReleaseCandidate | null>`, `listReleaseCandidates(limit: number): Promise<ReleaseCandidateSummary[]>`, `getLatestCandidateState(id: string): Promise<ReleaseCandidateState>`.
- `CreateReleaseCandidateInput` contains idempotency key, actor snapshot, base release ID/hash map, proposed release ID, exact eligible revision references/fingerprints, manifest JSON and bundle hash. `ReleaseCandidate` contains candidate ID, creation timestamp, immutable input references, manifest and current derived state. `AppendReleaseCandidateEventInput` contains candidate ID, one allowed event type, actor snapshot, timestamp and bounded metadata; never accepts arbitrary client metadata.
- Candidate creation and its initial `prepared` event must be atomic; events are immutable and ordered by database sequence, not timestamp alone.

- [ ] Write migration/repository tests for candidate creation, append-only events, state replay, idempotency-key uniqueness and atomic failure behavior.
- [ ] Run tests against the current local CMS migration baseline and confirm the new tests fail before implementation.
- [ ] Add only the candidate metadata and event/idempotency structures required by the approved design; do not copy full revision payloads into candidate event rows.
- [ ] Implement bounded candidate metadata reads and deterministic event replay; duplicate idempotency keys return the original candidate or a clear conflict, never a second ambiguous candidate.
- [ ] Test prepared, downloaded, stale, rejected and withdrawn states; permit `merged` only for a separately verified reconciliation input, not a user-entered claim or download.
- [ ] Run the established local CMS migration and database tests; commit. Do not apply any remote/production migration.

## Task 6: Safe deterministic ZIP generation

**Files:**
- Create: `src/lib/server/curriculum-release-bundle/zip.ts`
- Modify: `src/lib/server/curriculum-release-bundle/candidate.ts` only as needed for bundle file assembly.
- Test: ZIP format, checksum, determinism and resource-bound tests.

**Interfaces:**
- Consumes: immutable candidate manifest, validation report and allowlisted candidate files.
- Produces: `createDeterministicReleaseZip(input: ZipInput): Uint8Array`; fixed archive ordering, fixed metadata fields, UTF-8 names and no compression unless Task 1 demonstrates a safe supported alternative.

- [ ] Write tests for archive extraction compatibility, exact file list, SHA-256 checksum verification and byte-for-byte determinism.
- [ ] Write tests rejecting absolute paths, `..` traversal, duplicate paths, directory/file collisions, unsupported entry types, malformed names and unapproved file roots.
- [ ] Write tests for revision-count, per-file, total uncompressed, file-count and final ZIP byte limits; test boundary and one-byte-over cases.
- [ ] Implement a small dependency-free ZIP writer only if Task 1 confirms it is safe within Worker limits; otherwise stop for owner-approved design revision.
- [ ] Verify output with an independent ZIP parser in tests and confirm no partial artifact is returned on error; commit.

## Task 7: Release candidate server routes and Control Panel UI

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

## Task 8: End-to-end acceptance, documentation and CI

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

## Task 9: Release candidate reconciliation — explicitly out of scope

A candidate may not be marked `merged` based only on a pasted PR URL, user assertion, branch name or download event. The approved design requires verified reconciliation with the merged Git release, but no GitHub credentials or repository mutation may be added. The implementation must leave candidates unpublished unless a separately approved, trustworthy reconciliation mechanism is designed. Do not implement reconciliation as an undocumented shortcut in this plan.

## Final safety gate

- No production D1 binding/provisioning, remote migration, secret update or deployment.
- No GitHub token, App installation credential, OAuth scope change or repository write call in the Worker.
- No candidate state can cause learner-facing content to change.
- No generated/downloaded ZIP is described as published.
- Any unresolved validator parity, qualified review evidence, mapping ambiguity or Worker resource constraint blocks release and must be raised for owner decision.
