# GuitarLab Execution Order and Dependency Control

**Status:** Active execution-control document  
**Established:** 11 December 2026  
**Current source baseline:** `main` SHA `5305226d7f9c8d31f8c303238f628793788a277b`; active curriculum release `curriculum-v1.0.19`. This is the last verified main baseline recorded when this document was created; update it only from a verified merge SHA.  
**Purpose:** Preserve one dependency-aware delivery sequence from the current repository state through completion of the tracked work, preventing parallel implementation, skipped prerequisites, duplicate task lists or premature release claims.

> **Authority rule:** This document owns execution order and dependency gates only. The [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md) owns engineering task status and evidence. The [Curriculum Audit & Remediation Tracker](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md) owns curriculum task status. [ROADMAP.md](ROADMAP.md) owns product milestone scope. Product/design specifications own intended behaviour and visual direction. GitHub issues, pull requests and exact-SHA checks own implementation and CI state. Never copy task status here as a second mutable checklist; link to the canonical task instead.

## 1. Non-negotiable execution protocol

1. **Select one next task only.** It must be the first unblocked item in the ordered sequence below. Do not start a later item while an earlier dependency or release gate is unresolved.
2. **Read governing sources before changing code or content.** At minimum inspect the relevant roadmap milestone, product/specification contract, architecture/design authority, canonical tracker row and linked issue/PR history.
3. **Write a bounded implementation contract before editing.** State the task ID, user-visible outcome, files/surfaces in scope, stable IDs/data boundaries, dependencies, explicit exclusions, automated tests and manual acceptance.
4. **Preserve invariants.** Do not change curriculum IDs, learner evidence, release semantics, privacy boundaries, schemas, migrations, production bindings or deployment configuration unless the task explicitly authorizes that scope and includes the required review.
5. **Implement the root cause.** Do not weaken acceptance tests, hide failures, alter unrelated behaviour or use broad visual redesign to mask a focused defect.
6. **Verify the exact PR head.** Run the relevant formatter, lint, type, unit, build, browser, accessibility and curriculum checks required by repository policy. A prior commit's green run does not certify a later head.
7. **Resolve conflicts before interpreting checks.** A GitHub required check shown as waiting for conflict resolution is not a passing or failing test; first resolve the conflict and then obtain fresh checks on the resulting head.
8. **After merge, verify the exact merge SHA on main.** Record the run IDs and conclusions. A successful PR-head check does not replace post-merge verification.
9. **Keep deployment separate.** Merge and CI success do not mean production is deployed. Only guarded deployment evidence and production smoke checks establish deployment.
10. **Close the canonical tracker item only when every stated acceptance gate is satisfied.** Human musical, accessibility, privacy, physical-device and production gates remain open until evidence is recorded by the appropriate reviewer.

## 2. Ordered execution path

### Stage 0 — Restore a trustworthy documentation baseline

**Gate:** PR #318 must be reconciled against the current mainline after PR #317 merged. The screenshot showed a conflict in `docs/ENGINEERING_QUALITY_TRACKER.md`; the required application/curriculum validation was waiting for conflict resolution. Do not merge while any conflict remains.

1. Reconcile the tracker with the merged IR-01 instructor-review row from PR #317; preserve both the current curriculum/engineering updates and the IR-01 scope boundary.
2. Add this execution-order authority and link it from the documentation index/readme.
3. Incorporate the live Product Design finding as UX-10 in the canonical Engineering Quality Tracker.
4. Review the complete PR diff for stale baselines, contradictory active/historical labels, duplicate task lists, unverified status claims and unintended non-documentation changes.
5. Recheck GitHub mergeability and changed files; run the required PR checks on the final head. If the branch remains conflicted, stop and resolve the precise remaining file(s) before proceeding.
6. Merge only after the final head is conflict-free, all required checks pass, review is complete and the merge uses the exact verified head SHA. Then verify CI on the exact merge SHA.

**Completion evidence:** merged PR URL, final PR head SHA, exact-head required check run IDs, merge SHA, exact-main check run IDs and a clean conflict-free PR state.

### Stage 1 — Address the live learner-facing P1 design defect

**Canonical task:** UX-10 in [Engineering Quality Tracker](ENGINEERING_QUALITY_TRACKER.md).

1. Inspect the homepage “Start learning” component, its semantic foreground/background tokens and its rendering in System, Light and Dark themes.
2. Correct the green-on-green text contrast using the existing Modern Music Studio design direction. Do not create a second palette or introduce arbitrary hard-coded styling.
3. Add a targeted regression test for text visibility/semantic token pairing and preserve the link destination `/learn/y1-w01-lesson`.
4. Verify focus indication, keyboard operation, accessible name/role, zoom/reflow and measured contrast against the applicable WCAG requirement.
5. Re-capture the same desktop and mobile route/theme combinations and compare the result to the Product Design audit.
6. Record automated and manual evidence separately. Do not mark the task complete based only on a screenshot or CI.

**Scope note:** The 11 December Product Design audit loaded Today, Learn, Practice, Skills, Tools, Repertoire and Onboarding. At 390 × 844, all seven had 390px document width and no horizontal overflow. This is a limited responsive visual observation, not a WCAG audit. Keyboard, screen-reader, measured contrast, zoom and physical-device tests were not performed. Do not infer accessibility success for the other six routes.

### Stage 2 — Complete the current curriculum source inventory

**Canonical task:** CURR-P1-06 and linked review tasks in [Curriculum Audit & Remediation Tracker](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md).

1. Generate `CURRICULUM_V1_0_19_LESSON_SKILL_MAPPING_REGISTER.md` from the current v1.0.19 lesson JSON and skill catalogue; do not hand-copy or infer totals from historical v1.0.16/v1.0.18 reports.
2. Validate all 152 lesson rows, 393 association records, 35 stable skill IDs and source evidence pointers against the active files.
3. Mark every generated association as pending until a qualified reviewer records Keep / Remove / Clarify / Owner decision with rationale.
4. Update the curriculum documentation index and tracker in the same PR. Preserve the v1.0.16 register as a dated historical artifact.

**Gate:** generated counts reconcile exactly with the source; no claim of musical correctness or human approval is inferred from structural validation.

### Stage 3 — Complete evidence-based Year 3 progression and assessment review

**Canonical tasks:** Year 3 mapping workbook, Year 3 prerequisite decision register, skill assessment profile evidence audit and associated curriculum tracker rows.

1. Review all 172 Year 3 associations against the actual objective, teaching, worked example, exercise, success criterion and checkpoint.
2. Resolve all 48 Year 3 lesson prerequisite decisions as Hard prerequisite, Optional non-blocking refresher or No dependency, each with rationale. Do not infer a prerequisite from week order or shared tags.
3. Reconcile all 35 draft assessment profiles, including the four profiles whose `humanReviewRequired` flags need governance clarification.
4. Keep all profiles draft and all automated decision statuses unapproved until explicit qualified review and approval.
5. Preserve empty formal prerequisite arrays unless a reviewed decision is explicitly accepted and tested.

**Gate:** qualified curriculum/guitar-instructor decisions are recorded; no inferred mastery, automated pass/fail or new learner gating is introduced.

### Stage 4 — Complete instructor review workspace (IR-01)

**Canonical task:** IR-01 in [Engineering Quality Tracker](ENGINEERING_QUALITY_TRACKER.md); [Instructor Curriculum Review Program](INSTRUCTOR_CURRICULUM_REVIEW_PROGRAM.md) is the requirements authority.

1. Complete rubric submission and overall decision controls on the lesson review experience.
2. Integrate API-backed review coverage and reviewer-owned history while preserving revision scoping, reviewer privacy and append-only audit semantics.
3. Add browser, keyboard, screen-reader and accessibility acceptance for the complete reviewer workflow.
4. Keep canonical instructor lesson review separate from the CMS editorial workflow.
5. Treat production `INSTRUCTOR_REVIEW_DB` provisioning, binding, remote migration and guarded deployment as separately authorized release gates; do not infer them from local implementation.

**Gate:** feature behaviour and access-control tests pass, manual reviewer workflow is accepted, and production gates are separately evidenced.

### Stage 5 — Resolve Year 4 proposal gates before authoring

**Canonical tasks:** Year 4 graduate outcome/evidence review, skill-gap decision register and proposal-only 52-week lesson draft specification.

1. Obtain explicit decisions for all seven proposed graduate outcomes.
2. Resolve the six taxonomy/portfolio decisions and validate the proposed skill gaps against the current 35-ID catalogue.
3. Complete G1–G4 approval and the Year 3 dependency review.
4. Only after those approvals, authorize a separate implementation contract for canonical Year 4 lesson authoring.
5. Do not add Year 4 lesson JSON, skill IDs, prerequisites, release metadata, migrations or learner-facing route before approval.

**Gate:** approved outcome and skill-gap decisions, approved taxonomy/portfolio model, qualified review and a separately scoped canonical-authoring PR.

### Stage 6 — Continue roadmap-aligned product work and M9 release evidence

1. Select the next product capability strictly from the current [ROADMAP.md](ROADMAP.md) after its prerequisites and acceptance contract are verified.
2. Keep M0–M9 as the product-level roadmap; CMS and instructor review remain supporting governance capabilities, not a competing learner-product roadmap.
3. Continue all open P0/P1 engineering-quality and privacy/security gates in the canonical tracker. Do not allow feature velocity to bypass them.
4. Complete required automated, manual, accessibility, physical-device, privacy/security and operational evidence for the relevant release scope.
5. Keep production deployment, smoke testing, provenance and rollback readiness distinct from source merge and CI.

**Final gate:** M9 may be marked complete only when every blocking item and owner sign-off in the canonical Engineering Quality Tracker is satisfied and the exact deployed source SHA is evidenced.

## 3. Stop conditions

Stop implementation and return to the relevant source-of-truth owner when any of the following occurs:

- the roadmap, product spec, architecture, design direction or canonical tracker contradicts another authority;
- the active release or source baseline cannot be verified;
- a required check is blocked, cancelled, stale or attached to a different SHA;
- a PR has unresolved merge conflicts;
- a proposed change alters stable IDs, learner evidence, privacy boundaries, schema, migration or production configuration outside its approved scope;
- human musical, accessibility, security or production approval is required but unavailable;
- a test would need to be weakened or bypassed to make the change pass.

## 4. Required implementation PR record

Every implementation PR must include:

- **Execution stage and canonical task ID**
- **Governing roadmap milestone and specification**
- **Current source/main SHA and active curriculum release, where relevant**
- **Dependencies and explicit scope exclusions**
- **Files and behaviour changed**
- **Stable-ID/data/privacy/schema/migration impact**
- **Automated tests and exact PR-head check results**
- **Manual/qualified review evidence and remaining gates**
- **Post-merge exact-SHA verification plan**
- **Deployment status stated separately**

## 5. Change log

- **2026-12-11:** Initial execution order established after the PR #318 tracker conflict and Product Design live audit. UX-10 records the homepage Start learning contrast defect; the seven-route mobile observation is explicitly limited and does not claim full accessibility acceptance.
