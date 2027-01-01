# Known engineering failures and prevention

**Purpose:** Preserve concise, verified lessons that can prevent repeat defects. This is an engineering memory, not a live task tracker. Current status and evidence remain in the canonical engineering tracker and GitHub.

## Rules for adding an entry

Record only a failure whose trigger and cause are supported by repository evidence. Include the symptom, established cause, prevention and regression/verification method. Do not convert a hypothesis, stale issue or unrelated historical incident into a confirmed root cause. Link the owning issue, PR, workflow or runbook where available.

## Verified lessons

### KF-001 — A green check on an earlier commit does not certify the current PR head

- **Failure mode:** A PR receives additional commits after a successful CI run, or a check is observed on a different commit than the proposed merge head.
- **Prevention:** Inspect every required check against the exact current PR head SHA. After merge, separately inspect the exact merge SHA on `main`.
- **Verification:** Compare the workflow's checked-out SHA with the PR head/merge SHA and confirm all required jobs have completed successfully.
- **Authority:** `docs/EXECUTION_ORDER.md`, `docs/ENGINEERING_QUALITY_TRACKER.md` and the required GitHub Actions workflows.

### KF-002 — Conflict-resolution waiting is not a test result

- **Failure mode:** A required check is waiting for conflict resolution and is misreported as passed or failed.
- **Prevention:** Resolve the merge conflict, push the resulting PR head and wait for fresh checks on that exact SHA. Do not interpret a pending conflict gate as a test conclusion.
- **Verification:** Confirm conflict status is clear and required CI has completed on the updated head.
- **Authority:** `docs/EXECUTION_ORDER.md`, non-negotiable execution protocol.

### KF-003 — Historical failures must not be represented as current main failures

- **Failure mode:** A dated CI timeout/failure is repeated as if it still describes the current default branch after subsequent fixes and successful runs.
- **Prevention:** Preserve the original failure as historical evidence and reconcile it with later PR and exact-main runs before reporting current status.
- **Verification:** Check the linked issue/PR timeline and the latest exact-main workflow conclusion; retain unresolved acceptance items without reviving superseded failures.
- **Authority:** Engineering tracker historical/current baseline sections and the execution-order reconciliation protocol.

### KF-004 — A PR-head pass is not post-merge verification or deployment evidence

- **Failure mode:** PR checks are treated as proof that the merge SHA passed, or that production has deployed the change.
- **Prevention:** Verify exact merge-SHA main CI separately. Treat deployment as a separate guarded workflow with exact source SHA, artifact and production smoke evidence.
- **Verification:** Inspect main workflow runs and, only when deployment is authorised and in scope, the guarded deployment record and smoke tests.
- **Authority:** `docs/EXECUTION_ORDER.md`, `docs/CI_FAILURE_RECOVERY.md` and `docs/ENGINEERING_QUALITY_TRACKER.md`.

### KF-005 — Automated browser coverage is not physical-device or human acceptance

- **Failure mode:** Automated Chromium/WebKit checks or screenshots are reported as proof of real-device, screen-reader, musical or human review.
- **Prevention:** Keep automated, manual, physical-device, instructor and production evidence separate. Record device/browser/assistive technology, commit and outcome for manual acceptance.
- **Verification:** Close only the acceptance gate whose required evidence is actually recorded in its canonical tracker.
- **Authority:** `docs/MANUAL_ACCEPTANCE.md`, `docs/ENGINEERING_QUALITY_TRACKER.md` and `docs/CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md`.

## Maintenance

Add an entry only after a meaningful failure is reproduced or otherwise established from authoritative evidence. Prefer updating an existing lesson over creating near-duplicates. When a lesson no longer applies, mark it superseded with evidence rather than silently deleting its history.
