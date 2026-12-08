# GuitarLab Curriculum Control Panel Architecture

**Status:** Architecture accepted; protected shell, immutable draft/revision editor, qualified review workflow, validated release candidates, guarded GitHub draft-PR proposals and exact-merge reconciliation are implemented; production activation remains separately gated  
**Scope:** In-application curriculum administration and editorial lifecycle  
**Runtime:** Existing GuitarLab SvelteKit application and existing Cloudflare Worker

## 1. Decision and non-negotiable boundary

The Curriculum Control Panel is a first-party administrative module **inside the existing GuitarLab application**. It is not a second application, microfrontend deployment, separate Worker, separate API server, or separately deployed product.

It shares the existing SvelteKit application and Svelte 5/TypeScript stack; Cloudflare Worker runtime and deployment pipeline; Better Auth identity/session system and existing auth database, for identity only; application build, CI gates, security headers, and observability conventions.

It has a distinct administrative experience: dedicated navigation, layout, route group, components, server-side use cases, and authorization policy. A visually separate workspace does not create an infrastructure boundary.

No new Worker, hostname, deployment environment, public registration flow, or production database binding is authorized by this decision.

## 2. Existing repository facts and constraints

1. The version-controlled JSON under content/curriculum/ contains outlines, lesson records, schemas, taxonomy and release metadata. These files are the current canonical curriculum source.
2. The app is SvelteKit on Cloudflare Workers; routes are organized under src/routes/, with server modules under src/lib/server/.
3. Better Auth uses AUTH_DB for identity, linked accounts, sessions and related auth records. Do not put CMS content, role assignments, revision history, instructor reviews or admin audit events in AUTH_DB.
4. The learner-domain D1 foundation is local/CI only and is not an enabled production cloud-sync store. Do not repurpose it as a CMS database.
5. Instructor review events have a separate INSTRUCTOR_REVIEW_DB architecture and append-only event contract. Keep instructor review records and qualified review decisions distinct from CMS administrative audit records.
6. The current curriculum schema and lesson identifiers are consumed by the learner application. CMS changes must preserve those contracts or introduce an explicit, tested schema/release migration.

## 3. Source-of-truth and publishing model

Use a controlled Git-backed editorial workflow rather than creating a competing live curriculum source.

- Published curriculum remains canonical in Git under content/curriculum/, including release.json, lesson/schema files and taxonomy.
- Drafts and working revisions are managed by Control Panel server-side CMS services in the dedicated `CURRICULUM_CMS_DB`. The binding and migrations are local/CI only; production provisioning remains separately gated.
- Every saved revision is immutable and has a stable revision ID, parent revision ID, author identity snapshot, server timestamp, change summary, schema version, content fingerprint and complete content snapshot.
- A content edit always creates a new revision. Never overwrite a revision or mutate a published release in place.
- Diffs compare two exact revision IDs. Restore creates a new child revision from the selected historical snapshot; it does not rewind or delete history.
- Reviews pin to an exact revision ID and fingerprint. Any content change produces a different revision and invalidates approval for the changed revision.
- Publishing validates the complete candidate release, its references, stable IDs, schema compatibility and curriculum-specific quality gates. It then produces a reviewable Git change to the canonical curriculum files and release metadata.
- A published release is immutable and records the exact revision IDs/fingerprints included. Rollback is a new release referencing a prior approved content state, not destructive history rewriting.
- The learner app continues to read the canonical released curriculum contract. The CMS must not silently serve draft content to learners.

The CMS-controlled Git boundary is creation of one draft pull request, not merge or deployment. The GitHub App adapter writes all candidate blobs into one Git tree, creates one commit against the verified current base, and creates a draft PR; it never updates `main` or merges. A guarded D1 publication state machine serializes retries, verifies any pre-existing candidate branch and records the attempt in the append-only audit log. The candidate pins a SHA-256 fingerprint of the complete canonical base file set, and publication fails closed if `main` has changed. GitHub CI and human review remain required before merge. The repository's guarded production deployment workflow remains a separate explicit action; production CMS provisioning and final publication metadata remain separately gated. Partial writes must never expose a mixed curriculum release.

After a human merges the proposal, an authorized Release Manager can run post-merge reconciliation. The server checks that the PR is merged into `main`, that its head branch and exact commit match the CMS proposal, that the merge commit is reachable from current `main`, and that all eight canonical curriculum JSON files at that merge commit exactly match the immutable candidate. Only then does it append an immutable verification record and paired CMS audit event. This reconciliation does not change Git, add `publishedAt`, provision production storage or deploy. The repository's guarded production deployment workflow remains a separate explicit action; production CMS provisioning and learner-facing deployment remain separately gated. Partial writes must never expose a mixed curriculum release.

## 4. Control Panel information architecture

| Workspace | Responsibility |
|---|---|
| Overview | Draft counts, pending reviews, validation state, latest releases and actionable alerts |
| Curriculum | Browse and edit routes, years, stages, specialisations, weeks, lessons, objectives, prerequisites, exercises, skills and references |
| Revisions | Immutable history, parent chain, content snapshots, author/change metadata, side-by-side diffs and restore-as-new-revision |
| Reviews | Assign qualified reviewers, collect findings, record decisions against exact revisions and show stale reviews |
| Publishing | Validate, preview, prepare a Git change/release, publish only approved candidates and inspect release history |
| Users and roles | Assign/revoke administrative roles with explicit actor/reason audit records |
| Quality and coverage | Schema validity, orphaned IDs, prerequisite integrity, skill coverage, duplicated content and review coverage |
| Audit log | Searchable, append-only record of privileged administrative actions |
| Settings | Versioned editorial policies, workflow configuration and safe operational settings |

The navigation and visual system should make it unmistakably an administrative workspace while retaining GuitarLab's existing brand, Tailwind tokens, accessibility standards and responsive behavior. Do not build a parallel design system.

### Git-backed release proposal boundary

- The release candidate stores schema-version 2 metadata, including the canonical base-file fingerprint, immutable source revision IDs and the complete validated JSON file set.
- GitHub App authentication uses a short-lived RS256 App JWT and a short-lived installation token. The App is installed only on `leenusdarnal/guitarlab` and receives Contents read/write plus Pull requests read/write permissions; no PAT or Better Auth account token is used.
- The server rechecks that every source revision remains the current approved draft head, that its latest review event is an approval by its latest assigned reviewer, and that the publishing Release Manager is neither author nor approver.
- The live `main` release ID and canonical base-file fingerprint must exactly match the candidate. Only the eight allowlisted curriculum JSON files can be written.
- The adapter creates a deterministic candidate branch and one draft PR. It does not merge, set `publishedAt`, change production configuration or deploy. Existing branches are reused only after commit markers and every candidate file are verified.
- A database lease prevents concurrent attempts; terminal publication state and the corresponding audit event are committed atomically. Failed attempts can be retried after the lease is released.
- Required optional Worker secrets are `GITHUB_APP_ID`, `GITHUB_APP_INSTALLATION_ID` and `GITHUB_APP_PRIVATE_KEY` (PKCS#8 PEM). Their setup is documented in [GitHub App Release Publishing Setup](./GITHUB_APP_RELEASE_PUBLISHING_SETUP.md). No secret is committed or provisioned by this implementation.

## 5. Curriculum content model and editing rules

The CMS must edit the existing curriculum model, not invent a second hierarchy. It must understand current stable IDs and relationships between learning routes, stages/specialisations, weekly outline records, authored lessons, skill IDs, prerequisites, objectives, lesson blocks, exercises, success criteria and references.

Editing safeguards:
- Preserve stable identifiers when changing titles or wording; creating a different learning outcome requires an explicit new ID and migration decision.
- Validate outline-to-lesson links and all references before saving and publishing.
- Display schema and curriculum validation errors at the relevant field and in a release-wide summary.
- Distinguish pedagogical content from presentation metadata and learner-specific progress.
- Keep learner progress, practice history, account identity and private recordings out of CMS content.
- Treat copyright/provenance metadata as first-class editorial fields where applicable; never upload or reproduce third-party protected material without rights.
- Make bulk edits previewable, bounded, attributable and reversible through new revisions.

## 6. Identity, roles and authorization

Authentication is supplied by the existing Better Auth session. The Control Panel adds application-level authorization; being signed in is not sufficient to enter it. The current six-role policy and operational instructions are maintained in [Control Panel Access and Roles](./CONTROL_PANEL_ACCESS_AND_ROLES.md).

| Role | Allowed responsibility | Enforced boundary |
|---|---|---|
| Super Admin | All Control Panel capabilities | Derived only from the verified-email `CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST`; never granted by a CMS role event |
| Curriculum Admin | Edit curriculum, assign reviewers, validate releases, manage permitted roles and inspect admin audit | May manage Editor, Instructor Reviewer and Read-only Auditor only; cannot grant Curriculum Admin, Release Manager or Super Admin; cannot publish |
| Editor | Create/edit draft revisions and restore history as a new revision | Cannot manage roles, decide reviews or publish |
| Instructor Reviewer | View assigned revisions and participate in pedagogical review | Requires reviewer role, instructor qualification via `INSTRUCTOR_EMAIL_ALLOWLIST`, and an active assignment to the exact immutable revision |
| Release Manager | Validate and publish approved candidates | Cannot author or approve the content being released; publication must satisfy review gates |
| Read-only Auditor | Read-only access to permitted editorial/revision and audit information | Cannot edit, restore, manage roles or publish |

The effective ordinary role set is replayed from append-only `curriculum_cms_role_events`, ordered by `created_at` and SQLite `rowid`. `AUTH_DB` remains identity/session storage only. Super Admin is a separate allowlist-derived authority; legacy or malicious persisted `super_admin` events are ignored.

Enforce authorization server-side on every page load, form action and API/use-case boundary. UI hiding is not authorization. Default deny when identity, role history, storage or configuration is absent, malformed or unavailable. Resolve the actor from the validated server session and re-check the verified identity against `AUTH_DB`; never accept actor ID, role, reviewer identity, approval state or timestamp from client input.

Role grants/revocations require a verified target, explicit reason, explicit confirmation and a request ID. The role event and paired audit event are appended in one D1 batch; retries are idempotent and history is never updated or deleted. Super Admin provisioning and recovery remain owner-operated through configuration management; there is no public self-registration or automatic promotion.

Qualified musical/pedagogical review remains a human responsibility. Administrative control over workflow does not imply that a lesson is musically approved. A release must meet the curriculum's required qualified-review policy, including specialist review requirements. The reviewer read path enforces the role, instructor qualification and active assignment independently.

## 7. Data and trust boundaries

Keep these domains separate:

- AUTH_DB: Better Auth identity/session records only.
- Instructor review storage: existing dedicated append-only review-event store; review history remains separate and pinned to exact lesson revisions/releases.
- CMS editorial storage: drafts, immutable content revisions, workflow assignments and release preparation in the dedicated `CURRICULUM_CMS_DB`; this is separate from learner data and `AUTH_DB`.
- Administrative audit storage: append-only privileged-action records, separate from instructor review history and minimal privacy-deletion receipts.
- Git curriculum: canonical released curriculum source.
- Learner IndexedDB: private learner progress and practice state, never administered or modified by the CMS.

Do not provision a new production database, add bindings, run production migrations or change deployment configuration without separate explicit owner authorization. A documentation decision is not infrastructure approval.

## 8. Security, privacy and operational requirements

- Require a verified authenticated session and explicit role for all Control Panel routes and actions.
- Protect state-changing requests with same-origin/CSRF controls consistent with existing app security.
- Validate and bound all payloads server-side with existing Zod conventions.
- Use optimistic concurrency/version checks to prevent silent overwrites by concurrent editors.
- Use private, non-cacheable responses for admin data; ensure the service worker never caches Control Panel pages, API responses or private content.
- Record actor, action, target, revision/release identifiers, timestamp, outcome and reason where relevant; exclude secrets, session tokens and unnecessary personal data.
- Protect audit integrity; ordinary users and CMS editors must not update/delete audit history.
- Rate-limit sensitive role, publishing and destructive operations.
- Provide accessible confirmation and preview for restore, role changes and publishing.
- Define backup, recovery, retention and deletion behavior before selecting persistent CMS storage.
- Never expose draft or unpublished curriculum through public learner routes or static assets.

## 9. Suggested in-repository module boundaries

Illustrative route organization, to be reconciled with current SvelteKit conventions during implementation:

~~~text
src/routes/
  control/
    +layout.server.ts       # session + Control Panel authorization
    +layout.svelte          # administrative shell/navigation
    +page.svelte            # overview
    curriculum/
    revisions/
    reviews/
    publishing/
    users/
    quality/
    audit/
    settings/

src/lib/
  components/control-panel/
  server/
    control-panel/          # route guards and admin use cases
    curriculum-cms/         # editorial domain and repository ports
    control-panel/           # identity, role replay, capability policy and route authorization
    admin-audit/            # privileged-action audit writer
~~~

This is an in-application route/module boundary. It must not create a second Worker, app entry point or deployment pipeline. Route names and file locations are provisional until implementation inspection.

## 10. Delivery sequence and acceptance gates

1. Architecture and repository reconciliation: confirm current auth/session helpers, route conventions, Worker bindings, content validation commands and curriculum release workflow. No code or infrastructure changes.
2. Control Panel shell and access gate: dedicated responsive layout, server-side default-deny authorization and tests for guest, learner, editor and administrator access.
3. Editorial draft/revision model: schema-validated editing, immutable full snapshots, parent chain, concurrency checks, diff and restore-as-new-revision.
4. Review workflow: exact-revision assignments, qualified review decisions, stale-review detection and clear separation from administrative audit events.
5. Validation and publishing: full curriculum validation, preview, approval gates and a controlled Git publication change with atomic release semantics.
6. Roles, audit and quality views: least-privilege role management, immutable audit records and useful coverage/quality reporting.
7. Hardening: access-control tests for every route/action, CSRF/cache tests, migration/backup recovery tests, accessibility, mobile layout, CI and production acceptance.

Do not start the next implementation stage until its prior acceptance gates pass. Production provisioning, migration, binding and deployment remain separately gated by explicit owner authorization.

## 11. Explicit non-goals

- A separate Cloudflare Worker, Worker deployment, app, microfrontend or API server.
- A second authentication system or separate admin identity database.
- Reusing AUTH_DB or learner-domain storage for CMS data without a reviewed decision.
- Editing published releases in place or exposing drafts to learners.
- Treating automated validation or admin override as qualified musical review.
- Enabling cloud learner sync or changing learner data ownership as part of CMS work.
- Production infrastructure changes without explicit authorization.

## 12. Open implementation decisions

Resolve these during read-only discovery before coding:
- Whether CMS drafts/revisions are persisted through Git branches/commits, an existing approved data store, or a hybrid staging adapter. Preserve Git as canonical published source regardless.
- Exact role assignment bootstrap and owner recovery procedure.
- Whether reviewer assignment uses existing reviewer allowlist semantics or a future role-backed assignment model; do not weaken current instructor-review access checks.
- Required retention, export and privacy-erasure rules for draft/revision and admin audit data.
- Whether the current publication workflow can accept a bot-authored PR or requires a human-maintained branch and review.

No implementation or production infrastructure change is implied by this specification.


## 13. CMS persistence foundation

The first isolated CMS migration creates a dedicated editorial schema:

- `curriculum_cms_drafts`: draft metadata and the current immutable revision pointer.
- `curriculum_cms_revisions`: complete canonical JSON snapshots, SHA-256 fingerprints, parent links, monotonically increasing per-draft revision numbers, schema version, author snapshot and change summary. Database triggers reject update/delete.
- `curriculum_cms_role_events`: append-only grant/revoke events for the six-role policy; Super Admin remains allowlist-derived; no mutable role row is treated as the source of truth.
- `curriculum_cms_workflow_events`: append-only submission, assignment and review-state events pinned to a specific revision.
- `curriculum_cms_audit_events`: append-only privileged-action audit records with bounded JSON metadata.

The server repository canonicalizes JSON object keys, preserves array order, rejects non-JSON-safe values, computes SHA-256 fingerprints, and uses optimistic parent-revision checks when appending a revision. A stale editor must reload rather than overwrite a newer head.

The local/CI Wrangler configuration has a zero-ID `CURRICULUM_CMS_DB` binding and a separate migration directory. The production Wrangler configuration remains unchanged and has no CMS binding. This code does not create a production D1 database, bind a production resource, apply a production migration, or deploy anything.

This implementation includes the lesson draft editor, immutable revision history, server-side six-role authorization and Users & Roles administration. Reviewer assignment administration and review decisions, release validation/publication, dedicated audit search, and quality/coverage views remain later phases. Published learner curriculum continues to come from Git under `content/curriculum/`.


## 14. Initial curriculum editor implementation

The protected `/control/curriculum` workspace now provides draft listing and creation. A draft stores a complete lesson JSON snapshot. The `/control/curriculum/[draftId]` editor supports revision creation, history inspection, and restore-as-new-revision. Saves require the expected current revision ID, so stale editors cannot silently overwrite a newer draft head.

The first editor intentionally uses a JSON source editor rather than a partial visual lesson form. Server validation evaluates the full canonical JSON Schema in `content/curriculum/lesson.schema.json`; the schema file is the single source of truth for required fields, nested object/array structure, enumerations, numeric bounds and uniqueness constraints. The CMS validator fails closed if the canonical schema introduces an unsupported keyword. Regression tests validate every currently authored lesson against that schema. The repository stores canonical JSON and SHA-256 fingerprints. This is structural validation, not musical-quality approval or a substitute for the full curriculum validation pipeline. Qualified instructor review and Git-backed publishing remain separate workflow stages.

The revision workspace can compare any two exact revisions in the latest 50 revisions shown for the same draft. The history list loads revision metadata only; full snapshots are fetched only for the two selected revisions. Object changes are reported by nested property path; arrays are treated as complete values so reordered or edited sequences are visible without misleading index-level noise. Comparison output is bounded to 200 changed paths and 500 characters per displayed value; the immutable snapshots remain the authoritative full records.

Every Control Panel page load and sensitive form action verifies the authenticated Better Auth session, re-checks the verified identity against `AUTH_DB`, and resolves either allowlist-derived Super Admin authority or ordinary CMS roles. Curriculum create/save/restore actions independently enforce edit capability. Reviewer detail access additionally requires instructor qualification and an active assignment to the exact revision. Responses are private and non-cacheable. CMS routes fail closed when the dedicated `CURRICULUM_CMS_DB` binding is absent. The binding exists only in local/CI Wrangler configuration; production remains unbound and untouched.


## 15. Six-role authorization implementation

The current implementation adds server-only role replay, a capability matrix, verified actor/target identity lookup, atomic idempotent role grants/revocations, and the Users & Roles page. It reuses the existing GuitarLab Worker, Better Auth identity database and dedicated CMS D1 binding; it creates no new Worker or authentication system. The operational role matrix, environment inputs, verification commands and production provisioning gate are documented in [Control Panel Access and Roles](./CONTROL_PANEL_ACCESS_AND_ROLES.md).

The current UI and enforcement cover curriculum draft visibility/editing, assigned reviewer visibility, and role administration. Capability identifiers for reviewer assignment decisions, release publication and admin audit define the authorization contract, but their full management screens/workflows remain follow-on work. Do not treat a capability constant as evidence that an unfinished workflow is operational.


## 16. Validated release-candidate preparation

The protected `/control/releases` workspace implements the first controlled release-preparation stage inside the existing application and Worker.

- Candidate preparation reads only drafts whose current immutable revision is in `approved` state and whose latest workflow event for that exact revision is `approved`.
- Every source revision's stored SHA-256 is recomputed and checked before use. Each lesson is validated against the canonical lesson schema and must replace exactly one existing stable lesson ID across the three canonical lesson datasets. Duplicate or unknown lesson IDs fail closed.
- Candidate assembly overlays the approved lesson snapshots onto copies of the canonical datasets, updates the proposed patch release metadata and matching release IDs in the skill catalogue, assessment profiles and practice taxonomy, and regenerates the Year 1 dashboard index.
- The complete curriculum validator and practice-taxonomy validator run against the assembled candidate. Blocking failures prevent candidate creation. Non-blocking curriculum quality advisories are retained in the paired audit metadata.
- The resulting bundle contains the complete changed canonical JSON files, the exact source revision IDs, base/candidate release identifiers and summary. Its canonical SHA-256 is stored with the bundle.
- The candidate row and `release.candidate_prepared` audit event are inserted in one D1 batch. Candidate records have database-enforced no-update/no-delete triggers. Complete candidate bundles are gzip-compressed before D1 storage to remain within row-size limits and are decompressed with SHA-256 verification on download.
- Authorized release validators can download the exact immutable JSON bundle. Responses are private and non-cacheable.

**Explicit boundary:** preparation is not publication. It does not modify `content/curriculum/`, create a Git branch or pull request, change the learner runtime, apply a remote migration or deploy production. The candidate manifest omits `publishedAt`; the final publication timestamp and canonical Git change belong to the later Git-backed publication stage. The current Worker has no approved GitHub App credential or publication adapter, so no token, secret or external write path is introduced here.

The migration is `0003_curriculum_cms_release_candidates.sql` and applies only to the existing local/CI `CURRICULUM_CMS_DB`. Production remains unbound and untouched.
