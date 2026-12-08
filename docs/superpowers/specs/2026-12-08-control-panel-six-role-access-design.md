# Control Panel six-role authorization design

**Date:** 2026-12-08  
**Status:** Approved by owner — implementation in review  
**Scope:** Server-enforced Control Panel roles, role administration, and privileged-action auditing  
**Application boundary:** Existing GuitarLab SvelteKit application and existing Cloudflare Worker

**Implementation reconciliation:** Repository inspection confirmed that `src/routes/control/+layout.server.ts` already enforced the verified-email Super Admin allowlist, and the curriculum route had a duplicated bootstrap-only context check. The implementation reuses the existing workspace gate and extends it with role/capability resolution; it does not add a second layout gate.

## 1. Intent

Give GuitarLab a maintainable, least-privilege administrative access model for its existing Control Panel. Signed-in status alone must never grant administrative access. Authorized operators should be able to perform only the work their role permits, and every privileged role change must be attributable and reviewable.

The implementation builds on the existing CMS persistence foundation and does not introduce another Worker, application, authentication system, or database.

## 2. Repository facts that constrain the design

- Better Auth identity and sessions live in `AUTH_DB`. The existing architecture explicitly reserves that database for authentication records.
- The CMS has a separate `CURRICULUM_CMS_DB` binding in local/CI configuration and a dedicated `drizzle/curriculum-cms-migrations` directory. The production Wrangler configuration currently has no CMS database binding.
- The existing CMS foundation migration already defines append-only `curriculum_cms_role_events` and `curriculum_cms_audit_events` tables. Role event values currently include `super_admin`, `curriculum_admin`, `editor`, `instructor_reviewer`, `release_manager`, and `read_only_auditor`.
- The existing bootstrap access helper checks verified email against `CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST`, but the Control Panel's root server load currently returns workspace metadata without an access check. The current helper is not a complete role authorization system.
- CMS role events are an append-only event log, not a materialized assignment table. Effective roles must be derived deterministically from that history or through a rebuildable projection; the event history remains authoritative.
- Production infrastructure is intentionally gated. This design does not authorize creating a production D1 database, adding a production binding, running production migrations, changing secrets, or deploying.

## 3. Goals

1. Enforce authentication and role authorization on every protected page load, form action, endpoint, and server-side use-case boundary.
2. Preserve a clear, owner-controlled Super Admin bootstrap through the verified-email environment allowlist.
3. Support the six role identifiers already established in the CMS migration and architecture.
4. Make role grants and revocations attributable, reasoned, append-only, and resistant to replay or privilege escalation.
5. Fail closed when identity, database, role history, configuration, or audit persistence is unavailable or malformed.
6. Keep the UI accessible and understandable while treating server-side policy as the actual security boundary.
7. Reuse existing GuitarLab infrastructure and conventions; no new Worker or database.

## 4. Non-goals

- Replacing Better Auth or changing OAuth providers/session semantics.
- Storing CMS permissions in `AUTH_DB`.
- Changing instructor review qualification or treating an administrative role as proof of musical/pedagogical competence.
- Building a general-purpose organization/tenant IAM product.
- Granting public registration or self-service privilege escalation.
- Provisioning or migrating production infrastructure as part of this implementation.
- Reworking unrelated CMS editing, curriculum content, or Git publishing features.

## 5. Approaches considered

### A. Environment-variable role lists

Store every role's members in Worker environment variables. This is easy to bootstrap but difficult to operate, audit, and update safely as the editorial team grows. It duplicates the role policy outside the existing CMS event log.

### B. Database-backed roles in AUTH_DB

This would colocate roles with identity records, but it directly conflicts with the repository architecture, which reserves `AUTH_DB` for Better Auth identity/session data and explicitly separates CMS storage.

### C. Database-backed role events in CURRICULUM_CMS_DB — selected

Use the existing CMS database and append-only role/audit tables. The environment allowlist remains the root Super Admin authority. This reuses the existing persistence model, keeps auth and CMS domains separated, supports auditability, and avoids new infrastructure.

## 6. Role model and permission boundaries

The six persisted role identifiers are retained for compatibility with the existing CMS migration:

| Role | Intended permissions | Explicit restrictions |
|---|---|---|
| **Super Admin** | Full Control Panel access; manage all non-bootstrap role assignments; manage privileged settings and recovery | Derived only from the verified-email environment allowlist; cannot be granted or revoked through ordinary role events or UI |
| **Curriculum Admin** | Manage curriculum drafts, editorial workflow, reviewer assignments, and CMS operational settings | Cannot grant/revoke Super Admin or Curriculum Admin; cannot bypass release approval requirements |
| **Editor** | Create drafts, edit lesson content, create revisions, compare and restore as a new revision | Cannot approve own work, manage roles, or publish releases |
| **Instructor Reviewer** | Access assigned review tasks; submit findings and review decisions for exact revision IDs | Cannot edit the reviewed revision, self-assign, or publish; assignment does not imply qualification beyond existing review policy |
| **Release Manager** | Run release validation, inspect candidate releases, and publish candidates that satisfy approval gates | Cannot author or approve the content being released; cannot bypass required qualified reviews |
| **Read-only Auditor** | Read permitted drafts, revisions, review history, releases, and administrative audit history | No mutation, role assignment, review decision, or publishing capability |

### Permission matrix

| Capability | Super Admin | Curriculum Admin | Editor | Instructor Reviewer | Release Manager | Read-only Auditor |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| View Control Panel overview | ✓ | ✓ | ✓ | ✓* | ✓ | ✓ |
| View curriculum drafts/revisions | ✓ | ✓ | ✓ | ✓* | ✓ | ✓ |
| Create/edit draft revisions | ✓ | ✓ | ✓ | — | — | — |
| Restore as new revision | ✓ | ✓ | ✓ | — | — | — |
| Assign reviewers | ✓ | ✓ | — | — | — | — |
| Submit assigned review | ✓** | ✓** | — | ✓* | — | — |
| Approve editorial review | ✓** | ✓** | — | ✓* | — | — |
| Run release validation | ✓ | ✓ | — | — | ✓ | — |
| Publish approved release | ✓ | — | — | — | ✓ | — |
| Manage ordinary roles | ✓ | Limited*** | — | — | — | — |
| View admin audit log | ✓ | ✓ | — | — | — | ✓ |
| Change privileged settings | ✓ | Limited*** | — | — | — | — |

`*` Instructor Reviewers see only work assigned to them, not the full editorial workspace.  
`**` An administrator's role does not substitute for qualified reviewer eligibility. Admin review decisions are allowed only if the existing reviewer qualification policy independently authorizes that identity; otherwise administrators may manage workflow but not submit a pedagogical decision.  
`***` Curriculum Admin may grant/revoke Editor, Instructor Reviewer, and Read-only Auditor only. Super Admin alone may grant/revoke Curriculum Admin and Release Manager. No ordinary role may create, modify, or remove Super Admin access.

The policy implementation should define capabilities as named constants and map roles to capabilities in one server-only module. Routes and use cases ask for capabilities, not ad hoc role-name comparisons. Reviewer assignment is an additional resource-level constraint: having the reviewer capability does not grant access to unassigned revisions.

## 7. Super Admin bootstrap and role resolution

1. Resolve the Better Auth session on the server and require an existing user with a verified email.
2. Normalize the verified email using a single documented normalization function and compare exact addresses against `CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST`.
3. If the identity is allowlisted, resolve Super Admin independently of CMS role rows/events. The allowlist is the only Super Admin grant mechanism.
4. For all other users, resolve effective ordinary roles from the append-only CMS role event history (or a rebuildable projection whose correctness is verified against that history).
5. Reject role values outside the six-value enum, malformed events, conflicting event ordering, unknown target identities, and incomplete history. Never fall back to a lower-trust client claim.
6. If the CMS database or event history is unavailable, deny ordinary CMS access. Do not silently grant a default role.
7. A removed allowlist entry immediately removes bootstrap Super Admin status on the next authorization check; historical role events cannot restore it.

The Super Admin environment allowlist must remain secret/configuration-managed and must never be exposed to the browser or logged.

## 8. Role assignment and audit rules

- Only verified existing Better Auth users may receive ordinary roles. The server looks up target identity from `AUTH_DB`; the client cannot submit an email snapshot, actor ID, or identity proof.
- The actor is derived from the validated session. Ignore/reject client-supplied actor identity, role, timestamps, or audit metadata.
- Every grant/revoke requires a bounded, non-empty reason and records target, actor, action, role, server timestamp, outcome/correlation identifier, and safe request metadata.
- Write the role event and corresponding administrative audit event in one D1 batch/transaction so partial success cannot leave an unaudited privilege change.
- Use idempotency/request identifiers to prevent duplicate submissions from retries.
- A role event cannot grant `super_admin`; the UI must not offer it. Any legacy/imported `super_admin` event is ignored by the resolver and surfaced as a security anomaly.
- Curriculum Admin cannot grant/revoke Curriculum Admin or Release Manager. Only Super Admin can manage those assignments.
- Prevent self-grant, self-escalation, and self-revocation of the last effective Super Admin through ordinary role APIs. Because Super Admin comes from environment configuration, role-event mutations cannot remove bootstrap access.
- Revoking a role appends a revoke event; it never deletes or edits prior events.
- Audit tables remain append-only, with database triggers rejecting update/delete. Role changes must not proceed if audit writing fails.
- Provide a safe owner recovery procedure through configuration management; do not add a public break-glass endpoint.

## 9. Server-side architecture

Proposed focused modules, reconciled with existing source conventions during planning:

- `src/lib/server/control-panel/identity.ts`: validated session and verified-user resolution.
- `src/lib/server/control-panel/roles.ts`: role enum, role resolution and effective-role calculation.
- `src/lib/server/control-panel/permissions.ts`: capability definitions and role-to-capability policy.
- `src/lib/server/control-panel/authorization.ts`: reusable page/action/use-case guards and reviewer resource scoping.
- `src/lib/server/control-panel/role-management.ts`: validated grant/revoke use cases and transactional audit writes.
- `src/lib/server/control-panel/role-repository.ts`: D1 reads/writes over the existing CMS event schema.
- `src/routes/control/+layout.server.ts`: common Control Panel entry gate, with route-specific guards for sensitive operations.
- `src/routes/control/users/`: role management screen and server actions, visible only to authorized role managers.

These are proposed boundaries, not permission to duplicate existing helpers. Reuse existing auth/session and CMS database access abstractions where they exist. Keep all authorization and D1 access in server-only modules.

Every sensitive server operation must call the authorization policy at its own boundary. Layout gating is defense-in-depth, not a substitute for endpoint/action authorization. Avoid leaking existence or email details for unauthorized targets.

## 10. User-management experience

The Users and Roles page should provide:
- Search/pagination over verified users only, with bounded query sizes.
- Clear effective-role display, including a distinct source label for environment-derived Super Admin.
- Role grant/revoke controls limited by the actor's management capability.
- Mandatory reason input and a confirmation step for every mutation.
- A preview of the exact permission change before confirmation.
- Recent role-event history and audit references.
- Clear states for unverified accounts, missing roles, unavailable CMS storage, and permission denial.
- Accessible keyboard operation, labels, focus handling, and responsive layout.

Do not expose OAuth tokens, session identifiers, secrets, or unnecessary account fields.

## 11. Security and failure handling

- Default deny on missing session, unverified email, missing role, unknown role, database errors, malformed event history, or audit failure.
- Protect state-changing requests using existing same-origin/CSRF conventions, secure cookies, and server-side input validation.
- Use bounded pagination and query limits; do not load unbounded audit or role-event history.
- Avoid role-resolution N+1 queries; use bounded, indexed queries and a single consistent read snapshot where practical.
- Do not cache authorization decisions across requests initially. If caching is later justified, define invalidation and revocation latency as explicit security requirements.
- Keep admin responses private/no-store and ensure service-worker rules exclude all Control Panel pages and APIs.
- Do not log allowlist contents, secrets, session tokens, OAuth data, or full request bodies.
- Treat unknown role/event values as deny-and-alert, not as a default role.
- Use constant-time comparison only where secret material is compared; email matching remains normalized exact identity matching.
- Ensure all timestamps are generated server-side in UTC and all event ordering is deterministic, including ties.

## 12. Data model and migration strategy

Use the existing `curriculum_cms_role_events` and `curriculum_cms_audit_events` schema as the append-only source of truth. Do not create a mutable role table as a second source of truth.

Before adding a migration:
1. Inspect the current schema and migration test script in full.
2. Verify existing role-event constraints and all currently used role values.
3. Add indexes or a rebuildable projection only if query plans/tests demonstrate the need.
4. If event schema changes are required, add a forward-only migration; do not rewrite the already-applied foundation migration.
5. Update local DB tests to cover ordering, append-only enforcement, duplicate/idempotent requests, and role-event/audit atomicity.

The existing migration includes `super_admin` in its CHECK constraint. The resolver and write API must nevertheless prohibit persisted Super Admin grants; a later schema-tightening migration may remove that enum member only after compatibility and migration history are verified.

## 13. Testing and acceptance

### Unit tests
- Verified/unverified identity and exact normalized allowlist matching.
- Each role's capability set and denied capabilities.
- Super Admin source precedence and inability to create Super Admin through role events.
- Unknown roles/events, malformed history, timestamp ties, revoke/regrant sequences.
- Reviewer assignment scoping and no access to unassigned reviews.
- Role-manager matrix, self-grant prevention, restricted admin grants, and self-revocation protections.

### Database/integration tests
- Role grant/revoke writes both event streams atomically.
- Audit failure prevents role mutation.
- Append-only triggers reject update/delete.
- Idempotency prevents duplicate role changes.
- Verified target lookup rejects nonexistent/unverified identities.
- Database outage or malformed event history denies access.

### Route/browser tests
- Guest, signed-in learner, unverified user, each role, and allowlisted Super Admin.
- Direct URL/API/form-action access cannot bypass UI restrictions.
- Editor cannot approve or publish; reviewer cannot edit or access unassigned work; Release Manager cannot edit/approve; Auditor cannot mutate.
- Role-management UI cannot offer Super Admin and cannot exceed actor's grant scope.
- Private admin responses are not cached; keyboard/accessibility checks pass.

### Acceptance gate
All relevant format, lint, type-check, unit, DB migration/test, build, and browser acceptance jobs pass. CI must be checked from fresh run evidence. Production deployment remains blocked until the owner separately authorizes the production CMS database binding and migration.

## 14. Open implementation calls

The implementation plan must confirm:
- The exact Better Auth query API and existing server session helper signatures.
- Whether the current CMS DB helper is available in every relevant route/action.
- How existing instructor-review eligibility is resolved, so the new role cannot weaken it.
- Whether the CMS audit table's current metadata/outcome fields are sufficient or need a forward migration.
- Whether role-event history needs a projection/index after measuring realistic query volume.

These are codebase-reconciliation tasks, not questions that change the approved product direction. Choose the smallest compatible implementation and document any necessary schema migration.

## 15. Explicit infrastructure boundary

Local and CI work may use the existing zero-ID local `CURRICULUM_CMS_DB` binding and its migration directory. Do not add a production CMS binding, create a production D1 database, run production migrations, modify Cloudflare secrets, or deploy as part of this work. The production Control Panel role feature remains unavailable until separately provisioned and explicitly authorized.
