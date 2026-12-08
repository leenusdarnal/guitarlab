# Control Panel Access and Roles

**Status:** Implemented in the six-role authorization change; production CMS access remains gated on a separately authorized production D1 binding and migration.

This document is the operator-facing source for Control Panel access behavior. The broader architecture and editorial lifecycle are documented in [Curriculum Control Panel Architecture](./CURRICULUM_CONTROL_PANEL_ARCHITECTURE.md).

## Identity and storage boundaries

- **Better Auth / `AUTH_DB`:** authoritative identity, verified email and session. It does not store CMS roles.
- **Curriculum CMS / `CURRICULUM_CMS_DB`:** append-only role events and privileged audit events, plus editorial drafts, immutable revisions and workflow events.
- **Super Admin:** derived only from the verified-email `CONTROL_PANEL_ADMIN_EMAIL_ALLOWLIST`. Emails are trimmed, lowercased and compared by exact match. A persisted `super_admin` role event never grants authority.
- **Instructor qualification:** the existing `isAuthorizedInstructor` policy is applied independently of the CMS reviewer role and assignment. The Worker environment input is `INSTRUCTOR_EMAIL_ALLOWLIST`. If it is absent or does not include the verified email, reviewer actions fail closed.

The local/CI Wrangler configuration has the `CURRICULUM_CMS_DB` binding. The production Wrangler configuration intentionally does not. No production database, binding, migration, secret or deployment was created or changed by this implementation.

## Role and capability matrix

| Role | Capabilities | Restrictions |
|---|---|---|
| Super Admin | All Control Panel capabilities | Derived from the verified-email allowlist only; never granted through the CMS role API |
| Curriculum Admin | View/edit curriculum, manage permitted roles, assign qualified reviewers, validate and prepare immutable release candidates, inspect audit capability | Can manage Editor, Instructor Reviewer and Read-only Auditor only; cannot publish a Git release or deploy |
| Editor | View, create, edit and restore curriculum drafts | Cannot manage roles, make review decisions or publish |
| Instructor Reviewer | View assigned revisions and record approve/reject/changes-requested decisions | Must also pass instructor qualification and have an active assignment to that exact revision; cannot edit, self-assign or publish |
| Release Manager | View curriculum and validate/prepare immutable release candidates; publication capability is reserved for the Git-backed follow-up | Cannot author or approve the content being released; no direct learner-facing publication is available yet |
| Read-only Auditor | Read-only curriculum/revision visibility; admin-audit capability is defined | Dedicated audit history/search UI remains follow-on work; cannot edit, restore, manage roles or publish |

Capabilities are evaluated on the server. Navigation visibility and disabled buttons are presentation only.

### Role grant/revoke rules

- Super Admin can grant/revoke ordinary roles, including Curriculum Admin and Release Manager.
- Curriculum Admin can grant/revoke only Editor, Instructor Reviewer and Read-only Auditor.
- No role-management action can grant or revoke Super Admin.
- Self-grant, self-escalation and self-revocation through the ordinary role API are denied.
- The target must be an existing Better Auth user with a verified email.
- Every change requires a reason and explicit confirmation.
- The actor is taken from the current server-validated session; actor ID, actor email and timestamps are never accepted from the form.

## Immutable role and audit history

The effective role set is a replay of `curriculum_cms_role_events`, ordered by `created_at ASC, rowid ASC`. The last grant/revoke for each target-role pair determines its effective state. Unknown roles/actions or malformed history fail closed.

Migration `0002_curriculum_cms_role_request_ids.sql` adds a nullable `request_id` and a unique partial index. Legacy rows remain valid with `NULL`; new requests use a non-null request ID.

A grant/revoke inserts the role event and matching `curriculum_cms_audit_events` row in one D1 batch. The unique request ID makes retries idempotent. Reusing a request ID for a different operation is rejected. Both event tables remain append-only; history is not edited in place.

The Users & Roles page displays only verified users, effective roles, role source and recent role history. It uses a bounded page and one batched role-history read for the displayed users.

## Reviewer assignment rules

A CMS reviewer role is necessary but not sufficient:

1. The actor must have the Instructor Reviewer role.
2. The actor's verified email must pass the existing instructor qualification allowlist.
3. The latest workflow event for the exact requested revision must still be `review_assigned` and name that actor's user ID.

A later reassignment or review-state event closes the previous assignment. Reviewers cannot substitute a draft ID or current-head revision for the exact assigned revision. The reviewer queue and detail route are scoped to these active revision assignments.

The CMS currently has the append-only workflow event contract and read-side assignment enforcement. A dedicated reviewer assignment UI and review-decision workflow are still follow-on work; do not assume that role assignment alone creates a review assignment.

## Current implementation boundaries

Implemented in the current change:

- Shared Control Panel access resolver and server-side capability model.
- Verified actor/target identity checks against Better Auth.
- Append-only role-event replay and role/audit mutation service.
- Users & Roles directory and role grant/revoke UI.
- Per-action edit checks for curriculum create, save and restore.
- Reviewer assignment/qualification enforcement for assigned revision visibility.
- Private, non-cacheable Control Panel responses.

Not yet implemented as complete workflows:

- Reviewer assignment administration UI and review-decision UI.
- Release validation/publication UI and Git-backed publication adapter.
- Dedicated audit-log search/export UI.
- Quality/coverage dashboard and settings UI.

The capability names for release, reviewer assignment and audit define the authorization boundary for those future routes; they do not imply those workflows are already available.

## Local and CI verification

Use only the local/CI CMS database:

```sh
npm run db:curriculum-cms:setup:local
npm run check
npm run test:run
npm run lint
npm run format:check
npm run build
npm run test:control-panel-roles
npm run test:browser
```

Focused Vitest coverage includes role replay, the capability matrix, verified identity lookup, deterministic role repository reads, atomic/idempotent role changes, access resolution, reviewer assignment scoping and the verified-user directory.

The `test:control-panel-roles` browser acceptance also checks guest access and direct unauthenticated form-action requests against a local Wrangler preview. Role-specific authorization behavior is covered by the focused Vitest tests; no production account or database is used.

## Production provisioning and recovery gate

Production CMS access is intentionally unavailable until the owner separately authorizes all of the following:

1. Provision the dedicated production D1 database for `CURRICULUM_CMS_DB`.
2. Add the binding to the existing GuitarLab Worker production configuration.
3. Apply the CMS migrations to that production database.
4. Configure the verified Super Admin allowlist and instructor qualification allowlist through the approved Cloudflare secret/configuration process.
5. Verify role bootstrap, access boundaries, audit writes and rollback/recovery procedures against production.
6. Explicitly authorize deployment.

Do not put roles in `AUTH_DB`, create another Worker, or expose a public bootstrap endpoint. If the Super Admin allowlist is incorrect, recovery is through controlled configuration management—not an unauthenticated or self-service role grant. A CMS storage/history failure denies ordinary role access; there is no fallback to client-provided roles.

No production operation is implied by this runbook.


## Validated release candidates

The `/control/releases` page is available to roles with `release.validate`. It prepares an immutable candidate from the current approved revisions, runs the full curriculum and practice-taxonomy validators, stores the complete canonical JSON review bundle and records an audit event atomically. The bundle can be downloaded by an authorized release validator.

Candidate preparation does not publish or update Git. No GitHub token, production CMS binding, production migration or deployment is configured by this workflow. The separate Git-backed PR and final publication stages remain unimplemented and gated.
