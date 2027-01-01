# GuitarLab Execution Order and Dependency Control

**Status:** Active execution-control document  
**Established:** 11 December 2026  
**Current source baseline:** `main` SHA `5408b1af6670a0582aad69fa3067dd726bb1636a` (PR #325 merge, 11 December 2026); exact-merge-SHA GuitarLab CI [#48831748111](https://github.com/leenusdarnal/guitarlab/actions/runs/48831748111) passed all three required jobs. Active curriculum release `curriculum-v1.0.19`. Guarded production deployment run [#48774242927](https://github.com/leenusdarnal/guitarlab/actions/runs/48774242927) successfully deployed this exact SHA, applied pending production auth DB migrations, passed route/security-header smoke tests and preserved deployment evidence artifact `guitarlab-production-deployment-0dee321992e45906c65224c281c2b2ba8bb39080` (artifact ID `16518450191`). Live browser QA on 11 December 2026 confirmed desktop/mobile rendering, no mobile horizontal overflow at 390px, primary CTA contrast 6.48:1 light / 8.82:1 dark, and successful rendering of `/learn`, `/practice`, `/tools/tuner` and `/settings/data`. Manual keyboard, screen-reader, 200% zoom, focus-state and physical-device acceptance remain open.  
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

### 1.1 GitHub issue and tracker reconciliation

GitHub issues remain the durable work and discussion records; the two canonical trackers remain the only task-status authorities. Every open issue must resolve to a canonical task or an explicitly documented owner decision. Do not create a duplicate task checklist in the roadmap or execution-order document.

**Repository issue inventory checked 11 December 2026:** six issues are open.

| Open issue | Canonical task / authority | Reconciliation rule |
|---|---|---|
| [#297 — lesson-presentation reload timeout](https://github.com/leenusdarnal/guitarlab/issues/297) | CI-12 in the Engineering Quality Tracker | Preserve the 9 December failure as historical; PRs #298–#300 and later exact-main CI are follow-up evidence. Keep open only for the remaining targeted regression confirmation. |
| [#176 — optional Google/GitHub OAuth](https://github.com/leenusdarnal/guitarlab/issues/176) | SEC-02 in the Engineering Quality Tracker | Record owner-confirmed production sign-in separately from independent session, guest-flow and fail-closed acceptance. |
| [#18 — M9 release hardening](https://github.com/leenusdarnal/guitarlab/issues/18) | QA-06 and linked P1/P2 gates in the Engineering Quality Tracker | Keep the umbrella open until every applicable release gate and owner sign-off is evidenced. |
| [#89 — real-guitar validation](https://github.com/leenusdarnal/guitarlab/issues/89) | QA-01 / QA-02 | Keep real-recording and physical-device evidence distinct from synthetic and mocked tests. |
| [#10 — export/restore/reset](https://github.com/leenusdarnal/guitarlab/issues/10) | QA-03 | Keep open until physical desktop/mobile acceptance is recorded. |
| [#9 — IndexedDB persistence/offline restart](https://github.com/leenusdarnal/guitarlab/issues/9) | QA-03 | Keep open until physical-device upgrade, reload and offline-restart acceptance is recorded. |

**Closed-issue cross-check:** [#69 — M7.2 adaptive practice and learning analytics](https://github.com/leenusdarnal/guitarlab/issues/69) was closed on 15 November 2026 after delivery of its accepted scope. The roadmap must not continue to list the canonical topic/technique/fretboard tagging and exposure-coverage work delivered under that issue as unfinished. Distinct outstanding per-item assessment/confusion work remains separately listed.

Before a docs PR is merged, re-run the issue inventory and verify that (a) every open issue has a canonical mapping, (b) issue descriptions do not claim superseded failures as current, (c) closed issues are not still represented as open roadmap work, and (d) no issue is closed merely because its implementation PR merged when manual or production acceptance remains outstanding. Historical issue text and evidence must remain traceable.


## 2. Ordered execution path

### Stage 0 — Restore a trustworthy documentation baseline (completed 11 December 2026)

**Completion evidence:** PR [#318](https://github.com/leenusdarnal/guitarlab/pull/318) merged at `6c2cb820f9f727eb71c25ab8458ae41d508f30fc`. The pre-merge conflict with PR #317 was resolved, the reconciled documentation set merged, and exact-merge-SHA main GuitarLab CI [run #48742333573](https://github.com/leenusdarnal/guitarlab/actions/runs/48742333573) passed all three jobs: Node.js 26 compatibility, application/curriculum validation and the required legacy status. The earlier PR #318 final-head checks and issue crosswalk are preserved in the merged PR description.

The completed scope reconciled the IR-01 row, introduced this execution-order authority, recorded UX-10, mapped the six open GitHub issues to canonical tracker tasks, reconciled closed Issue #69 and separated current main, curriculum-content and production-deployment evidence. No runtime or curriculum source change was included.

**Gate:** complete. Subsequent documentation edits must update the baseline only after their own verified merge SHA and exact-main checks.

### Stage 1 — Address the live learner-facing P1 design defect

**Canonical task:** UX-10 in [Engineering Quality Tracker](ENGINEERING_QUALITY_TRACKER.md).

1. Inspect the homepage “Start learning” component, its semantic foreground/background tokens and its rendering in System, Light and Dark themes. **DONE — source inspected; root cause recorded in PR #320.**
2. Correct the green-on-green text contrast using the existing Modern Music Studio design direction. Do not create a second palette or introduce arbitrary hard-coded styling. **DONE — merged in PR #320 (`fdb181c9e0659bd8352e1241be062287e638db8b`).**
3. Add a targeted regression test for text visibility/semantic token pairing and preserve the link destination `/learn/y1-w01-lesson`. **DONE — automated contrast regression added for light/dark themes at 320px/1440px; PR-head CI #48752921751 passed.**
4. Verify focus indication, keyboard operation, accessible name/role, zoom/reflow and measured contrast against the applicable WCAG requirement. **PARTIAL — live primary CTA contrast measured at 6.48:1 light and 8.82:1 dark (AA threshold met); full focus, keyboard, screen-reader and 200% zoom acceptance still required.**
5. Re-capture the same desktop and mobile route/theme combinations and compare the result to the Product Design audit. **DONE — production deployment and live recheck completed for desktop 1512×770 and mobile 390×844; no mobile horizontal overflow observed. The clean session rendered “Start learning”, not “Continue lesson”, because it had no stored progress; no learner progress was fabricated.**
6. Record automated and manual evidence separately. Do not mark the task complete based only on a screenshot or CI. **PARTIAL — source fix, exact-main CI, guarded deployment, deployment artifact, production smoke tests and live contrast/route checks are verified; keyboard, screen-reader, 200% zoom, detailed focus-state and physical-device acceptance remain outstanding.**

**Production deployment and QA evidence (11 December 2026):** guarded workflow [#48774242927](https://github.com/leenusdarnal/guitarlab/actions/runs/48774242927) deployed exact `main` SHA `0dee321992e45906c65224c281c2b2ba8bb39080`; build, config validation, production auth DB migrations, Worker deployment, route/security-header smoke tests and deployment-evidence preservation all succeeded. Artifact `guitarlab-production-deployment-0dee321992e45906c65224c281c2b2ba8bb39080` (ID `16518450191`) is retained. Live browser QA: homepage rendered at 1512×770 and 390×844; mobile document width equalled viewport width (no horizontal overflow); CTA contrast measured 6.48:1 in light and 8.82:1 in dark; `/learn`, `/practice`, `/tools/tuner` and `/settings/data` rendered their main content without visible application errors. Clean browser state had 0/52 lessons complete, so CTA label was “Start learning”; “Continue lesson” was not forced by creating progress. This verifies the live primary CTA in the observed clean state, not a user-progress state. Keyboard-only, screen-reader, 200% zoom, detailed focus/hover/active/disabled-state and physical-device acceptance remain open. See [Learner Experience Audit](LEARNER_EXPERIENCE_AUDIT_2026-12-11.md).

**Follow-up boundary:** UX-11 through UX-14 are separately tracked P2 improvements. They must not be bundled into the targeted UX-10 contrast fix. Schedule them after the active P1 curriculum and release-gate sequence unless a newly verified blocker changes the priority order.

### Stage 2 — Complete the current curriculum source inventory

**Canonical task:** CURR-P1-06 and linked review tasks in [Curriculum Audit & Remediation Tracker](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md).

1. Generate `CURRICULUM_V1_0_19_LESSON_SKILL_MAPPING_REGISTER.md` from the current v1.0.19 lesson JSON and skill catalogue; do not hand-copy or infer totals from historical v1.0.16/v1.0.18 reports. **DONE — generated from the active manifest and all three lesson files.**
2. Validate all 152 lesson rows, 393 association records, 35 stable skill IDs and source evidence pointers against the active files. **DONE — 152 unique lesson IDs, 393 associations, 35 catalogue IDs, zero unknown skill references.**
3. Mark every generated association as pending until a qualified reviewer records Keep / Remove / Clarify / Owner decision with rationale. **DONE — all 393 explicitly start Pending evidence review; no historical disposition was copied.**
4. Update the curriculum documentation index and tracker in the same PR. Preserve the v1.0.16 register as a dated historical artifact. **IN THIS PR — index/tracker reconciliation included.**

**Gate:** STRUCTURAL INVENTORY COMPLETE. No claim of musical correctness or human approval is inferred from structural validation. The 393 evidence-based dispositions remain open; Stage 3 is next in the ordered execution path.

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
6. UX-10's source fix is deployed and live contrast/route QA is complete; its remaining manual accessibility checks stay tracked separately. UX-11 implementation is merged in PR #325; manual responsive/keyboard/screen-reader acceptance remains tracked separately. UX-12–UX-14 remain queued behind the current P1 curriculum/release sequence. Preserve the approved Modern Music Studio design system and canonical Year/Week curriculum.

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
- **2026-12-11:** UX-10 source correction merged in [PR #320](https://github.com/leenusdarnal/guitarlab/pull/320) at `fdb181c9e0659bd8352e1241be062287e638db8b`; exact PR-head CI [#48752921751](https://github.com/leenusdarnal/guitarlab/actions/runs/48752921751) and exact-main CI [#48756038484](https://github.com/leenusdarnal/guitarlab/actions/runs/48756038484) passed all three jobs. PR #321 documentation reconciliation merged at `d15651b85cda394f3cf681561279c1b3428624db`; exact-main CI [#48758839870](https://github.com/leenusdarnal/guitarlab/actions/runs/48758839870) passed all three jobs. Production deployment is manual-dispatch only and requires `deploy_production=true`; no deployment is claimed. Stage 1 remains partial pending authorized deployment/live verification and manual accessibility acceptance.

- **2026-12-11:** PR #318 merged at `6c2cb820f9f727eb71c25ab8458ae41d508f30fc`; exact-main CI #48742333573 passed all three jobs. Fresh canonical Workers-domain verification reconfirmed UX-10 and added separately scoped P2 follow-ups UX-11–UX-14; see [Learner Experience Audit](LEARNER_EXPERIENCE_AUDIT_2026-12-11.md). The public `guitar-lab.app` site is treated as a learning-pattern reference, not as the canonical web app or a source of features to copy wholesale.

- **2026-12-11:** PR #322 merged at `0dee321992e45906c65224c281c2b2ba8bb39080`; exact-main CI [#48766357800](https://github.com/leenusdarnal/guitarlab/actions/runs/48766357800) passed all three jobs. Guarded production deployment [#48774242927](https://github.com/leenusdarnal/guitarlab/actions/runs/48774242927) deployed that exact SHA, applied production auth DB migrations, passed route/security-header smoke tests and preserved artifact `guitarlab-production-deployment-0dee321992e45906c65224c281c2b2ba8bb39080`. Live QA verified desktop/mobile rendering, no mobile overflow, CTA contrast 6.48:1 light / 8.82:1 dark, and four requested routes. UX-10 remains partial pending manual keyboard, screen-reader, zoom, focus-state and physical-device acceptance.

- **2026-12-11:** PR #323 merged at `b0f8ac5180c647cc39a8b92eb13d5f536da14fea`; exact-main CI [#48777987068](https://github.com/leenusdarnal/guitarlab/actions/runs/48777987068) passed all three jobs. Screenshot evidence was clarified: the first supplied image is the responsive mobile layout; the second is Brave desktop-site mode captured on a phone and is the desktop workspace structural reference (left sidebar, workspace top bar, content canvas), not a full-resolution desktop viewport measurement.
- **2026-12-11:** UX-11 implementation merged in PR [#325](https://github.com/leenusdarnal/guitarlab/pull/325) at `5408b1af6670a0582aad69fa3067dd726bb1636a`; exact-merge-SHA main CI [#48831748111](https://github.com/leenusdarnal/guitarlab/actions/runs/48831748111) passed all three required jobs. Manual responsive/keyboard/screen-reader acceptance remains open.
- **2026-12-11:** Stage 2 CURR-P1-06 inventory generated from active v1.0.19 sources in `CURRICULUM_V1_0_19_LESSON_SKILL_MAPPING_REGISTER.md`: 152 unique lessons, 393 associations, 35 skill IDs, zero unknown references; all 393 dispositions remain pending qualified review. Stage 3 remains next.

## ForgeKit engineering baseline adoption — 2 January 2027

**Scope:** adopt ForgeKit's six-control engineering baseline without replacing GuitarLab's product authorities, architecture, design system, curriculum or release gates.

- Root `AGENTS.md` establishes the canonical repository-wide agent instructions.
- `docs/AGENT_COMPATIBILITY.md` defines host-specific instruction discovery and evidence requirements. Actual discovery is not inferred from file presence.
- `docs/KNOWN_FAILURES.md` records evidence-backed CI and acceptance lessons; it is not a second task tracker.
- `docs/FORGEKIT_ADOPTION.md` maps the six controls and five reusable workflows to GuitarLab's existing authorities.
- `docs/README.md` indexes the new authorities.
- Existing `DESIGN_DIRECTION.md`, `IMPLEMENTATION_GUIDELINES.md`, security/authentication decisions, package scripts, GitHub workflows, execution order and canonical trackers remain authoritative for their respective concerns.

**Adoption boundary:** this is a guidance/process adoption, not a ForgeKit application/framework import. ForgeKit skill files are not copied wholesale. Their methods are mapped to GuitarLab's project-specific task paths. No stack, runtime, dependency, curriculum source, learner-data, production binding or deployment change is included.

**Verification required:** inspect the exact PR-head required checks and post-merge exact-main checks. Verify host/version instruction discovery in an actual supported agent session before claiming universal agent compatibility. No manual acceptance or deployment is implied by this documentation change.

