# Control Panel Six-Role Authorization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement server-enforced six-role Control Panel authorization, safe role administration, and append-only auditing using the existing Better Auth and Curriculum CMS D1 databases.

**Architecture:** Keep Better Auth identity/session data in `AUTH_DB`; resolve ordinary CMS roles from the existing append-only `CURRICULUM_CMS_DB` role-event log; derive Super Admin only from the verified-email environment allowlist. Centralize capabilities and resource-scoped authorization in server-only modules, enforce them at every page/action/use-case boundary, and expose role management through the existing SvelteKit Worker.

**Tech Stack:** SvelteKit 3, Svelte 5, TypeScript, Better Auth 1.7, Cloudflare Workers/D1, Vitest, Wrangler D1 migrations, Playwright browser acceptance.

**Execution:** Native implementation in one coordinated feature branch. Production code is test-first; no production CMS infrastructure is changed.

**Spec:** `docs/superpowers/specs/2026-12-08-control-panel-six-role-access-design.md`

## Global Constraints

- `AUTH_DB` remains exclusively for Better Auth identity and session records; do not store CMS roles there.
- Use the existing `CURRICULUM_CMS_DB` binding and `drizzle/curriculum-cms-migrations`; do not create another Worker or database.
- Preserve the existing six identifiers: `super_admin`, `curriculum_admin`, `editor`, `instructor_reviewer`, `release_manager`, and `read_only_auditor`.
- Super Admin is derived only from `CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST`; persisted role events must never grant it.
- Role and audit history is append-only. Never update or delete historical role/audit events.
- Deny by default on missing identity, unverified email, unknown roles, malformed history, missing CMS storage, or audit-write failure.
- Authorization decisions must be server-side and checked at each sensitive action/use-case boundary; navigation visibility is not authorization.
- Do not provision or bind a production CMS database, run production migrations, change Cloudflare secrets, or deploy.
- Follow test-first development: add a failing test, observe the failure, implement the smallest change, and verify green before proceeding.

## Repository Reconciliation

The current `main` branch already has a verified-email allowlist gate in `src/routes/control/+layout.server.ts`. The curriculum page server module also repeats the bootstrap check in its local `context()` helper. Preserve this behavior as the initial Super Admin path, then replace duplicated route-level bootstrap-only policy with the shared role/capability authorization service. Do not add a second independent layout gate.

The current CMS migration already has append-only role/audit tables and the role CHECK constraint, but it has no request-id column. The auth migration exposes Better Auth's verified-user records in the `user` table with columns `id`, `name`, `email`, and `emailVerified`. The existing CMS repository already accepts a D1 binding directly; follow that pattern rather than introducing a new ORM abstraction.

## Review Focus

- **Same-millisecond role events:** replay must be deterministic; test timestamp ties and revoke/regrant ordering using a stable insertion-order tie-breaker.
- **Duplicate concurrent submissions:** a retry with the same request ID must not create a second grant/revoke or orphan audit event.
- **Cross-database identity mismatch:** never trust a submitted email or user ID; resolve target identity from `AUTH_DB` and require `emailVerified = 1`.
- **Reviewer privilege confusion:** a CMS reviewer role and assignment must not bypass the existing instructor qualification policy; test both qualification and assignment independently.
- **CMS storage/history failure:** missing binding, failed query, malformed event, or audit failure must deny access and must never fall back to bootstrap-only or client-provided roles.

---

### Task 1: Harden CMS role-event persistence for idempotent administration

**Files:**
- Create: `drizzle/curriculum-cms-migrations/0002_curriculum_cms_role_request_ids.sql`
- Modify: `drizzle/curriculum-cms-migrations/README.md`
- Modify: `scripts/test-curriculum-cms-db.mjs`
- Test: `src/lib/server/control-panel/role-repository.test.ts` (repository tests are added in Task 4)

**Interfaces:**
- Preserve existing role and audit table names and append-only triggers.
- Add a nullable `request_id` to role events with a unique partial index for non-null values. Add no new mutable role-assignment table.
- Use `metadata_json` on the paired audit row to record the same request/correlation ID; no audit schema rewrite is needed.

- [ ] **Step 1: Add migration assertions first** — extend the local CMS DB test to require the new column/index, verify duplicate non-null request IDs are rejected, verify null legacy IDs remain valid, and re-check update/delete triggers.
- [ ] **Step 2: Run the current CMS migration test** — `npm run db:curriculum-cms:setup:local`. Confirm the new assertions fail against the current schema before writing the migration.
- [ ] **Step 3: Add the forward-only migration** — `ALTER TABLE curriculum_cms_role_events ADD COLUMN request_id TEXT;` then create a unique partial index on `request_id WHERE request_id IS NOT NULL`. Do not rewrite migration 0001.
- [ ] **Step 4: Run local migration tests** — `npm run db:curriculum-cms:setup:local`; expect the schema, uniqueness, and append-only checks to pass.
- [ ] **Step 5: Commit** — `git add drizzle/curriculum-cms-migrations scripts/test-curriculum-cms-db.mjs && git commit -m "feat(cms): add idempotent role event requests"`.

### Task 2: Define role domain, effective-role replay, and capability policy

**Files:**
- Create: `src/lib/server/control-panel/roles.ts`
- Create: `src/lib/server/control-panel/permissions.ts`
- Create: `src/lib/server/control-panel/roles.test.ts`
- Create: `src/lib/server/control-panel/permissions.test.ts`
- Reuse: `src/lib/server/control-panel-access.ts`

**Interfaces:**
- Export `CONTROL_PANEL_ROLES`, `ControlPanelRole`, `RoleEvent`, `resolveEffectiveRoles(events: RoleEvent[], targetUserId: string): Set<ControlPanelRole>`, and `resolveBootstrapSuperAdmin(identity, allowlist): boolean`.
- `RoleEvent` contains `targetUserId`, `role`, `action`, `createdAt`, and a stable `sequence` supplied by the repository from SQLite `rowid`.
- Export `CONTROL_PANEL_CAPABILITIES`, `ControlPanelCapability`, and `ROLE_CAPABILITIES`; capability checks accept capabilities, not ad-hoc role-name comparisons.
- Exclude `super_admin` from persisted effective-role grants. Bootstrap Super Admin is represented separately in the resolved access context.
- Export `RoleManagementAuthority { isSuperAdmin: boolean; roles: Set<ControlPanelRole>; capabilities: Set<ControlPanelCapability> }` here so the role-management use case does not depend on the later route authorization module.

- [ ] **Step 1: Write role replay tests** — cover grant, revoke, revoke-then-regrant, duplicate events, legacy `super_admin` event ignored, unknown role/action denied, and same-timestamp events ordered by sequence.
- [ ] **Step 2: Run role tests** — `npx vitest run src/lib/server/control-panel/roles.test.ts`; expect failures because the module does not exist.
- [ ] **Step 3: Implement deterministic replay** — sort by `createdAt` ascending then `sequence` ascending; last valid grant/revoke per target-role pair determines effective state. Unknown/malformed events must produce a typed resolution failure, not a partial role set.
- [ ] **Step 4: Write capability matrix tests** — pin every role's view/edit/review/release/role-management/audit/settings permissions to the approved design, including Curriculum Admin's limited role grants and Release Manager's publish-only release authority.
- [ ] **Step 5: Implement named capability constants and role mapping** — include separate predicates for role-management scope and bootstrap Super Admin.
- [ ] **Step 6: Run focused tests** — `npx vitest run src/lib/server/control-panel/roles.test.ts src/lib/server/control-panel/permissions.test.ts src/lib/server/control-panel-access.test.ts`; expect all pass.
- [ ] **Step 7: Commit** — `git add src/lib/server/control-panel src/lib/server/control-panel-access.ts && git commit -m "feat(control): define six-role capability policy"`.

### Task 3: Add server identity and target-user lookup

**Files:**
- Create: `src/lib/server/control-panel/identity.ts`
- Create: `src/lib/server/control-panel/identity.test.ts`
- Reuse: `src/lib/server/auth.ts`
- Reuse: `src/app.d.ts`

**Interfaces:**
- Export `ControlPanelActor { userId: string; name: string; email: string; emailVerified: true }`.
- Export `requireControlPanelActor(locals: App.Locals): ControlPanelActor`; it accepts only the authenticated server locals populated by `src/hooks.server.ts`.
- Export `findVerifiedAuthUser(database: D1Database, userId: string)` and `searchVerifiedAuthUsers(database: D1Database, query: string, cursor: string | null, limit: number)`.
- Return only user ID, name, email, and verified status; never select or return session/account/token fields.

- [ ] **Step 1: Write identity tests** — missing user/session, unverified actor, malformed email, valid actor, verified target lookup, nonexistent target, unverified target, bounded search and pagination.
- [ ] **Step 2: Run focused tests** — `npx vitest run src/lib/server/control-panel/identity.test.ts`; expect missing exports/failing cases.
- [ ] **Step 3: Implement actor extraction and AUTH_DB queries** — use the existing `AUTH_DB` schema exactly (`"user"`, `"id"`, `"name"`, `"email"`, `"emailVerified"`); require verified users and bounded inputs.
- [ ] **Step 4: Verify tests** — `npx vitest run src/lib/server/control-panel/identity.test.ts`; expect pass.
- [ ] **Step 5: Commit** — `git add src/lib/server/control-panel/identity.ts src/lib/server/control-panel/identity.test.ts && git commit -m "feat(control): resolve verified control panel identities"`.

### Task 4: Implement role-history repository and atomic grant/revoke use cases

**Files:**
- Create: `src/lib/server/control-panel/role-repository.ts`
- Create: `src/lib/server/control-panel/role-management.ts`
- Create: `src/lib/server/control-panel/role-repository.test.ts`
- Create: `src/lib/server/control-panel/role-management.test.ts`
- Reuse: `src/lib/server/curriculum-cms/domain.ts`
- Reuse: `src/lib/server/curriculum-cms/repository.ts`

**Interfaces:**
- `listRoleEvents(database: D1Database, targetUserIds?: string[]): Promise<RoleEvent[]>` selects role events ordered by `created_at ASC, rowid ASC`, aliases `rowid AS sequence`, and validates every returned row.
- `listRoleEventHistory(database: D1Database, targetUserId: string, limit: number): Promise<RoleEvent[]>` enforces a maximum of 100 rows and returns newest first.
- `changeUserRole(input: { cmsDatabase: D1Database; authDatabase: D1Database; actor: ControlPanelActor; targetUserId: string; role: Exclude<ControlPanelRole, 'super_admin'>; action: 'grant' | 'revoke'; reason: string; requestId: string; actorAccess: RoleManagementAuthority }): Promise<RoleChangeReceipt>`.
- `RoleChangeReceipt` reports the request ID, role, action, target user ID, and whether the operation was newly applied or an idempotent replay.

- [ ] **Step 1: Write repository tests** — event replay order includes rowid ties; malformed rows fail closed; query limits are bounded; history is scoped to one target.
- [ ] **Step 2: Run repository tests** — `npx vitest run src/lib/server/control-panel/role-repository.test.ts`; expect failure.
- [ ] **Step 3: Implement read repository** — use prepared statements and validated role/action parsing; never treat a persisted `super_admin` row as authority.
- [ ] **Step 4: Write mutation tests** — only verified targets; required reason 1–2000 chars; no self-grant/self-escalation/self-revoke; only Super Admin can change Curriculum Admin/Release Manager; Curriculum Admin can change only Editor/Instructor Reviewer/Read-only Auditor; Super Admin cannot be granted by API; audit failure rolls back role event; duplicate request ID is idempotent; concurrent duplicate request does not double-apply.
- [ ] **Step 5: Run mutation tests** — `npx vitest run src/lib/server/control-panel/role-management.test.ts`; expect failure before implementation.
- [ ] **Step 6: Implement atomic mutation** — validate current actor authority and target through server-side repositories; insert role event with request ID and matching audit event in one D1 `batch()`; use unique request ID and SQL conditions so retries cannot create a second role event. If any statement fails, reject the operation. Never accept actor IDs, emails, timestamps, or metadata from the client.
- [ ] **Step 7: Verify focused tests** — `npx vitest run src/lib/server/control-panel/role-repository.test.ts src/lib/server/control-panel/role-management.test.ts`; expect pass, including a real local-D1 test for atomicity and unique request IDs.
- [ ] **Step 8: Commit** — `git add src/lib/server/control-panel drizzle/curriculum-cms-migrations && git commit -m "feat(control): add audited role management"`.

### Task 5: Centralize resolved access and resource-level authorization

**Files:**
- Create: `src/lib/server/control-panel/authorization.ts`
- Create: `src/lib/server/control-panel/authorization.test.ts`
- Modify: `src/routes/control/+layout.server.ts`
- Reuse: `src/lib/server/control-panel/permissions.ts`
- Reuse: `src/lib/server/control-panel/role-repository.ts`
- Reuse: `src/lib/server/instructor-access.ts`

**Interfaces:**
- Export `ResolvedControlPanelAccess { actor: ControlPanelActor; isSuperAdmin: boolean; roles: Set<ControlPanelRole>; capabilities: Set<ControlPanelCapability> }`.
- Export `resolveControlPanelAccess({ locals, authDatabase, cmsDatabase, allowlist }): Promise<ResolvedControlPanelAccess>`.
- Export `requireCapability(access, capability): void` and `requireAssignedReviewer(access, revisionId, userId, assignmentLookup): Promise<void>`.
- Super Admin is derived from the allowlist and bypasses ordinary role-event resolution only for its own authority; ordinary users require successful CMS role-history resolution.
- Reviewer authorization requires the CMS reviewer role, an active assignment to the exact revision, and the existing independent instructor qualification policy. A role or assignment alone is insufficient.

- [ ] **Step 1: Write access-resolution tests** — allowlisted verified identity, case/whitespace-normalized exact match, unverified allowlisted identity denied, ordinary role resolution, CMS DB absent/error denied, malformed event history denied, legacy Super Admin event ignored.
- [ ] **Step 2: Write resource-guard tests** — assigned vs unassigned reviewer, wrong revision, missing assignment, reviewer allowlist qualification missing, and capability denial.
- [ ] **Step 3: Run tests** — `npx vitest run src/lib/server/control-panel/authorization.test.ts`; expect failures.
- [ ] **Step 4: Implement shared access resolver and guards** — use only server locals and D1 bindings; do not cache access between requests.
- [ ] **Step 5: Integrate layout load** — retain `private, no-store`, unauthenticated redirect, and non-disclosing denial; populate the layout with resolved roles/capabilities for UI presentation. The layout is not a substitute for per-action guards.
- [ ] **Step 6: Verify tests and type-check** — `npx vitest run src/lib/server/control-panel/authorization.test.ts` and `npm run check`; expect pass.
- [ ] **Step 7: Commit** — `git add src/lib/server/control-panel src/routes/control/+layout.server.ts && git commit -m "feat(control): enforce shared capability authorization"`.

### Task 6: Apply capabilities to existing CMS operations

**Files:**
- Modify: `src/routes/control/curriculum/+page.server.ts`
- Modify: `src/routes/control/curriculum/[draftId]/+page.server.ts`
- Add/modify tests alongside the affected route modules using the repository's existing Vitest patterns.
- Reuse: `src/lib/server/control-panel/authorization.ts`

**Interfaces:**
- All server loads and form actions resolve access from `locals`, `AUTH_DB`, `CURRICULUM_CMS_DB`, and the environment allowlist.
- Draft list/view requires `curriculum.view`; create/edit/restore requires `curriculum.edit`. Instructor Reviewers must see only drafts/revisions whose latest assignment event assigns that exact revision to their user ID; Auditors receive read-only access to the permitted editorial/audit history.
- Actor metadata for CMS writes always comes from `ResolvedControlPanelAccess.actor`.

- [ ] **Step 1: Add route/action tests** — Editor can create/edit/restore; Reviewer sees only revisions assigned to their user ID and cannot edit; Auditor can view permitted history but cannot mutate; Release Manager cannot edit; ordinary signed-in users and unknown roles cannot access; direct form actions cannot bypass layout restrictions.
- [ ] **Step 2: Run focused tests** — run the new route tests and existing CMS domain/repository tests; confirm the new policy assertions fail before route changes.
- [ ] **Step 3: Replace duplicated bootstrap-only context** — use shared access resolver and capability guards in every load/action; scope reviewer lists and revision detail to the latest matching `review_assigned` event for that revision; keep safe error responses and existing lesson validation/concurrency behavior.
- [ ] **Step 4: Verify** — focused tests, `npm run check`, and `npm run lint`; expect pass.
- [ ] **Step 5: Commit** — `git add src/routes/control/curriculum && git commit -m "feat(control): apply role capabilities to curriculum routes"`.

### Task 7: Build the Users & Roles administration experience

**Files:**
- Create: `src/routes/control/users/+page.server.ts`
- Create: `src/routes/control/users/+page.svelte`
- Modify: `src/routes/control/+layout.svelte`
- Reuse: `src/lib/server/control-panel/identity.ts`
- Reuse: `src/lib/server/control-panel/role-management.ts`

**Interfaces:**
- Page load returns a bounded verified-user page, effective roles, source labels, and recent role history; it never returns auth secrets or sessions.
- Server actions accept only target user ID, ordinary role, action, reason, and request ID. Actor identity and timestamps are server-derived.
- Role controls are shown only to users with the role-management capability and filtered to the exact roles their management scope permits.

- [ ] **Step 1: Add server action tests** — search/pagination bounds, verified users only, role manager scope, missing/oversized reason rejected, duplicate request replay, self-grant/revoke denied, no Super Admin option, and action-level denial despite hidden UI.
- [ ] **Step 2: Implement page load/actions** — use AUTH_DB for verified target identity and CURRICULUM_CMS_DB for effective roles/history; enforce `no-store`.
- [ ] **Step 3: Build accessible Svelte UI** — verified-user search, pagination, effective-role/source display, reason-required grant/revoke form, exact change preview, confirmation, and recent history; support keyboard/focus states and responsive layout.
- [ ] **Step 4: Add navigation conditionally** — replace the planned placeholder with a link only when the resolved actor has role-management capability; server guards remain authoritative.
- [ ] **Step 5: Verify** — focused tests, `npm run check`, `npm run lint`, and formatting checks; expect pass.
- [ ] **Step 6: Commit** — `git add src/routes/control src/lib/server/control-panel && git commit -m "feat(control): add users and roles administration"`.

### Task 8: End-to-end security acceptance and documentation

**Files:**
- Modify: `scripts/browser-acceptance.mjs` or add a focused `scripts/control-panel-roles-browser-acceptance.mjs` following its conventions.
- Modify: `scripts/test-curriculum-cms-db.mjs` if integration gaps remain.
- Modify: `docs/` with the operator guide, role matrix, local setup, and production provisioning gate.

**Interfaces:**
- Browser fixtures must create isolated local auth/CMS data and must never require production secrets or production D1.
- Production remains unavailable until a separate owner-authorized infrastructure change adds the production CMS binding and applies its migration.

- [ ] **Step 1: Add browser acceptance cases** — guest, learner, unverified user, each ordinary role, allowlisted Super Admin; direct URL and form-action bypass; reviewer assignment/qualification; role-management grant limits; Auditor read-only; no-store response headers.
- [ ] **Step 2: Run browser tests** — `npm run test:browser` plus the focused Control Panel role acceptance script; fix failures at their root cause.
- [ ] **Step 3: Run full local verification** — `npm run format:check && npm run lint && npm run check && npm run test:run && npm run db:curriculum-cms:setup:local && npm run build && npm run test:browser`.
- [ ] **Step 4: Review security boundaries** — inspect every `src/routes/control/**/+page.server.ts` load/action and every CMS mutation use case; verify no path trusts navigation state, client role claims, or allowlist-only checks as ordinary-role authorization.
- [ ] **Step 5: Update documentation** — document role semantics, verified-user administration, recovery through configuration management, local migration/testing, and explicit production gate.
- [ ] **Step 6: Commit** — `git add scripts docs src && git commit -m "test(control): verify six-role authorization end to end"`.

## Final Acceptance Gate

- All focused role, identity, repository, authorization, route, and browser tests pass.
- CMS migration tests prove request-ID uniqueness and append-only role/audit history.
- Format, lint, type-check, unit tests, local CMS DB tests, build, and browser acceptance pass with fresh evidence.
- No production D1 resource, binding, migration, secret, or deployment is changed.
- A PR is opened for review; it is not merged unless the owner explicitly authorizes merging.
