# Curriculum Release Bundle — Design

**Date:** 8 December 2026  
**Status:** Proposed — awaiting owner approval  
**Scope:** Controlled export of approved curriculum revisions from the in-app Control Panel into a reviewable Git change  
**Runtime boundary:** Existing GuitarLab SvelteKit application and existing Cloudflare Worker  
**Storage boundary:** Existing `CURRICULUM_CMS_DB` for CMS workflow state; `AUTH_DB` remains identity/session storage only

## 1. Intent

Give Release Managers a safe, reproducible way to turn approved CMS revisions into a complete, reviewable curriculum change without granting the Worker GitHub write credentials or allowing it to modify the canonical repository.

The Control Panel prepares a downloadable release bundle. A human applies the bundle on a Git branch, opens a normal GitHub pull request, and lets the repository's required CI and human review gates decide whether the change is merged. Git under `content/curriculum/` remains the only published curriculum source.

## 2. Current repository facts

- GuitarLab is a SvelteKit application deployed in the existing Cloudflare Worker. The Control Panel must remain an in-app module; no second Worker, service, app, hostname or deployment pipeline is in scope.
- CMS drafts contain lesson JSON snapshots with immutable revision IDs, parent IDs, SHA-256 fingerprints, schema versions, author snapshots and change summaries.
- CMS workflow events are append-only and include submission, reviewer assignment, requested changes, approval, rejection and withdrawal. Reviewer assignment is pinned to an exact revision.
- The six-role authorization policy separates Editors, qualified Instructor Reviewers, Release Managers, Curriculum Admins, Auditors and allowlist-derived Super Admins. Release Manager cannot author or approve the content being released.
- Canonical published content is currently a set of files under `content/curriculum/`: three year outline files, three authored lesson datasets, taxonomy/catalogue files, indexes and `release.json`.
- `scripts/validate-curriculum.mjs` and `scripts/validate-practice-taxonomy.mjs` are the repository's current curriculum integrity checks; the `curriculum:validate` package script runs both.
- CMS role/revision storage is designed for the existing `CURRICULUM_CMS_DB`. Production provisioning, binding, migration and deployment remain separately gated and are not authorized by this design.

## 3. Goals

1. Export only exact immutable revisions that have passed required review and are eligible for release.
2. Make the export deterministic: the same source revision set and same base curriculum produce identical file contents and manifest hashes.
3. Include all changed canonical curriculum files, a machine-readable manifest, integrity hashes, human-readable change summary and explicit application instructions.
4. Validate the complete candidate curriculum before export, and require the existing GitHub CI curriculum checks on the resulting PR as the final publication gate.
5. Preserve stable lesson/week/skill identifiers and existing learner-history compatibility rules.
6. Keep all authority checks server-side and make export actions auditable and idempotent.
7. Keep Git as the publication boundary; no Worker-side repository writes or automatic deployment.

## 4. Non-goals

- No GitHub App, PAT, OAuth scope expansion, repository write token or GitHub API mutation from the Worker.
- No direct commits, branch creation, PR creation, merge, tag, release or deployment by the Control Panel.
- No editing published curriculum in place and no learner-facing draft serving.
- No new Worker, database, auth system, queue, storage service or separate CMS product.
- No bypass of qualified guitar-instructor review, Release Manager separation-of-duties, required CI or repository branch protection.
- No production database provisioning, binding changes, remote migrations, secret changes or deployment as part of this design.

## 5. Approaches considered

### A. Worker-authored GitHub pull request

The Worker creates a branch, writes curriculum files and opens a PR through GitHub credentials. This is convenient but adds high-value repository write credentials to the production runtime, expands credential lifecycle and incident scope, and creates a second privileged publication path.

### B. Downloadable validated release bundle — selected

The Worker builds a deterministic ZIP bundle from approved CMS revisions and the canonical base curriculum. A Release Manager downloads it, applies it to a normal Git branch, and opens a PR using the repository's existing workflow. This avoids GitHub credentials in production and preserves the same CI, review and branch-protection controls as any other curriculum change.

### C. Manual copy/paste of JSON

The Control Panel displays changed lesson JSON and asks a Release Manager to copy it into repository files. This is easy to prototype but error-prone for large datasets, weak for reproducibility, and likely to omit metadata or related files. It does not provide a trustworthy release artifact.

**Decision:** Option B. It offers a strong audit trail and deterministic handoff without giving the application authority to write to GitHub.

## 6. User workflow

1. An Editor creates or updates immutable lesson revisions in the Control Panel.
2. The relevant revision is submitted for review. Qualified reviewers are assigned to the exact revision; approval is invalidated if a different revision is created.
3. Required qualified reviews are completed and approved. The workflow must verify the current latest event for each exact revision and any curriculum-specific specialist review requirements.
4. A Release Manager selects the approved revisions to include in a release candidate.
5. The server re-reads every selected revision and its workflow history from `CURRICULUM_CMS_DB`; it does not trust client-supplied role, approval state, revision content, author or timestamp.
6. The server resolves each stable lesson ID to its canonical curriculum dataset and constructs a complete candidate copy of the affected files plus release metadata.
7. The server runs the complete pre-export validation contract, including lesson schema checks, stable-ID and cross-reference checks, curriculum integrity checks and practice taxonomy checks. If a check cannot run in the Worker without weakening the canonical rule, the candidate is marked **CI validation required**, never described as fully validated; the design must not replace a required GitHub CI gate with a weaker check.
8. The server generates a deterministic ZIP bundle and a release-candidate record. It records the exact revision IDs, fingerprints, base release ID, generated file paths, validation results, actor, reason and bundle hash.
9. The Release Manager downloads the bundle, verifies its included checksums, applies it on a new Git branch and opens a PR. The bundle instructions require the standard CI workflow and qualified review to pass before merge.
10. After merge, the release candidate may be marked merged only through a separately designed, verified reconciliation step. Downloading or generating a bundle is not publication and must never mark a release as published.

## 7. Bundle contract

The ZIP archive has a deterministic layout (exact filenames and format versions are implementation details to settle in the plan):

```text
guitarlab-curriculum-release-<candidate-id>/
  README.md
  manifest.json
  checksums.sha256
  validation-report.json
  content/
    curriculum/
      <only the canonical files changed by this candidate>
```

### manifest.json

Must include:
- Bundle format version.
- Unique candidate ID and creation timestamp.
- Base canonical release ID and version.
- Proposed release ID/version and parent release ID.
- Candidate summary and change type.
- Exact CMS draft IDs, revision IDs, revision numbers and SHA-256 fingerprints.
- Stable lesson IDs and resolved canonical destination file paths.
- Complete list of included files and each file's SHA-256 hash.
- Schema versions and validator versions/identifiers.
- Required review event identifiers and qualified reviewer identity snapshots, minimized to what is needed for audit.
- Validation state and any checks explicitly deferred to GitHub CI.
- A clear statement that the bundle is not published until its PR is merged and production uses the merged Git release.

### README.md

Must explain:
- This is a generated candidate, not a published release.
- How to verify `checksums.sha256`.
- How to apply the included files on a fresh branch without overwriting unrelated work.
- Which standard validation commands and tests must pass.
- How to open the normal PR and include the candidate ID.
- Never to deploy manually or bypass branch protection.
- How to discard the branch if the PR is rejected or the bundle is stale.

### Determinism and safety

- Normalize JSON with stable key ordering and UTF-8 encoding; use stable line endings and formatting.
- Reject path traversal, absolute paths, duplicate paths, symlinks, unexpected files and oversized payloads.
- Bound the number of selected revisions, total uncompressed bytes, file count and ZIP output size.
- Recompute and verify each revision fingerprint from stored canonical content before use.
- Pin the candidate to the exact base release ID and base file hashes; if the canonical base has changed before application, mark the bundle stale and require regeneration.
- Do not include secrets, session data, learner records, private instructor notes or unrelated CMS/admin records.
- Do not include draft content that has not passed all required approvals.

## 8. Release candidate state and audit

The candidate lifecycle is append-only and should distinguish at least:

- `prepared`: deterministic bundle generated and downloadable.
- `downloaded`: download recorded, without implying publication.
- `stale`: base release or source approvals changed; candidate cannot be applied without regeneration.
- `rejected`: PR or candidate rejected; preserve audit evidence.
- `merged`: only after verified reconciliation with the canonical Git release.
- `withdrawn`: explicitly withdrawn before merge.

The exact event/table representation must be reconciled with the existing CMS append-only event model before implementation. Do not mutate immutable revision or workflow history. Candidate creation and its audit event must be atomic where supported. Repeated requests with the same idempotency key must return the original candidate or a clear conflict, never generate ambiguous duplicate candidates.

A bundle download must not change the draft's workflow status or create an approval. Revisions and approval events remain immutable.

## 9. Authorization and separation of duties

- Only the existing Release Manager capability or allowlist-derived Super Admin may prepare/export a release candidate.
- The selected revisions must have current approval events from qualified reviewers assigned to those exact revisions.
- A Release Manager must not be the author or an approving reviewer of any selected revision.
- Curriculum Admin may prepare and assign reviews but cannot publish or export unless separately granted the Release Manager role.
- Editors cannot export; reviewers cannot export; auditors remain read-only.
- Every action re-resolves the authenticated server actor and effective capabilities.
- Enforce private/no-store response headers and same-origin/CSRF protections for state-changing actions.
- All errors default deny; missing CMS storage or identity configuration must not silently fall back to a permissive mode.

## 10. Validation and publication boundary

The Control Panel must not claim a bundle is fully validated unless it has run the same substantive checks required by the repository. Prefer extracting reusable pure curriculum validators so both the Worker preflight and repository scripts execute the same rules. Do not duplicate or weaken rules.

The GitHub PR remains the final validation and publication gate:
- Run `npm run curriculum:validate`.
- Run formatting, lint, type checks, unit tests, build and the repository's required CI jobs.
- Review the exact generated diff, release manifest and learner-history compatibility impact.
- Require qualified human review and all branch protection checks.
- Merge through the normal repository process.

The application never marks the candidate published merely because a bundle was prepared, downloaded or a PR URL was entered. Any post-merge reconciliation is a separate scope and must verify the merged Git SHA and actual release manifest.

## 11. Failure handling

- Validation failure: no downloadable release bundle; return bounded actionable issues.
- Missing or stale approval: reject candidate preparation and identify the exact revision requiring review.
- Revision hash mismatch or malformed stored JSON: fail closed and record a sanitized audit failure.
- Base release mismatch: mark stale; require candidate regeneration against current canonical base.
- ZIP generation or size-limit failure: no partial artifact; no candidate success event.
- Interrupted download: allow safe re-download of the same immutable candidate.
- PR rejection: mark candidate rejected/withdrawn through an append-only event; source revisions remain unchanged.
- CI failure: candidate remains unpublished; fix revisions through new immutable snapshots and repeat review.
- Storage or audit write failure: do not report success.

## 12. Privacy, operations and observability

- Store only metadata needed to reproduce and audit the candidate; avoid copying entire revision payloads into additional event records.
- Bundle contents are sensitive unpublished editorial data. Downloads require authorization, private/no-store headers and non-guessable candidate IDs.
- Do not put private bundle content in logs, analytics, error messages or service-worker caches.
- Record candidate ID, actor ID, outcome, timestamps, base release, revision IDs and hashes; do not log session tokens or secrets.
- Define retention and access rules for generated artifacts. Prefer reproducible regeneration over indefinite duplicate storage, subject to an explicit audit/retention decision.
- Apply bounded payload and execution limits appropriate to Cloudflare Workers. If the current curriculum size makes in-memory ZIP generation unsafe, stop and present a design adjustment rather than silently adding a new storage service.

## 13. Acceptance criteria

1. A non-Release-Manager cannot prepare or download a candidate, including by direct POST/GET requests.
2. An unapproved, rejected, withdrawn, reassigned or stale revision cannot be included.
3. A revision whose fingerprint does not match stored canonical content is rejected.
4. A Release Manager who authored or approved any selected revision cannot export that candidate.
5. Candidate generation pins exact source revision IDs/hashes and exact base release ID/hashes.
6. Bundle file paths are allowlisted and safe; archive traversal and duplicate paths are rejected.
7. Bundle output is deterministic for identical inputs.
8. Included checksums verify, and all expected changed canonical files are present with no unrelated files.
9. Validation failures prevent a successful bundle download and clearly identify failed checks.
10. Downloading a bundle never changes published content, draft status, approval state or Git.
11. No GitHub write credentials or repository mutation calls are introduced.
12. Candidate actions are auditable, idempotent, private/no-store and fail closed.
13. Tests cover role boundaries, separation of duties, approval freshness, stale base, fingerprint mismatch, ZIP integrity/path safety, size limits, deterministic output, interrupted/repeated download and audit atomicity.
14. The normal GitHub PR workflow remains the only publication route, with required CI and qualified human review.

## 14. Open implementation details for the plan

The implementation plan must resolve these through read-only inspection and tests before committing to a code shape:

- How stable lesson IDs map to the three canonical authored lesson datasets, and how a release candidate updates dataset version metadata and `release.json` without changing unrelated records.
- Whether current CMS workflow records already contain enough qualified-review evidence or whether the existing instructor-review event store must be read through its established API; do not conflate instructor review with CMS admin audit.
- Which complete curriculum validation functions can be shared between Worker preflight and the Node repository scripts.
- Whether the complete candidate archive can be generated safely within Worker memory/CPU limits and existing response-size limits.
- How candidate metadata fits the current migration/event schema and the production database gate.
- How a merged PR can be reconciled with the candidate without adding GitHub credentials to the Worker.

These are implementation discovery questions, not permission to expand scope. If any answer requires a new service, production resource, credential or change to the publication authority model, stop and seek owner approval.

## 15. Approval boundary

This document authorizes design review only. It does not authorize application code changes, migrations, production `CURRICULUM_CMS_DB` provisioning/binding, secrets, GitHub credentials, repository writes from the Worker, production deployment or a change to the published curriculum.
