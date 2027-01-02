# GuitarLab Engineering Quality & Release Tracker

**Status:** Active — canonical engineering-quality tracker  
**Last reconciled:** 3 January 2027  
**Current main baseline:** `daa8b80845cd2bcd6610e1589f671612aa7e42c7` (PR #338 merge, 3 January 2027 local date). PR #338's tested head `30dbf750ab7a39b13d3175524811e567096fc5d5` passed all three required jobs in exact-head GuitarLab CI [#53341995304](https://github.com/leenusdarnal/guitarlab/actions/runs/53341995304), including application/curriculum validation with browser acceptance, Node.js 26 compatibility and the required legacy status, before merging. PR #338 made the Today primary lesson action outcome-specific and added rendered assertions for destination, 44×44px mobile target and visible keyboard focus. The merge commit is now the `main` baseline; this is source-CI evidence on the tested PR head, not a claim that a separate post-merge main-push run completed. Manual visual/device and learner acceptance remain open; no WCAG conformance or production deployment is claimed. Active curriculum release: `curriculum-v1.0.20`, introduced by PR #335 with immutable migration `0020_curriculum_release_1_0_20`.
**Scope:** Architecture, UX, accessibility, performance, offline/PWA, privacy, security, authentication and release acceptance.

> **Single source of truth:** This document owns the live status, priority, evidence and next actions for the engineering-quality work listed below. Do not maintain parallel checklists for these same tasks in the legacy UX, optimization, implementation, execution-priority or real-device tracker files.

---

## 1. How to use this tracker

### 1.1 Source-of-truth rules

| Concern | Authority | What belongs there |
|---|---|---|
| Engineering-quality task status | **This document** | Priorities, task state, owners/PRs, automated and manual evidence, release gates |
| Product milestones and feature scope | [ROADMAP.md](ROADMAP.md) | M0–M9 milestone-level progress only; link here for detailed quality acceptance |
| Product and data architecture | [ARCHITECTURE.md](ARCHITECTURE.md) | Accepted architecture and trust boundaries; not task status |
| Visual and interaction specification | [DESIGN_DIRECTION.md](DESIGN_DIRECTION.md) and [IMPLEMENTATION_GUIDELINES.md](IMPLEMENTATION_GUIDELINES.md) | Design and product behaviour decisions; not task status |
| Authentication/security decisions | [AUTHENTICATION_DECISION.md](AUTHENTICATION_DECISION.md), [AUTHENTICATION_SETUP.md](AUTHENTICATION_SETUP.md), [SECURITY_RESPONSE_POLICY.md](SECURITY_RESPONSE_POLICY.md) | Design constraints, configuration and security policy; this document tracks whether they are verified |
| Automated test procedures | [BROWSER_ACCEPTANCE.md](BROWSER_ACCEPTANCE.md) | How to run automated browser acceptance |
| Manual test procedures | [MANUAL_ACCEPTANCE.md](MANUAL_ACCEPTANCE.md) | Step-by-step physical-browser and storage acceptance; record outcomes/status here |
| Curriculum remediation | [CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md) | Sole live task status for curriculum authoring, mapping, prerequisite/progression, assessment and taxonomy remediation |
| Historical UX findings | [UI_UX_AUDIT.md](UI_UX_AUDIT.md), [UI_UX_AUDIT_2026-11-15.md](UI_UX_AUDIT_2026-11-15.md) and dated research reports | Evidence snapshots only; current UX status belongs in this tracker |

The legacy documents [UI_UX_IMPLEMENTATION_TRACKER.md](UI_UX_IMPLEMENTATION_TRACKER.md), [OPTIMIZATION_ROADMAP.md](OPTIMIZATION_ROADMAP.md), [IMPLEMENTATION_TRACKER.md](IMPLEMENTATION_TRACKER.md), [EXECUTION_PRIORITY.md](EXECUTION_PRIORITY.md) and [REAL_DEVICE_VALIDATION_MATRIX.md](REAL_DEVICE_VALIDATION_MATRIX.md) are now navigation/compatibility pointers. Their former task lists have been reconciled into this tracker. The repository's Git history retains the prior versions.

GitHub Issues remain the durable discussion and ownership records. This document is the consolidated engineering-quality status view. A task is not complete merely because its code exists or a related issue is closed.

### 1.2 Status definitions

| Status | Meaning |
|---|---|
| **OPEN** | Not implemented or not yet sufficiently tested |
| **PARTIAL** | Some implementation or automated coverage exists; required acceptance is incomplete |
| **IN PROGRESS** | An identified implementation/review is actively underway |
| **BLOCKED** | Cannot be verified until a device, account, environment, decision or other prerequisite is available |
| **DONE — automated** | Implementation is merged and all stated automated checks pass |
| **VERIFIED — manual** | Required human/device/assistive-technology evidence is dated and recorded |
| **DEFERRED** | Deliberately out of the current release; not a hidden release blocker unless scope changes |

Priority: **P0** = privacy/security boundary requiring immediate correction; **P1** = learner-critical, accessibility or release-gate work; **P2** = meaningful performance/maintainability improvement; **P3** = optional enhancement.

### 1.3 Reconciliation baseline

- PR #186 merged to `main` as `2a1e50cd0d91ddabe941deeb6c480b7521940046`; final required CI run [#44341993219](https://github.com/leenusdarnal/guitarlab/actions/runs/44341993219) passed all three checks. The CSS inventory remains a historical source scan at `6439dac92f889b3838e4446023e563a11db56e7` and should be refreshed only if source changes materially affect styling.
- Main at this reconciliation is `0cefe5722cca1f27391ff968f150f67824b05326` (20 November 2026; PR #212 merged). Post-merge CI run [#44783678807](https://github.com/leenusdarnal/guitarlab/actions/runs/44783678807) passed the required checks on that exact SHA.
- Main GuitarLab CI run [#44310609981](https://github.com/leenusdarnal/guitarlab/actions/runs/44310609981) completed successfully.
- Main curriculum validation [#44310610413](https://github.com/leenusdarnal/guitarlab/actions/runs/44310610413) completed successfully.
- PR #180's final required CI run [#44287911608](https://github.com/leenusdarnal/guitarlab/actions/runs/44287911608) passed before merge.
- PR #188 and PR #189 delivered two narrowly scoped shared guitar-tool chrome extractions; PR #189 is merged as `f0eab761d49823c163243311ba47018c0feb42b3` after all three required CI jobs passed.
- PR #190 moved Playwright 1.56.1 and axe-core 4.14.0 into exact lockfile-controlled development dependencies and removed the second install. Required CI [run #44469593267](https://github.com/leenusdarnal/guitarlab/actions/runs/44469593267) passed all three jobs, including browser, WebKit and accessibility suites; merged as `96eea7728b51a03b5a4ebd291c8b752329fbf27c`.
- PR #205 completed local authentication lifecycle/security acceptance and merged as `8ccc7e18ce5f06d5e76d42e136f89814b5c722ef`. Final PR-head CI [run #44669861146](https://github.com/leenusdarnal/guitarlab/actions/runs/44669861146) passed all required jobs, including HTTPS/HSTS and secure-cookie checks, session refresh/expiry, reset-token expiry/replay, session revocation, auth-route accessibility and diagnostic redaction. Preview/production provisioning and deployed-environment review remain separate SEC-02/SEC-05 gates.
- PR #219 merged account and local learner-profile settings as `194d29b425045d551194968f9fa8e68366a6011a`; Issue #218 is closed. PR #220 fixed the WebKit mobile-menu state race and merged as `346c723ace482a908785decfdb390773719619d4`.
- PR #221 merged the production deployment provenance workflow as `main` at `c0e1e58a8a6d62b53a5980ae2ce914657ab1ae20`. Future guarded production deploys attach the exact source SHA and workflow run identity to Worker version tags/messages and preserve a deployment-evidence artifact; the existing deployment predates this annotation change. Main CI [run #44936369352](https://github.com/leenusdarnal/guitarlab/actions/runs/44936369352) passed the application/curriculum and Node 26 jobs on that SHA.
- Read-only production inspection on 21 November 2026 confirmed the dedicated `AUTH_DB` binding and five expected auth tables, with `0001_auth_tables.sql` recorded in `d1_migrations`. Expected Better Auth/Google/GitHub secret binding names are present; secret values were not read or validated.
- Production deployment reconciliation (22 November 2026): guarded production workflow run [#45013807502](https://github.com/leenusdarnal/guitarlab/actions/runs/45013807502) completed successfully for exact `main` SHA `b88aff7f30c0ce12f08462aa98c3fd86037a7939`. The run verified successful CI for that SHA, built and deployed the production Worker, applied pending auth DB migrations, passed production route/security-header smoke tests, and saved artifact `guitarlab-production-deployment-b88aff7f30c0ce12f08462aa98c3fd86037a7939`. This remains the latest confirmed production source-SHA/deployment evidence: guarded run [#45050317202](https://github.com/leenusdarnal/guitarlab/actions/runs/45050317202) deployed exact `main` SHA `8887636c29adf652ee54a86283956a5ea503f5fd`, applied pending auth DB migrations, passed production route/security-header smoke tests and retained artifact `guitarlab-production-deployment-8887636c29adf652ee54a86283956a5ea503f5fd`. The prior production deployment, Worker version 8 `489c893b-d9de-4d35-a7a9-7c39ba7c8e55`, remains a traceable rollback candidate via run [#44922598465](https://github.com/leenusdarnal/guitarlab/actions/runs/44922598465) and its artifact, mapped to source SHA `adf416a96a2e4a8bc511b22ddf9520a51c4b9d55`; no rollback rehearsal has been performed. Cloudflare rollback does not revert D1 data or other connected resources, so schema compatibility must be checked before use ([Cloudflare rollback behavior](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)). The prior production deployment, Worker version 8 `489c893b-d9de-4d35-a7a9-7c39ba7c8e55`, remains a traceable rollback candidate via run [#44922598465](https://github.com/leenusdarnal/guitarlab/actions/runs/44922598465) and its artifact, mapped to source SHA `adf416a96a2e4a8bc511b22ddf9520a51c4b9d55`; no rollback rehearsal has been performed. Cloudflare rollback does not revert D1 data or other connected resources, so schema compatibility must be checked before use ([Cloudflare rollback behavior](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)).
- PR #177 delivered the Better Auth runtime foundation; PR #216 reconciled the supported product to Google/GitHub OAuth-only account access. Email/password, verification email, password reset and transactional email are not supported product flows. Production provider acceptance is manually confirmed by the project owner on 22 November 2026: Google OAuth and GitHub OAuth both work in production. This is user-reported interactive acceptance; it does not establish a separate rollback rehearsal.
- The initial offline app-shell/previously visited public-page caching slice was delivered in PR #35; its original Issue [#34](https://github.com/leenusdarnal/guitarlab/issues/34) is closed. That closure does **not** establish the authenticated-page cache boundary or physical-device offline acceptance described below.
- **9 December 2026 refresh:** the pre-PR-294 `main` baseline was `81804e0a36d14fe7385b917a49350bc9c3872a33`; current `main` after PR #294 is `6ac2ae4f89e7678e8fa10814028cf23df2d06360`, created by merging [PR #271](https://github.com/leenusdarnal/guitarlab/pull/271). PRs #259–#268 deliver the protected CMS shell, immutable lesson drafts/revisions, canonical validation, six-role authorization, reviewer assignment/decisions, validated release candidates, guarded GitHub draft-PR proposals and exact post-merge verification. [PR #269](https://github.com/leenusdarnal/guitarlab/pull/269) release-manager identity validation hardening merged as `dd7e282a634782f402063df194d7443d58c3a4ef`; its final-head CI [run #48142245296](https://github.com/leenusdarnal/guitarlab/actions/runs/48142245296) passed. [PR #270](https://github.com/leenusdarnal/guitarlab/pull/270) added service-level tests for exact merged-candidate reconciliation, ancestor validation, canonical file integrity, PR identity, atomic verification/audit writes and idempotent retries. It was merged into its stacked feature branch; [PR #271](https://github.com/leenusdarnal/guitarlab/pull/271) then brought that test-only file onto `main` (272 added lines, no runtime changes). PR #271 final-head CI [run #48221499987](https://github.com/leenusdarnal/guitarlab/actions/runs/48221499987) passed. Post-merge `main` CI [run #48222523000](https://github.com/leenusdarnal/guitarlab/actions/runs/48222523000) is the required validation for the exact current SHA; its final conclusion must be checked before treating the mainline merge as CI-verified. Production GitHub App credentials, production `CURRICULUM_CMS_DB` provisioning/binding/remote migration, and production deployment remain separately gated and have not been performed. [PR #244](https://github.com/leenusdarnal/guitarlab/pull/244) remains open and requires qualified guitar-instructor review and final required CI before merge. Historical CI/deployment records above remain historical evidence and are not re-labelled as current-main validation.
- PR #274 merged initial-load LCP/CLS and route-transfer lab capture. PR #275 merged synthetic Playwright Event Timing capture and post-merge main CI [run #48229857486](https://github.com/leenusdarnal/guitarlab/actions/runs/48229857486) passed on exact SHA `81804e0a36d14fe7385b917a49350bc9c3872a33`. Its CI artifacts include the emitted-asset report [#16250125872](https://github.com/leenusdarnal/guitarlab/actions/runs/48229857486/artifacts/16250125872) and route/interaction report [#16249323043](https://github.com/leenusdarnal/guitarlab/actions/runs/48229857486/artifacts/16249323043). Review found the first interaction report marked captures successful despite failed scenario selectors on mobile and non-dashboard routes; follow-up PR hardens route applicability, mobile menu access and CI failure gating before interaction values are treated as a valid baseline. All metrics remain local Wrangler preview lab diagnostics, never field Core Web Vitals. Production runtime, telemetry, analytics, dependency versions and deployment configuration remain unchanged.
- PR #233 merged a reproducible production build-output baseline in [PRODUCTION_ASSET_BASELINE.md](PRODUCTION_ASSET_BASELINE.md). PR #234 adds cold-cache same-origin browser request/transfer capture for `/`, `/learn`, `/learn/y1-w01-lesson`, `/practice` and `/tools` at desktop (1365×900) and mobile (390×844) viewports. CI [run #45161981661](https://github.com/leenusdarnal/guitarlab/actions/runs/45161981661) passed all required jobs on head `e522b8b56a4934da70f91d88046351811925c1ce`; its [route-transfer JSON artifact](https://github.com/leenusdarnal/guitarlab/actions/runs/45161981661) records ten successful route/profile loads. Cold-cache transfer totals range from 281,497 to 306,875 bytes. The same shared chunk `ByQETK3x.js` appears in all ten loads (185,392 encoded body bytes; 1,697,082 decoded bytes) and is the next bundle-composition investigation target, not yet an attributed dependency. These are repeatable measurements against the local Wrangler Worker preview, not production-edge measurements or field Core Web Vitals. No production budgets, physical-device, screen-reader or real-guitar recording results are claimed.

#### 1.3.1 Historical post-PR #294 reconciliation — 9 December 2026

- PR #294 (`Curriculum: make all Year 1 lessons actionable`) merged to `main` as `6ac2ae4f89e7678e8fa10814028cf23df2d06360`. It publishes curriculum `curriculum-v1.0.13`, replaces the remaining 38 generic Year 1 lessons across all 52 weeks, preserves stable lesson/week/exercise/skill IDs and updates curriculum release metadata and audit evidence. Qualified instructor review remains required.
- Post-merge curriculum validation run [#48287794538](https://github.com/leenusdarnal/guitarlab/actions/runs/48287794538) passed. GuitarLab CI run [#48287794444](https://github.com/leenusdarnal/guitarlab/actions/runs/48287794444) completed successfully on exact `main` SHA `6ac2ae4f89e7678e8fa10814028cf23df2d06360`; all three jobs passed, including Node.js 26 compatibility and application/curriculum validation.
- PR #294 and the documentation-only PR #295 are both merged. PR #295 adds the curriculum index, active-release mapping inventory and reconciled audit tracker. No production deployment of the resulting main SHA is claimed. QA-04 production SHA, smoke-test and rollback evidence remain separate release gates.

#### 1.3.2 Historical main reconciliation — PR #295 — 9 December 2026

- [PR #295](https://github.com/leenusdarnal/guitarlab/pull/295) merged the documentation reconciliation as `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886`. The active curriculum release remains `curriculum-v1.0.13`; PR #295 did not change lesson JSON, mappings, assessment profiles, learner data, migrations, runtime or production configuration.
- Post-merge GuitarLab CI [run #48296152028](https://github.com/leenusdarnal/guitarlab/actions/runs/48296152028) failed on the exact merge SHA: Node.js 26 compatibility passed, but the application/curriculum job timed out in the lesson reload check at `scripts/curriculum-browser-acceptance.mjs:296`. PR merge status is not a CI pass; root-cause resolution and a successful exact-SHA rerun remain required.
- The canonical curriculum tracker owns the 38 Year 1 second-pass lessons, 46 Year 2 authoring gaps, 393 mapping dispositions, prerequisite/progression decisions and instructor-review evidence. This engineering tracker must not duplicate those task checklists.
- At that historical checkpoint, `main` was `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886`; this is not the current main baseline. QA-04 production evidence remains separately tied to the exact guarded deployment SHA, not inferred from a repository merge.

## 1.4 Current priority queue

| Order | Task | Priority | Status |
|---:|---|---|---|
| 1 | OFF-01 — Restrict Cache Storage to explicitly public content | P0 | DONE — automated |
| 2 | OFF-02 — Add cache-isolation, logout and offline regression tests | P1 | DONE — automated |
| 3 | OFF-03 — Harden offline navigation and service-worker lifecycle | P1 | DONE — automated |
| 4 | SEC-01 — Complete authenticated account lifecycle acceptance | P1 | DONE — automated — local Worker lifecycle/security acceptance merged in PR #205; required CI passed |
| 5 | SEC-02 — Activate production-only Google/GitHub OAuth | P1 | PARTIAL — project owner confirmed Google and GitHub OAuth both work in production on 22 November 2026. Remaining production acceptance is session refresh/logout and a subsequent guest-only journey; the secret values remain unread and are not independently validated. Track the durable acceptance record in [Issue #176](https://github.com/leenusdarnal/guitarlab/issues/176). Preview is removed; email/password/Resend remain out of scope. |
| 6 | CI-05 — Make browser-test dependencies lockfile-controlled | P1 | DONE — automated |
| 7 | UX-02 / UX-03 — Complete manual accessibility and physical-device acceptance | P1 | BLOCKED |
| 8 | QA-03 — Complete physical-device storage/offline/backup acceptance | P1 | BLOCKED |
| 9 | QA-01 / QA-02 — Complete real-audio and physical-browser validation | P1 | BLOCKED |
| 10 | QA-04 — Reconcile exact production SHA and rollback evidence | P1 | PARTIAL — production SHA `8887636c29adf652ee54a86283956a5ea503f5fd` is verified by guarded run #45050317202, including successful auth DB migration and production smoke tests; rollback rehearsal remains open |
| 11 | PERF-01 — Establish production bundle and Core Web Vitals baselines | P2 | PARTIAL — emitted assets/static route graphs, cold-cache transfer baseline and synthetic Playwright Event Timing capture are implemented on the local Wrangler preview. The first report exposed failed mobile/non-dashboard scenario selectors that were incorrectly labelled as captured; PR follow-up hardens scenario applicability and CI failure gating. Production-edge validation and field Core Web Vitals remain open |
| 12 | ARC-01 / ARC-02 — Split route components and consolidate shared UI patterns | P2 | OPEN |
| 12 | CSS-01 — Inventory Tailwind version, configuration and styling usage | P2 | DONE — read-only |
| 13 | CSS-02 — Review CSS ownership, hotspots and duplication candidates | P2 | DONE — automated review |
| 14 | CSS-03 — Define staged Tailwind/CSS modernisation plan | P2 | DONE — documented |
| 15 | CSS-04 — Implement approved, incremental CSS improvements | P2 | DONE — approved implementation tranche delivered in PRs #196–#198; no further route migration is justified without a new evidence-backed duplication or maintenance case |
| 16 | CSS-05 — Verify visual, accessibility and build regressions | P2 | IN PROGRESS — current merged CSS baseline and full automated CI/browser checks recorded; screenshot comparison and explicit manual visual acceptance remain open |
| 17 | OFF-04 — Physical-device offline acceptance (future follow-up) | P2 | DEFERRED — outside the current implementation sequence |
| 18 | CMS-01 — Curriculum Control Panel implementation and activation | P1 | PARTIAL — the in-app CMS shell, immutable draft/revision model, six-role authorization, revision-scoped reviewer assignment/decisions, candidate validation, guarded GitHub draft-PR proposal and exact post-merge reconciliation code are merged in PRs #259–#271. The formerly cited exact-main CI run #48222523000 was cancelled, so it cannot be used as successful post-merge verification. The current PR #316 baseline does pass exact-main CI #48732646873 and curriculum validation #48732647088, but re-run or verify the full CMS test suite on the latest main baseline before closing this item. Production GitHub App credentials, CURRICULUM_CMS_DB production provisioning/binding/remote migration and authorized production deployment remain separately gated. No second Worker or auth database is permitted. |
| 20 | IR-01 — Complete instructor-facing curriculum review workspace | P1 | PARTIAL — PRs #250–#255 deliver the protected read-only queue, isolated append-only review storage foundation, revision fingerprint/rubric domain, authenticated review APIs and reviewer-owned history privacy endpoint. The lesson page still presents a read-only rubric preview; full rubric submission, overall decision controls, API-backed coverage/history and browser/accessibility acceptance remain open. Keep this separate from CMS editorial review. See [Instructor Curriculum Review Program](INSTRUCTOR_CURRICULUM_REVIEW_PROGRAM.md). Production INSTRUCTOR_REVIEW_DB provisioning/binding, remote migration and deployment remain separately gated. |
| 21 | UX-10 — Correct homepage Start learning contrast and verify responsive visual/accessibility acceptance | P1 | PARTIAL — source fix merged in [PR #320](https://github.com/leenusdarnal/guitarlab/pull/320), exact-main baseline `0dee321992e45906c65224c281c2b2ba8bb39080`, and exact-main CI [#48766357800](https://github.com/leenusdarnal/guitarlab/actions/runs/48766357800) passed all three jobs. Guarded production deployment [#48774242927](https://github.com/leenusdarnal/guitarlab/actions/runs/48774242927) deployed that exact SHA, applied production auth DB migrations, passed route/security-header smoke tests and preserved deployment evidence artifact ID `16518450191`. Live browser QA verified desktop 1512×770 and mobile 390×844; no mobile horizontal overflow; CTA contrast 6.48:1 light and 8.82:1 dark; `/learn`, `/practice`, `/tools/tuner` and `/settings/data` rendered successfully. The clean browser session had no learner progress, so the CTA displayed “Start learning”; the “Continue lesson” state was not forced. Manual keyboard, screen-reader, 200% zoom, detailed focus/hover/active/disabled states and physical-device acceptance remain open. Preserve existing semantic tokens; no new palette. See [Learner Experience Audit](LEARNER_EXPERIENCE_AUDIT_2026-12-11.md). | PR #320 source diff; exact-main CI #48766357800; guarded deployment run #48774242927 and artifact 16518450191; live browser QA 11 December 2026 |
| 22 | UX-11 — Harmonise learner navigation labels and mobile lesson navigation | P2 | PARTIAL — implementation merged in [PR #325](https://github.com/leenusdarnal/guitarlab/pull/325) at `5408b1af6670a0582aad69fa3067dd726bb1636a`; exact-merge-SHA main CI [#48831748111](https://github.com/leenusdarnal/guitarlab/actions/runs/48831748111) passed all three required jobs. Desktop labels now match mobile (`Learn`, `Progress`); lesson-section navigation now has a small-screen swipe/scroll hint, accessible description, keyboard-focusable region and visible focus outline. Routes, lesson IDs, curriculum, mastery semantics and layout patterns are unchanged. Manual 320px/390px and real desktop visual review, keyboard-only and screen-reader acceptance remain open. | PR #325 source diff and exact-main CI #48831748111; manual acceptance still pending |
| 23 | UX-12 — Make the first lesson and practice entry feel guided and beginner-safe | P2 | PARTIAL — the six-item open-string pitch check now follows the authored teaching sequence in Review and is labelled optional/non-blocking; the copy states it does not determine lesson completion. Practice Studio now gives one plain-language sequence: choose a task, start the timer, note what you notice and choose a next step. Automated browser assertions protect placement, optional status, 15px instructional/list copy, control readability and introductory copy. Five learner think-aloud sessions and novice comprehension validation remain outstanding; no usability result is claimed. | PR #333 follow-up source changes in `src/routes/learn/[lessonId]/+page.svelte`, `src/lib/components/assessments/StandardTuningAssessment.svelte` and `src/routes/practice/+page.svelte`; browser regression assertions in `scripts/accessibility-browser-acceptance.mjs` and `scripts/browser-acceptance.mjs`; exact-head CI required |
| 24 | UX-13 — Add a plain-language level map over the existing curriculum | P2 | OPEN — the reference site’s five learner levels provide a useful orientation model, while the canonical app has 152 searchable lessons across Year 1, Year 2 and specialist routes. Map any five-level labels to existing lessons only after curriculum-owner review; do not replace the canonical route structure, change stable IDs or infer mastery from a level label. | Comparative learning-pattern review, 11 Dec 2026; [Learner Experience Audit](LEARNER_EXPERIENCE_AUDIT_2026-12-11.md) |
| 25 | UX-14 — Make the Repertoire empty state and song-practice guidance more actionable | P2 | PARTIAL — implemented in PR #333: neutral example project structure, a four-step rights-safe short-passage practice guide, and an explicit boundary that Repertoire stores learner notes/external links but does not import, stream, store or display third-party audio, tabs, scores or lyrics. Browser acceptance covers the guide and rights boundary; CI passed on `5214625766247b4cc44766c2d516563dc19b494a` before this UX-12 follow-up. Manual learner comprehension and authenticated rendered acceptance remain open. | PR #333 source in `src/routes/repertoire/+page.svelte`; browser assertions in `scripts/browser-acceptance.mjs` and `scripts/accessibility-browser-acceptance.mjs`; exact-head CI run [#53240624749](https://github.com/leenusdarnal/guitarlab/actions/runs/53240624749) |
| 19 | CI-12 — Diagnose lesson-presentation reload timeout | P1 | PARTIAL — the original 9 December timeout is tied to historical SHA `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886` (Issue #297). PRs #298–#300 added reload-state diagnostics, an explicit client hydration-ready/load-state signal, and onboarding hydration gating so storage failures or readiness races are identified instead of being reported as an opaque selector timeout. Their exact merge-SHA GuitarLab CI runs #48303833737, #48352444715 and #48359191223 passed. The PR #316 curriculum-content baseline `5305226d7f9c8d31f8c303238f628793788a277b` passed full CI #48732646873 and curriculum validation #48732647088. PR #317 then advanced current main to `9c4eee4666e5524bee6bb73e47fd22c801913d22`, whose full GuitarLab CI [#48734823272](https://github.com/leenusdarnal/guitarlab/actions/runs/48734823272) passed. Issue #297's description has been reconciled to reflect the historical failure and follow-up fixes; keep CI-12 PARTIAL until a focused targeted regression confirmation is recorded. Do not describe the historical timeout as a current failing main CI run. |

---

## 2. Offline, service worker and data privacy

**Goal:** preserve useful local-first offline learning without ever replaying or storing private account/session content as a public app page.

| ID | Priority | Status | Finding / required outcome | Evidence / dependency |
|---|---|---|---|---|
| OFF-01 | P0 | **DONE — automated** | PR #193 completes the server-side public-only response boundary: authenticated/private routes and every response setting `Set-Cookie` receive `Cache-Control: private, no-store`, and the public cache marker is removed. The service worker only stores validated public navigations. | [PR #193](https://github.com/leenusdarnal/guitarlab/pull/193); [CI run #44509897385](https://github.com/leenusdarnal/guitarlab/actions/runs/44509897385) |
| OFF-02 | P1 | **DONE — automated** | Unit and browser regression coverage verifies cookie-setting response policy, private route families, no private cache reads/replay, successful public-page caching, network-first navigation, transient 5xx public-cache fallback, 404 preservation and explicit offline fallback for unvisited pages. Browser offline tests stop the loopback Worker so they exercise an actual network failure rather than Playwright's offline emulation alone. | [PR #193](https://github.com/leenusdarnal/guitarlab/pull/193); [CI run #44509897385](https://github.com/leenusdarnal/guitarlab/actions/runs/44509897385) |
| OFF-03 | P1 | **DONE — automated** | Navigation hardening, failed-install cache rollback, read/write failure coverage and real multi-tab update/waiting/activation acceptance are merged. Required CI passed on PR #195. | [PR #193](https://github.com/leenusdarnal/guitarlab/pull/193); [PR #195](https://github.com/leenusdarnal/guitarlab/pull/195); [CI run #44522527995](https://github.com/leenusdarnal/guitarlab/actions/runs/44522527995). Physical-device testing remains separate under OFF-04 |
| OFF-04 | P2 | **DEFERRED** | Future physical-device acceptance, deliberately deferred on 19 November 2026 and not a blocker for the current implementation sequence. On real iOS Safari and Android Chrome: visit a public lesson online, activate the worker, go offline, reopen the visited lesson, verify an unvisited page gets an accessible fallback, restore connectivity and repeat in portrait/landscape. | Reopen when physical-device testing is scheduled; follow [MANUAL_ACCEPTANCE.md](MANUAL_ACCEPTANCE.md); Issues #9/#10/#18 |
| OFF-05 | P3 | **DEFERRED** | Decide and implement full PWA installability and learner-selected offline curriculum packs, including storage quota messaging and explicit download/remove controls. Do not silently precache the entire curriculum. | M9 in [ROADMAP.md](ROADMAP.md) |

### OFF-01 acceptance checklist

**Implemented and merged:** [PR #186](https://github.com/leenusdarnal/guitarlab/pull/186) enforces the public-only page-cache boundary and passed final required CI, including browser acceptance, on merged commit `2a1e50cd0d91ddabe941deeb6c480b7521940046`. This establishes automated coverage, not physical-device acceptance; OFF-04 remains a separately tracked future task and should be resumed when physical-device testing is scheduled.


- [ ] Cache only an explicit allowlist of public app assets and public curriculum pages, or require an explicit public cache directive in addition to an allowlist.
- [ ] Do not rely on the absence of `Set-Cookie` as the privacy boundary.
- [ ] Mark authenticated account HTML and sensitive authentication responses `Cache-Control: private, no-store`.
- [ ] Exclude account, sign-in, sign-up, verification, password-reset, session and all API/private routes from runtime page caching.
- [ ] Exclude responses that vary by credentials/cookies or otherwise contain user-specific data.
- [ ] Keep non-GET and cross-origin requests out of Cache Storage.
- [ ] Confirm only public lesson content and static app assets are cacheable.
- [ ] Preserve the bounded page-cache policy and remove stale GuitarLab cache versions safely.

### OFF-02 regression checklist

- [ ] Public lesson response is cached and can be reopened offline.
- [ ] Authenticated account response is not present in any Cache Storage entry.
- [ ] A signed-in learner goes offline and cannot receive a previously cached account page through the service worker.
- [ ] After logout, offline navigation does not replay the prior account page or authenticated HTML.
- [ ] Login, registration, verification and password-reset responses are never cached.
- [ ] API, private/no-store, credential-varying, cross-origin and non-GET traffic is not cached.
- [ ] Offline fallback is accessible, identifies the offline state and offers a clear retry/reconnect path.
- [ ] A cache quota/write failure does not break an otherwise successful online navigation.
- [ ] Service-worker update/activation removes only stale GuitarLab-owned caches and works with multiple open tabs.

**Security note:** the OFF-01/OFF-02 privacy boundary and regression coverage are automated and merged. Physical-device offline acceptance has not been performed; it is deliberately deferred under OFF-04. Do not describe offline behaviour as physically device-verified until that future acceptance is recorded.

---

## 3. UX, accessibility and responsive usability

**Goal:** make learning actions easy to find and operate with keyboard, touch, zoom and assistive technologies, including while the learner is holding a guitar.

| ID | Priority | Status | Finding / required outcome | Evidence / dependency |
|---|---|---|---|---|
| UX-01 | P1 | **PARTIAL** | Automated coverage verifies search, route/duration filtering, direct lesson links, no-result recovery and stable catalogue ordering. Search-field Clear removes only the query and preserves independent filters; Clear filters remains the full reset. This implementation and its browser regression merged in PR #333 at `df29e4d66911392d53ded8db6453010dfef7b7e6`; exact-main CI [#53310007103](https://github.com/leenusdarnal/guitarlab/actions/runs/53310007103) passed. Manual verification across all 152 lessons/six paths, search topics and real-browser usability remains open. | `scripts/curriculum-browser-acceptance.mjs`, PR #333 and exact-main CI #53310007103; manual catalogue/usability acceptance remains open |
| UX-02 | P1 | **BLOCKED** | Automated focus coverage verifies that skip navigation moves to the main landmark and that the destination exposes a visible 3px indicator. The source and regression merged in PR #333 at `df29e4d66911392d53ded8db6453010dfef7b7e6`; exact-main CI [#53310007103](https://github.com/leenusdarnal/guitarlab/actions/runs/53310007103) passed. Complete keyboard-only task walks, route-change focus, actual 200% browser zoom and screen-reader acceptance on real browsers/devices. | Main-landmark focus styling and regression in PR #333; keyboard, zoom and VoiceOver/TalkBack evidence remains outstanding |
| UX-03 | P1 | **BLOCKED** | Lesson progress, checkpoint and completion controls retain their 44px minimum. Exact-main CI #53335648395 exposed the Dashboard breadcrumb at 61.5×19.5px on `/learn/y1-w03-lesson` at 320px in light theme. PR #337 corrected lesson breadcrumb links to inline-flex with a 24px minimum height and added a rendered assertion across all lesson routes, both themes and 320px. The correction passed all required jobs in exact-head CI [#53340160701](https://github.com/leenusdarnal/guitarlab/actions/runs/53340160701) on `e995d48fb745311253dae6944d4d27bf26a3f670`, then merged to main as `d57416c38c58c16372bd1235b4ddc666af332f0f`. Still required: physical-phone verification of the five-item mobile navigation, safe areas, notch/landscape/browser-chrome behaviour, one-handed reach and actual control hitboxes. | `src/routes/learn/[lessonId]/+page.svelte`; rendered assertion in `scripts/accessibility-browser-acceptance.mjs`; main failure #53335648395; merged correction PR #337; exact-head CI #53340160701 passed on `e995d48fb745311253dae6944d4d27bf26a3f670`. Physical-device evidence remains absent |
| UX-04 | P1 | **PARTIAL** | Today has a concise next-step heading and places the next-lesson card before optional planner/progress details on mobile. Fresh learners now receive the outcome-specific action “Start your first lesson”; returning learners receive “Continue this lesson”. The action remains a semantic link with a 44px minimum target. PR #338 adds browser assertions for the action label, lesson destination, mobile hitbox and keyboard-visible 3px focus at 390px; exact-head CI [#53341995304](https://github.com/leenusdarnal/guitarlab/actions/runs/53341995304) passed all required jobs on `30dbf750ab7a39b13d3175524811e567096fc5d5`, and PR #338 merged at `daa8b80845cd2bcd6610e1589f671612aa7e42c7`. Manual visual review and learner validation remain open. | `src/routes/+page.svelte`; regression in `scripts/browser-acceptance.mjs`; merged PR #338 and exact-head CI #53341995304. Manual learner acceptance remains open |
| UX-05 | P1 | **PARTIAL** | Practice Studio labels active practice time in visible and programmatic text, keeps per-second timer changes out of live announcements, and enforces 48px Pause/Resume/Finish controls plus 44px tuner/metronome links. Reload recovery, storage errors and wake-lock lifecycle have automated browser coverage. The session start form now precedes the advanced reusable-routine editor; the editor is a keyboard-operable disclosure collapsed by default and automatically opens for routine editing. PR #339 adds 390px rendered checks for order, disclosure state, 44px Start action and horizontal overflow. The initial PR #339 exact-head run #53346410911 exposed a browser acceptance timeout at the routine-editor Add exercise action; PR #339 now asserts native disclosure close/open behaviour before routine CRUD. The corrected exact-head run is pending. Physical-device reach, hidden/idle behaviour and full learner acceptance remain open. | `src/routes/practice/+page.svelte`; `scripts/browser-acceptance.mjs`; earlier lifecycle work in PR #333; hierarchy refinement in PR #339. Exact-head CI and manual device/learner acceptance pending |
| UX-06 | P1 | **PARTIAL** | Tool-route controls meet the 44px minimum with automated desktop/mobile geometry checks. The Year 1 Week 1 tuning visual maps string 1/high E through string 6/low E with hide/reveal pitch recall. PR #335 adds TAB and Em visual guides in Week 3 and is merged at `55d36140ce9a2195e6f766701fdcd71e11c5a4da`; its curriculum 1.0.20 release and immutable migration are on main. PR #336 adds canonical chord-box diagrams to Weeks 3, 4, 5, 6 and 9, merged at `ad60e28c46b07ff65eb2f32e682e91309ac0cf44`. PR #337 adds `describeStableNoteAnnouncement`: only confirmed note-on, note-change and note-off transitions create live-region copy; candidate and sustained-note frames remain silent. The helper and tracker integration tests passed exact-head CI [#53340160701](https://github.com/leenusdarnal/guitarlab/actions/runs/53340160701) on `e995d48fb745311253dae6944d4d27bf26a3f670`; PR #337 merged at `d57416c38c58c16372bd1235b4ddc666af332f0f`. Still open: physical touch/one-handed reach, manual VoiceOver/TalkBack, real microphone/audio and learner acceptance. | `src/lib/components/ChordDiagram.svelte`, `LessonChordGuide.svelte`, `src/lib/audio/stable-note-announcement.ts` and tests, `src/routes/tools/tuner/+page.svelte`, lesson integration and the browser regressions. PRs #335–#337 are merged. Manual/device acceptance remains open |
| UX-07 | P2 | **PARTIAL** | Existing global 44px button/form sizing, 3px focus indicators, theme tokens, reduced-motion and safe-area rules remain the shared foundation. Tools hub, Instructor lesson review and Control navigation/disclosure/role-confirmation targets are aligned to the 44px contract. Instructor lesson objectives, explanations, exercises, corrections and accessible alternatives now use 16px/1.75 reading styles instead of 14px/1.5, with a source regression assertion. Repertoire now has a rights-safe practice guide and explicit capability boundary; account avatar preview follows the validated URL being edited. A full computed-style sweep and measured shared-component consolidation remain open. | Source refinements and regressions in PR #333; browser checks cover learner routes, Tools hub and account source contract. Role-gated Control/Instructor visual and task acceptance remain open. |
| UX-08 | P2 | **PARTIAL** | Exact-head cold-cache Chromium route report [#53294574951](https://github.com/leenusdarnal/guitarlab/actions/runs/53294574951) on `5a483708bd216866b3b17b68e7313a5722e4b27e` measured CLS **0.000 across all 10 route/profile combinations**: Today, Learn, first lesson reader, Practice and Tools at desktop 1365×900 and mobile 390×844. LCP lab samples were 140–192ms desktop and 116–276ms mobile. Practice's final principle remained connected, visible and non-zero-sized. This follows the Today footer and lesson-format-note space-reservation fixes. Historical Practice CLS 0.109 desktop / 0.265 mobile remains recorded as regression evidence; the clean single run is not a repeatability, field-Web-Vitals or physical-device claim. Wider viewports, additional cold-cache repeats, field/device measurements and remaining error/recovery route sweep remain open. | `scripts/measure-route-transfers.mjs`, `scripts/route-transfer-report.mjs`, `scripts/route-transfer-report.test.mjs`, `src/routes/+page.svelte`, `src/routes/learn/[lessonId]/+page.svelte`, `scripts/browser-acceptance.mjs`, `scripts/curriculum-browser-acceptance.mjs`; [exact-head CI #53294574951](https://github.com/leenusdarnal/guitarlab/actions/runs/53294574951), [route-transfer artifact #18464267199](https://github.com/leenusdarnal/guitarlab/actions/runs/53294574951/artifacts/18464267199) |
| UX-09 | P1 | **OPEN** | Run five learner think-aloud tasks and record completion, time, taps, confusion and follow-up actions. | Requires participant/device access; no learner usability results are claimed |


### 2 January 2027 — UI/UX implementation and visual-learning reconciliation

- PR [#333](https://github.com/leenusdarnal/guitarlab/pull/333) merged at `df29e4d66911392d53ded8db6453010dfef7b7e6`. Its exact-head CI and exact-main CI passed (runs [#53308970039](https://github.com/leenusdarnal/guitarlab/actions/runs/53308970039) and [#53310007103](https://github.com/leenusdarnal/guitarlab/actions/runs/53310007103)).
- PR [#335](https://github.com/leenusdarnal/guitarlab/pull/335) merged at `55d36140ce9a2195e6f766701fdcd71e11c5a4da`. It delivers visual-learning guide foundations and curriculum release `1.0.20`, including immutable migration `0020_curriculum_release_1_0_20`.
- PR [#336](https://github.com/leenusdarnal/guitarlab/pull/336) merged at `ad60e28c46b07ff65eb2f32e682e91309ac0cf44`. It delivers reusable canonical chord diagrams and lesson mappings for Year 1 Weeks 3, 4, 5, 6 and 9, including keyboard active recall and text alternatives. Exact-head CI passed in run [#53325476264](https://github.com/leenusdarnal/guitarlab/actions/runs/53325476264).
- PR [#337](https://github.com/leenusdarnal/guitarlab/pull/337) is the sole active UI/UX implementation PR and remains draft. It combines stable tuner note-transition announcements with the lesson breadcrumb 24×24px target-size correction and rendered browser regression coverage across lesson routes, both themes and 320px viewport width. Exact-head CI [#53337915630](https://github.com/leenusdarnal/guitarlab/actions/runs/53337915630) passed all three required jobs on `66220562bd33d1d122d3f63c397104bbddc3be3c`. Because this tracker reconciliation creates a new source commit, rerun CI and require all jobs to pass on that new exact head before merge. Keep the PR draft while manual/device acceptance remains outstanding.
- UX-06 and UX-07 remain PARTIAL; UX-03 remains BLOCKED pending physical/device acceptance; exact-head automated browser verification passed in CI #53339063261. Physical touch/one-handed reach, keyboard-only task walks, actual 200% browser zoom, VoiceOver/TalkBack, real microphone/audio acceptance, role-authenticated Instructor/Control task acceptance and five learner think-aloud sessions remain outstanding. Automated browser coverage does not establish physical-device acceptance, WCAG conformance or learner usability.
### UX-02 / UX-03 acceptance checklist

- [ ] Test Today, Learn, one lesson, Practice, tuner, Tools and Data & backups using keyboard only.
- [ ] Confirm skip link reaches a focusable main-content target.
- [ ] Confirm focus remains visible and is not lost after save, menu close, modal/dialog action or route navigation.
- [ ] Confirm Escape closes the mobile More menu and returns focus to its trigger.
- [ ] Test actual 200% browser zoom; viewport-equivalent 640 CSS-pixel tests are useful automation but are not browser-zoom evidence.
- [ ] Test VoiceOver with iOS Safari for Today, Learn, a lesson, Practice and tuner.
- [ ] Test TalkBack with Android Chrome for the same core journeys.
- [ ] Test 320, 360, 390, 768 and 1280 CSS-pixel widths; verify no horizontal page overflow and no clipped focusable content.
- [ ] Test portrait and landscape, safe-area insets and mobile browser chrome on physical devices.
- [ ] Verify controls and navigation are reachable while holding a guitar; record touch-target issues rather than assuming 44px sizing alone proves usability.
- [ ] Verify dark and light themes for every tested route.
- [ ] Review icon-only controls in the browser accessibility tree; automated accessible-name checks do not replace human review.

### UX-04 / UX-05 remaining product checks

- [ ] Put the next useful learning action and today's plan first on the mobile Today screen.
- [ ] Ensure every task card, review row and apparent action has the correct link/button semantics and visible focus.
- [x] Keep correction/analytics subordinate to the primary practice action; the active-session controls appear before the longer exercise log and history.
- [x] Provide one concise explanation of the difference between activity, completion and skill mastery in the Practice Studio principle note.
- [x] Make tuner/metronome hand-off available without losing the active session; the links open a separate tab and leave the practice tab intact.
- [x] Label the active counter as “Active practice time”; keep per-second updates out of live announcements and enforce 48px session actions / 44px tool-link targets in browser assertions.
- [ ] Review wake-lock unsupported, denied, auto-released, hidden-tab and teardown states.
- [ ] Confirm elapsed wall-clock time or idle gaps are not counted as active practice evidence.
- [ ] Remove/rewrite stale tool disclaimers and labels that no longer describe the product.

### UX-06 / UX-07 remaining consistency checks

- [ ] Test fretboard/chord diagrams with keyboard and touch; preserve a useful textual equivalent.
- [ ] Verify high-frequency tuner updates remain visual and stable note/state changes are announced succinctly.
- [ ] Ensure microphone access is explicit, denial is recoverable and no audio is uploaded by default.
- [x] Audit learner-facing body copy so instructional content is not styled as small muted metadata; PR #231 applies the readability pass across the learner workspace and instrument-tool guidance.
- [ ] Finish shared semantic text/control tokens across routes and both themes.
- [ ] Extract shared buttons, fields, panels, banners, empty states and status messages incrementally.
- [ ] Measure CLS on Today and other large surfaces before deciding where skeletons are useful.

### UX-09 learner research tasks

Run these five tasks with representative learners using a physical device:

1. Start a 10-minute practice session.
2. Find and resume a lesson.
3. Find a lesson by topic.
4. Tune the guitar.
5. Start a 60 BPM metronome and back up progress.

Record device/browser, theme, task completion, time, taps, confusion points and observed accessibility barriers. Do not infer successful usability from source review or automated CI.

---

## 4. Performance and loading

**Goal:** establish measured performance baselines before optimizing; protect responsiveness on modest phones and slower networks.

| ID | Priority | Status | Finding / required outcome | Evidence / dependency |
|---|---|---|---|---|
| PERF-01 | P2 | **PARTIAL** | Publish a reproducible build-output baseline for all emitted JS/CSS assets and 18 SvelteKit route static graphs; establish cold-cache same-origin request/transfer measurements for representative high-value routes. Agree production bundle budgets only after production-edge transfer and Web Vitals measurements are collected. | [PRODUCTION_ASSET_BASELINE.md](PRODUCTION_ASSET_BASELINE.md); [PR #234](https://github.com/leenusdarnal/guitarlab/pull/234); [CI run #45119905770](https://github.com/leenusdarnal/guitarlab/actions/runs/45119905770); [CI run #45161981661 and route-transfer artifact](https://github.com/leenusdarnal/guitarlab/actions/runs/45161981661) |
| PERF-02 | P2 | **OPEN** | Measure LCP, INP and CLS for dashboard, Learn, lesson reader, Practice and Tools on desktop and mobile profiles. | No current production field/lab baseline established |
| PERF-03 | P2 | **OPEN** | Reduce eager loading of large lesson bodies and split oversized route modules by feature where this reduces measured cost. | Existing generated compact curriculum index is a completed optimization |
| PERF-04 | P2 | **OPEN** | Profile interaction latency and long tasks on lesson search, dashboard planning and interactive music tools; optimize only measured bottlenecks. | Modern Web Guidance performance references |
| PERF-05 | P2 | **OPEN** | Review hard document navigations used for internal destinations and use SvelteKit navigation where it preserves expected semantics and improves measured transitions. | Source review candidate; not yet measured as a defect |

### Performance acceptance checklist

- [x] Capture a reproducible production build-output baseline with total JS/CSS, per-asset gzip/Brotli sizes, largest emitted assets and 18 route static-import graphs; publish the report and CI artifact. This is not an observed network transfer.
- [x] Capture actual route requests and compressed transfer sizes with browser network traces under repeatable conditions: CI run #45161981661 measured five representative routes in fresh Chromium contexts at desktop/mobile viewport sizes against the local Wrangler Worker preview. This is a lab baseline, not a production-edge measurement.
- [ ] Set and document initial bundle budgets only after the build baseline and actual route-transfer measurements are compared.
- [ ] Capture LCP/INP/CLS for the five high-value journeys above under repeatable mobile and desktop conditions.
- [ ] Record test device profile, browser, viewport, network/CPU throttling and exact commit SHA.
- [ ] Inspect long tasks and INP interaction attribution before changing interaction code.
- [ ] Consider `web-vitals` attribution only after privacy and telemetry decisions are reviewed; do not send learner notes, account data, raw input or sensitive URL/query content to analytics.
- [ ] Treat Long Animation Frames data as optional diagnostic enhancement: support is not uniform across Safari and Firefox, and core functionality must not depend on it.
- [ ] Re-measure after each optimization and report the before/after result; do not claim a performance gain from source-size estimates alone.

**Completed optimization retained:** the dashboard uses a generated compact curriculum index instead of importing the entire Year 1 authored lesson body. The historical estimate of roughly 98% smaller raw source bytes describes that index comparison, not a measured 98% reduction in network transfer or JavaScript bundle size.

---

## 5. Architecture and frontend maintainability

**Goal:** improve change safety and consistency without replacing SvelteKit/Svelte 5 or weakening the local-first architecture.

| ID | Priority | Status | Finding / required outcome | Evidence / dependency |
|---|---|---|---|---|
| ARC-01 | P2 | **OPEN** | Split large route-level screens into feature components (Today dashboard, lesson reader, fretboard, chord library, Data & backups). | [OPTIMIZATION_ROADMAP.md](OPTIMIZATION_ROADMAP.md) |
| ARC-02 | P2 | **OPEN** | Consolidate repeated buttons, form fields, chips, panels, alerts, empty states and loading/error patterns into shared components where behaviour is genuinely shared. | UI audit and design direction |
| ARC-03 | P2 | **IN PROGRESS** | Centralise theme preference resolution, persistence and client-side state; remove duplicate theme application logic and OS-preference listeners between root layout and dashboard. PR #232 extracts a shared theme module/store while retaining the pre-hydration `app.html` bootstrap. | [PR #232](https://github.com/leenusdarnal/guitarlab/pull/232); CI pending on final PR head |
| ARC-04 | P2 | **OPEN** | Decompose oversized application orchestration and IndexedDB modules along use-case/repository boundaries, retaining framework-independent domain logic. | Architecture and optimization roadmaps |
| ARC-05 | P2 | **OPEN** | Document supported browsers and baseline policy for any newly adopted web platform feature; add fallbacks for features outside the supported baseline. | Modern Web Guidance; physical matrix in Section 7 |

### Architecture guardrails

- Keep the current SvelteKit/Svelte 5/TypeScript/Cloudflare Workers architecture.
- IndexedDB remains the primary local learner-data authority.
- Keep public curriculum separate from private learner data.
- Keep music calculations and learning-state rules framework-independent.
- Components depend on application/repository contracts, not directly on Drizzle or server-only bindings.
- Avoid introducing large dependencies when browser-native functionality or existing project components meet the need.
- Do not split files solely to reduce line count; make boundaries around coherent responsibilities and test them.

---

## 6. Security, authentication and account readiness

**Goal:** account sign-in remains optional and must not weaken guest/local learning or activate cloud learner-data storage prematurely.

| ID | Priority | Status | Finding / required outcome | Evidence / dependency |
|---|---|---|---|---|
| SEC-01 | P1 | **DONE — automated** | Local Better Auth lifecycle/security acceptance is covered against the HTTPS Wrangler Worker and isolated local AUTH_DB (PR #205). This verifies the auth foundation, not production OAuth configuration or provider callbacks. The supported account methods are Google and GitHub OAuth; email/password and transactional email are out of scope after PR #216. | [PR #203](https://github.com/leenusdarnal/guitarlab/pull/203); [PR #204](https://github.com/leenusdarnal/guitarlab/pull/204); [PR #205](https://github.com/leenusdarnal/guitarlab/pull/205); [CI run #44669861146](https://github.com/leenusdarnal/guitarlab/actions/runs/44669861146); [AUTHENTICATION_SETUP.md](AUTHENTICATION_SETUP.md) |
| SEC-02 | P1 | **PARTIAL — production acceptance** | Read-only Cloudflare inspection confirms the dedicated production `AUTH_DB`, five expected auth tables and applied initial migration; expected Better Auth/Google/GitHub binding names are present, but secret values were not read. The project owner confirmed successful Google and GitHub production sign-in on 22 November 2026; this is owner-reported interactive acceptance, not an independently attached callback/state/session trace. Production session refresh/logout, profile retrieval/update and a subsequent guest-only journey remain open. Keep endpoints fail-closed when schema/provider configuration is incomplete, and preserve the separation of local IndexedDB learner records from account identity. Preview is removed; email/password, Resend and `AUTH_FROM_EMAIL` are out of scope. | [AUTHENTICATION_SETUP.md](AUTHENTICATION_SETUP.md) |
| SEC-03 | P1 | **DONE — automated (local Worker)** | Local security acceptance verifies untrusted-Origin rejection, rate limiting, session lifecycle/revocation, secure HTTPS cookie attributes, sensitive diagnostic redaction and accessibility of the auth routes. Historical credential-flow test evidence does not make email/password, verification email or password reset supported product features. Production HTTPS/CSP/privacy verification remains a separate SEC-05 gate. | [PR #203](https://github.com/leenusdarnal/guitarlab/pull/203); [PR #204](https://github.com/leenusdarnal/guitarlab/pull/204); [PR #205](https://github.com/leenusdarnal/guitarlab/pull/205); [CI run #44669861146](https://github.com/leenusdarnal/guitarlab/actions/runs/44669861146) |
| SEC-04 | P1 | **DEFERRED** | Keep cloud learner-data sync disabled until account ownership enforcement, export/deletion, idempotency, conflict handling and recovery are separately implemented and tested. | Architecture and authentication decision |
| SEC-05 | P1 | **PARTIAL** | Verify CSP and security headers on the actual deployed environment and complete a production privacy/configuration review. Consider CSP reporting/violation monitoring only with a privacy-safe endpoint and reviewed data handling. | Local Worker header/CSP assertions pass; deployed-environment review remains open |
| PROF-01 | P1 | **DONE — automated** | PR #219 delivers editable OAuth account display name and allowlisted avatar, read-only provider-managed email, session details/sign-out, and an editable guest-accessible local learner profile. Issue #218 is closed; sign-in/out preserves local learner data, with no account attachment or cloud sync. | [PR #219](https://github.com/leenusdarnal/guitarlab/pull/219); [Issue #218](https://github.com/leenusdarnal/guitarlab/issues/218) |
| SEC-06 | P2 | **OPEN** | Complete the dependency, external-origin and content/licence register; review optional integrations before adoption. | M9 release checklist; preserve copyright/provenance decisions |

### SEC-01 / SEC-03 local acceptance and SEC-02 production OAuth gates

- [x] Local HTTPS Worker auth lifecycle/security foundation and auth-route accessibility coverage are automated (PR #205; CI run #44669861146). These tests include legacy email/password flows and do not imply that email/password is a supported production sign-in method.
- [x] Confirm the production origin and stage it as BETTER_AUTH_URL in the production Wrangler config (PR #206).
- [x] Create and document a dedicated production auth D1 database, isolated from learner data and unrelated databases.
- [x] Confirm the production AUTH_DB binding is active and the five expected auth tables exist; D1 records `0001_auth_tables.sql` as applied (read-only Cloudflare check, 22 November 2026). The D1 REST metadata reported `num_tables: 0` even though a direct `sqlite_master` query returned the auth tables; do not use the metadata count as the schema assertion. This audit did not run or alter migrations and does not claim a full remote migration-plan dry run.
- [x] Confirm the production Worker has bindings named `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`; their values were not read and provider validity is not established. The account exposes the expected names, not proof that secret values are correct.
- [x] Read-only deployment inspection on 22 November 2026 confirmed `guitarlab` deployment `b743ccaf-5850-440f-8ed1-31466f1cbb32` routes 100% traffic to version `ae75036a-a2ef-4856-8962-4114f805199e` (version 9; created 21 November 2026 18:19:25Z). Cloudflare version metadata still has no source-SHA tag/message, so the live version cannot yet be reconciled to `main`.
- [ ] Direct production HTTP probes from the connected Cloudflare execution environment returned 403 for `/`, `/api/auth/get-session` and an OPTIONS probe of `/api/auth/sign-in/social`; this is not sufficient to establish app availability or OAuth behaviour. Retest from a normal browser and record the actual responses; do not count the 403 probe as a passed smoke test.
- [x] Project owner confirmed successful Google and GitHub production sign-in (22 November 2026). This is owner-reported interactive acceptance; an independent callback/state/session trace is not attached here.
- [ ] Verify production session refresh, logout and a subsequent guest-only journey.
- [ ] Verify account endpoints remain fail-closed if the schema, secret or provider configuration is incomplete.
- [ ] Keep local IndexedDB learner records separate from account creation; no silent migration or upload.
- [x] Historical production deployment record: source commit `b88aff7f30c0ce12f08462aa98c3fd86037a7939`, guarded run [#45013807502](https://github.com/leenusdarnal/guitarlab/actions/runs/45013807502), retained artifact `guitarlab-production-deployment-b88aff7f30c0ce12f08462aa98c3fd86037a7939`. This record is superseded as the latest confirmed deployment by QA-04's later guarded run #45050317202 for source SHA `8887636c29adf652ee54a86283956a5ea503f5fd`; neither proves current main is deployed.
- [ ] Perform a rollback rehearsal to the traceable prior Worker version only after confirming D1/schema compatibility; record the target and outcome. The previous version is a candidate, not a rehearsal.

### SEC-04 non-negotiable sync gates

- [ ] Server-side ownership checks on every user-owned record/use case.
- [ ] Account export and deletion flow, including identity/session deletion and a documented retention policy.
- [ ] Stable operation IDs, idempotent writes and bounded sync batches.
- [ ] Type-specific conflict resolution; no blanket last-write-wins.
- [ ] Recovery tests for partial upload, retries, duplicate operations and deleted accounts.
- [ ] Explicit opt-in and user-visible explanation before any local learner data is uploaded.
- [ ] Independent review and release approval before enabling cloud sync.

---

## 7. Device, browser, audio and release evidence

**Goal:** keep automated regression coverage and real-world acceptance distinct. Synthetic fixtures and mocked permissions do not count as hardware evidence.

### 7.1 Physical browser/device matrix

| Platform | Required coverage | Status | Evidence |
|---|---|---|---|
| Desktop Windows | Keyboard, 200% zoom, reader/practice flows, storage and backup | **Not run** | Record exact OS/browser versions |
| Desktop macOS | Keyboard, VoiceOver where applicable, storage and backup | **Not run** | Record exact OS/browser versions |
| Desktop Linux | Keyboard, responsive layout, storage and backup | **Not run** | Record exact OS/browser versions |
| iOS Safari | VoiceOver, offline restart, safe areas, storage, backup/restore, microphone lifecycle | **Not run** | Physical device and exact iOS/Safari versions required |
| Android Chrome | TalkBack, offline restart, safe areas, storage, backup/restore, microphone lifecycle | **Not run** | Physical device and exact Android/Chrome versions required |

### 7.2 Audio and real-guitar evidence

| ID | Priority | Status | Required evidence |
|---|---|---|---|
| QA-01 | P1 | **BLOCKED** | Consent-backed, private real-guitar corpus with ground truth and per-string/capture/noise/phase breakdowns; detection coverage, median/P95 cents error, false-note rate and onset latency where ground truth exists. |
| QA-02 | P1 | **BLOCKED** | Physical microphone validation for permission grant/denial, missing device, device removal, track-ended, hidden tab, navigation, stop and resource teardown across supported browsers. |

Related tracking: [Issue #89](https://github.com/leenusdarnal/guitarlab/issues/89) remains open. Keep recordings, manifests, identifying device details and consent records private. Publish only reviewed aggregate metrics. Synthetic WAVs and mocked Chromium microphone permissions are automated regression evidence, not real-guitar accuracy or physical-browser compatibility.

### 7.3 Storage and recovery evidence

| ID | Priority | Status | Required evidence |
|---|---|---|---|
| QA-03 | P1 | **BLOCKED** | Existing profile reload/reopen, IndexedDB upgrade, offline restart, export, restore preview/cancel/replacement, reset cancel/confirm and storage persistence UX on physical desktop/iOS/Android devices. |

Related tracking: [Issue #9](https://github.com/leenusdarnal/guitarlab/issues/9) and [Issue #10](https://github.com/leenusdarnal/guitarlab/issues/10) remain open. Automated Chromium migration/rollback and backup/restore coverage does not close the physical-device gate. Use synthetic learner data only. Follow [MANUAL_ACCEPTANCE.md](MANUAL_ACCEPTANCE.md).

### 7.4 Production and CI release evidence

| ID | Priority | Status | Required evidence |
|---|---|---|---|
| QA-04 | P1 | **PARTIAL — latest confirmed deployment is behind current main; rollback rehearsal pending** | Latest confirmed guarded production deployment remains run [#45050317202](https://github.com/leenusdarnal/guitarlab/actions/runs/45050317202) for source SHA `8887636c29adf652ee54a86283956a5ea503f5fd`; it applied pending auth DB migrations, passed production route/security-header smoke tests and retained its deployment artifact. This is historical deployment evidence, not proof that current `main` (`9c4eee4666e5524bee6bb73e47fd22c801913d22`, merged 11 December 2026 through PR #317; exact-main GuitarLab CI #48734823272 passed) is deployed. PR #339 adds a proposed automatic `push`-to-`main` production workflow that waits for the exact merge SHA's application/curriculum and Node.js 26 checks before deploying, then runs production route/security-header smoke tests and preserves deployment evidence. CI and production workflow concurrency use `queue: max` so pending main validations/deployments are queued rather than replaced by a later merge (up to GitHub's 100-run concurrency queue limit). This automation is not active on `main` until PR #339 merges; its first post-merge production run and Cloudflare environment-secret verification remain outstanding. Prior Worker version 8 `489c893b-d9de-4d35-a7a9-7c39ba7c8e55` remains a traceable rollback candidate via run [#44922598465](https://github.com/leenusdarnal/guitarlab/actions/runs/44922598465), mapped to source SHA `adf416a96a2e4a8bc511b22ddf9520a51c4b9d55`; actual rollback rehearsal remains open. Cloudflare rollback does not revert D1 data or other connected resources, so check schema compatibility before use ([Cloudflare rollback behavior](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)). |
| QA-05 | P2 | **OPEN** | Complete the controlled CI failure-injection and recovery rehearsal (see CI-01/CI-02 and [CI failure recovery runbook](CI_FAILURE_RECOVERY.md)); record the actual workflow run URLs. A currently green CI run does not prove this rehearsal has been completed. |
| QA-06 | P1 | **OPEN** | Complete the umbrella M9 privacy, security, accessibility, offline, performance and release review; close only when all required P1 evidence is recorded. |

Related issue: [#18](https://github.com/leenusdarnal/guitarlab/issues/18) remains the open M9 umbrella record; QA-06 and all linked acceptance gates below determine closure. Issue [#5](https://github.com/leenusdarnal/guitarlab/issues/5) was closed on 22 November 2026 after the controlled failure-injection and recovery rehearsal passed; see [failure run #45000421222](https://github.com/leenusdarnal/guitarlab/actions/runs/45000421222) and [recovery run #45000477504](https://github.com/leenusdarnal/guitarlab/actions/runs/45000477504). CI-01 and CI-02 still have their separate, more specific fault-injection acceptance items below.

### 7.5 Evidence record template

For each manual run, add a dated entry here or link to a private evidence location containing:

| Field | Required value |
|---|---|
| Task ID | One ID from this tracker |
| Date/time and timezone | Exact run timestamp |
| Commit SHA | Exact tested source |
| Environment | Preview/production/local; never store credentials |
| Device and OS | Exact device class and OS version |
| Browser and version | Exact browser/version |
| Viewport/theme | CSS dimensions, orientation, dark/light |
| Assistive technology | Name and version, or not used |
| Steps and result | Reproducible steps and pass/fail/not-run |
| Defects | Issue/PR link, severity and reproduction |
| Reviewer | Person who performed/reviewed the test |

Never record account credentials, session tokens, personal learner data, private recordings or identifying corpus manifests in this public repository.

---

## 8. CI reliability and developer workflow

**Goal:** keep required CI representative, diagnosable and reproducible without weakening application, security, accessibility, type, migration or browser checks.

| ID | Priority | Status | Work item / current evidence | Acceptance |
|---|---|---|---|---|
| CI-01 | P1 | **PARTIAL** | Independent validation steps now continue after unrelated sibling failures when dependency installation succeeded. | Inject a controlled formatting/lint failure and prove independent checks still report their results; dependent steps must skip safely. |
| CI-02 | P1 | **PARTIAL** | Migration drift detection checks tracked and untracked changes under `drizzle/migrations` after generation/finalization. | Inject an uncommitted generated migration and prove CI fails with changed-path diagnostics; clean committed migrations must pass. |
| CI-03 | P2 | **DONE — automated** | npm cache is enabled for the Node 22 and Node 26 dependency-install jobs and keyed to the lockfile. | Keep `npm ci` reproducible; cache is only a package-download optimization. |
| CI-04 | P2 | **OPEN** | Formatting validation still uses a changed-file allowlist; Svelte route formatting has not been brought into a clean repository-wide baseline. | Inventory managed file types, clean existing debt deliberately, and broaden formatting without auto-modifying code in CI. |
| CI-05 | P1 | **DONE — automated** | Playwright 1.56.1 and axe-core 4.14.0 are exact development dependencies resolved by `package-lock.json`; CI now runs a clean `npm ci` and verifies both packages with `npm ls` without a second install. | [PR #190](https://github.com/leenusdarnal/guitarlab/pull/190); [CI run #44469593267](https://github.com/leenusdarnal/guitarlab/actions/runs/44469593267) passed all three required jobs, including all browser and accessibility suites. |
| CI-06 | P2 | **DONE — automated** | PR #208 migrated the accessibility suite; PR #211 migrated the remaining 77 navigation waits across the general browser, music-tools and curriculum suites to `domcontentloaded` with route-specific readiness assertions. The suites explicitly wait for IndexedDB-backed onboarding profile hydration, backup storage-status initialization, service-worker readiness and offline behavior. The auth lifecycle browser test now distinguishes successful sign-in from intentionally rejected credentials and waits for observable route state rather than Playwright's navigation/load event. All required CI jobs passed on final PR head `4b48801d88894fe31b0c10049649019ec381fa1e`. | Preserve explicit offline/service-worker assertions; avoid using network quiet or implicit load events as application-readiness proxies. | [PR #208](https://github.com/leenusdarnal/guitarlab/pull/208); [PR #211](https://github.com/leenusdarnal/guitarlab/pull/211); [CI run #44763924302](https://github.com/leenusdarnal/guitarlab/actions/runs/44763924302). |
| CI-07 | P3 | **DEFERRED** | A pinned Playwright container already provides matching browser binaries and OS dependencies; an additional browser-binary cache is currently redundant. | Reconsider only if measurements show container/image startup is a material bottleneck. |
| CI-08 | P2 | **PARTIAL** | PR implements a failure-only, three-day artifact for the authentication browser suite's redacted diagnostic output and the Cloudflare Worker smoke-test log. Authentication diagnostics redact generated emails, passwords, cookies and one-time tokens. Browser traces/screenshots and general browser-suite logs are deliberately excluded because the suites exercise local learner records and authenticated state; broader capture needs a privacy-safe fixture/redaction design first. | Verify the failure artifact on a controlled disposable failure; then assess a privacy-safe trace/screenshot harness before expanding capture. |
| CI-09 | P1 | **DONE — automated** | Dependency audits distinguish complete reports from registry/incomplete-report failures; high/critical production advisories block, while development-toolchain advisories are reported. | Preserve fail-closed behaviour when the audit report is missing/incomplete; never turn a network/provider error into a passing security result. |
| CI-10 | P2 | **PARTIAL** | Job-level timeouts and bounded audit commands exist (45-minute application job, 15-minute Node 26 job, 120-second audit commands). | Measure workflow duration and step-level hangs; set evidence-based per-step bounds without causing premature cancellation. |
| CI-11 | P3 | **OPEN** | Type/Svelte checks, unit tests and production build run in both main validation and Node 26 compatibility jobs. | Review the deliberate duplication after measuring runtime; retain compatibility coverage and clear failure attribution. |
| CI-12 | P1 | **PARTIAL** | The original failure was on historical merge SHA `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886` (run #48296152028). PRs #298–#300 added reload-state diagnostics, explicit client hydration-ready/load-state signalling and onboarding hydration gating; exact merge-SHA CI runs #48303833737, #48352444715 and #48359191223 passed. PR #316's source baseline passed full CI #48732646873 and curriculum validation #48732647088; current main after PR #317 (`9c4eee4666e5524bee6bb73e47fd22c801913d22`) passed full GuitarLab CI #48734823272. The historical failure has not been observed in these later full runs, but the focused previously failing presentation/reload case still needs a recorded targeted confirmation. See [Issue #297](https://github.com/leenusdarnal/guitarlab/issues/297), whose description now distinguishes historical failure from remaining validation. | Run the focused persisted-presentation reload regression against current main, record exact SHA, case, rendered 11-section IDs/order and result. If it passes, close Issue #297 and mark CI-12 DONE — automated; if it fails, capture the failing state and fix the root cause without sleeps, skips or weakened assertions. |

### CI reliability acceptance checklist

- [ ] Run a controlled failure-injection case for CI-01 and record the workflow run URL, SHA and expected failed step.
- [ ] Run a migration-drift injection for CI-02 in a disposable branch/worktree and record the expected failure; never alter a real release migration to manufacture the result.
- [x] Confirm the current Node 22/npm cache and Node 26/npm cache are configured in `.github/workflows/ci.yml`.
- [x] Move Playwright and axe-core to lockfile-controlled development dependencies; [PR #190](https://github.com/leenusdarnal/guitarlab/pull/190) is merged and required CI passed on the final PR head.
- [x] Replace browser-suite `networkidle` navigation waits with `domcontentloaded` plus route-specific application, service-worker and offline assertions; verify the full browser CI matrix on the implementation PR.
- [x] Preserve the currently safe failure diagnostics (redacted auth output and Worker smoke-test log) as a failure-only, three-day artifact; browser traces/screenshots remain excluded pending a privacy-safe harness.
- [x] Confirm incomplete or unavailable npm audit reports fail rather than pass silently.
- [ ] Measure workflow duration before changing job/step timeout values.
- [ ] Review duplicate validation work while retaining Node.js compatibility checks.

**Current CI evidence:** main CI [run #44783678807](https://github.com/leenusdarnal/guitarlab/actions/runs/44783678807) completed successfully on exact main SHA `0cefe5722cca1f27391ff968f150f67824b05326` after PR #212 merged. CI-05 verification is recorded on PR #190's final head by [run #44469593267](https://github.com/leenusdarnal/guitarlab/actions/runs/44469593267). Green normal CI does not prove CI-01/CI-02 fault-injection cases or QA-05 controlled failure/recovery rehearsal have been run.

**Change-control guardrails:** do not weaken branch-protection contexts, disable validation, format files automatically in CI, or run production deployment as part of a reliability experiment. Distinguish product/code failures, repo hygiene, dependency/security findings and runner/network failures.

---

## 9. GitHub issue reconciliation

**Issue-state spot-check:** 11 December 2026. All six currently open issues (#9, #10, #18, #89, #176 and #297) were rechecked on GitHub; closed issue references retain their historical outcomes. Physical/manual acceptance remains open until evidence is recorded. This table covers the currently open engineering-quality issues in this repository; manual/device-dependent gates remain open until the evidence is recorded.

| Issue | Live state | Current reconciliation / next action |
|---|---|---|
| [#5 — CI quality gates](https://github.com/leenusdarnal/guitarlab/issues/5) | Closed | The controlled rehearsal completed on 22 November 2026: expected failure in [run #45000421222](https://github.com/leenusdarnal/guitarlab/actions/runs/45000421222) and clean recovery in [run #45000477504](https://github.com/leenusdarnal/guitarlab/actions/runs/45000477504). Separate CI-01/CI-02 fault-injection acceptance remains open. |
| [#9 — IndexedDB/local learner profile](https://github.com/leenusdarnal/guitarlab/issues/9) | Open | Automated profile, migration, persistence and failure-feedback coverage exists. Physical desktop/mobile upgrade, reload and offline-restart checks remain; use the local trusted-HTTPS runbook rather than a Preview Worker. |
| [#10 — backup/restore/reset](https://github.com/leenusdarnal/guitarlab/issues/10) | Open | Automated export/restore validation, rejection, transactional rollback and reset checks exist. Physical desktop/mobile file-picker, restore-cancel and reset-confirmation acceptance remains. |
| [#18 — release hardening](https://github.com/leenusdarnal/guitarlab/issues/18) | Open | Umbrella P1 release gate. Remaining work spans production OAuth and exact deployment/rollback evidence (SEC-02/QA-04), CSP/privacy review (SEC-05), physical accessibility/storage/audio acceptance, performance and dependency/licence review. |
| [#297 — persisted lesson-presentation reload regression](https://github.com/leenusdarnal/guitarlab/issues/297) | Open — targeted validation pending | The 9 December timeout on SHA `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886` is historical. PRs #298–#300 added diagnostics/readiness work; exact full CI passed on the PR #316 curriculum baseline and current main after PR #317. Confirm the focused persisted-presentation reload regression, then close the issue and CI-12 only with exact-SHA evidence. |
| [#34 — initial offline app shell](https://github.com/leenusdarnal/guitarlab/issues/34) | Closed | Initial implementation shipped in PR #35. OFF-01–OFF-04 are follow-up privacy and acceptance tasks, not proof that the closed scope failed. |
| [#69 — adaptive practice](https://github.com/leenusdarnal/guitarlab/issues/69) | Closed | Outside this engineering-quality tracker; retain its curriculum/practice evidence in the relevant product records. |
| [#89 — real recordings/physical audio](https://github.com/leenusdarnal/guitarlab/issues/89) | Open | Synthetic WAV fixtures and mocked browser permissions are automated regression evidence only. A consented local real-guitar corpus, per-string metrics and physical microphone/browser matrix remain required. |
| [#176 — authentication](https://github.com/leenusdarnal/guitarlab/issues/176) | Open | Scope is OAuth-only (Google and GitHub independently optional); email/password, verification email, password reset and transactional mail are explicitly out of scope. Local Worker security/lifecycle tests are complete. The project owner confirmed successful Google and GitHub production sign-in on 22 November 2026; this is owner-reported interactive acceptance, not an independently attached callback/state/session trace. Session refresh/logout, profile retrieval/update, guest-only flow, fail-closed behavior and no local learner-data attachment/upload remain acceptance items. |
| [#178 — development-toolchain advisories](https://github.com/leenusdarnal/guitarlab/issues/178) | Closed — completed | The cited GHSA-fc5q-39xc-vjpf / CVE-2026-112366 advisory was withdrawn on 18 November 2026. Main CI run [#44936369352](https://github.com/leenusdarnal/guitarlab/actions/runs/44936369352) subsequently reported zero high/critical findings across the full dependency tree and zero findings in the production dependency audit. Moderate development-tooling advisories remain visible as warnings under CI-09; the production audit remains blocking. |
---


---

## 10. CSS, Tailwind and styling maintainability

**Goal:** improve maintainability and consistency without redesigning GuitarLab, replacing its semantic design system, or delaying the P0 service-worker privacy fix.

### 10.1 Read-only baseline (18 November 2026)

**Repository baseline:** main at 6439dac92f889b3838e4446023e563a11db56e7f. This inventory is a source-level scan of the 26 styling-bearing files under src/ (25 Svelte component style blocks plus src/app.css). Counts are approximate where pattern matching is involved; they are not a runtime CSS coverage or visual-regression measurement.

| Area | Finding |
|---|---|
| Tailwind package | tailwindcss: ^4.0.0; package-lock resolves 4.3.5 |
| Vite integration | @tailwindcss/vite: ^4.0.0; package-lock resolves 4.3.5; plugin is enabled in vite.config.ts |
| CSS entry | src/app.css starts with @import "tailwindcss"; |
| Configuration | No legacy tailwind.config.* or standalone PostCSS config was found at the repository root |
| Styling ownership | One global stylesheet and 25 Svelte component-scoped <style> blocks |
| CSS size | About 144,035 characters in component-scoped styles plus 4,711 in src/app.css (148,746 combined) |
| CSS structure | Approx. 1,495 rule blocks and 4,088 declarations in the scanned styles |
| Class usage | 952 literal class attributes and 1,020 tokens; only 5 tokens matched a broad utility-class pattern. This is a heuristic, not a full Tailwind AST report |
| Tailwind directives | No @apply was found in the scanned styles; no custom @theme block was found |
| Overrides / dynamic styling | 19 !important occurrences, 7 literal style= attributes and 67 Svelte class: directives |
| Design tokens | src/app.css contains 65 custom-property declarations representing 47 distinct names, including dark/light semantic colours, spacing, typography, radii and layout roles |

**Interpretation:** Tailwind v4 is integrated correctly through its Vite plugin and CSS import, but the current UI is overwhelmingly styled with semantic class names and component-scoped CSS. Tailwind utility adoption is minimal. In practice Tailwind currently supplies its CSS processing, theme defaults and Preflight more than a utility-first component styling convention.

The semantic token system in src/app.css is an asset, not migration debt. Preserve the existing dark/light themes, CSS variables, accessible control defaults, safe-area rules and reduced-motion behaviour. Do not replace them with the Tailwind default palette or a wholesale utility-class conversion.

### 10.2 Main CSS hotspots for a later, targeted review

| File | Scoped CSS characters | Approx. rules | Notes |
|---|---:|---:|---|
| src/routes/practice/+page.svelte | 16,320 | 152 | Practice workflow; largest stylesheet block and declaration count |
| src/routes/+page.svelte | 16,206 | 188 | Dashboard; second-largest stylesheet block |
| src/routes/learn/[lessonId]/+page.svelte | 11,904 | 140 | Lesson and progress interaction |
| src/routes/tools/fretboard/+page.svelte | 11,101 | 97 | Diagram geometry and responsive scrolling |
| src/routes/skills/+page.svelte | 10,825 | 106 | Skill map and state presentation |
| src/routes/learn/+page.svelte | 6,967 | 81 | Curriculum browsing |
| src/routes/tools/chords/+page.svelte | 7,401 | 70 | Chord diagram and selector UI |
| src/routes/tools/tuner/+page.svelte | 7,188 | 68 | Audio state and tuner presentation |

These are investigation targets, not evidence that the styles are duplicated or safe to delete. The fretboard, audio tools, practice and lesson views contain specialised interaction states; keep their component styles unless a concrete duplication or maintenance problem is demonstrated.

### 10.3 Staged modernisation plan

| Stage | Task | Guardrails / acceptance |
|---|---|---|
| CSS-01 — Inventory | Record resolved Tailwind version, Vite integration, CSS entry points, class usage, directives, tokens and hotspots | **Complete — read-only baseline above** |
| CSS-02 — Ownership review | For each hotspot, classify global tokens/resets, reusable patterns, component-specific layout, state styling and genuinely duplicated declarations | **Complete — source-level review**: across the hotspot files, repeated selector names were compared by declarations and usage, not treated as proof of duplication. PR #188 extracted the identical fretboard/chords page chrome. A follow-up comparison found the exact `.back-link` declaration shared by tuner, metronome and ear-training; their panel, typography and guidance variants remain route-owned. No selector was classified as safe to delete solely because it recurs. Dead-style removal still requires dynamic-state/browser verification. |
| CSS-03 — Styling contract | Adopt a documented rule: semantic CSS variables remain the source of truth for product tokens; component-scoped CSS owns complex domain visuals and interaction states; Tailwind utilities are optional for simple layout/spacing/typography primitives when they improve clarity | **Complete — approved direction**: preserve semantic tokens and themes; keep specialised instrument/practice/lesson styles scoped; use Tailwind utilities only where they improve simple local primitives; no wholesale conversion or `@apply` abstraction. |
| CSS-04 — Incremental implementation | Make small, component-scoped changes only after CSS-02 identifies a specific benefit; keep each change independently reviewable and avoid broad route rewrites | **IN PROGRESS** — PRs #188 and #189 delivered the verified shared tool-page chrome extractions. [PR #196](https://github.com/leenusdarnal/guitarlab/pull/196) merged as `c86e10e64292ee6512e76729bec198c9f568b4e9`; its PR-head CI [#44525756899](https://github.com/leenusdarnal/guitarlab/actions/runs/44525756899) passed. It adds selective semantic Tailwind v4 theme aliases and migrates the Practice Tools index container/list/row/icon-tile/responsive layout primitives. [PR #197](https://github.com/leenusdarnal/guitarlab/pull/197) merged as `3f92e5ea507929ca063a8bf0620de3ab5231aff1`; all three required CI jobs passed. It moves only the lesson-catalog outer container and small-screen padding to utilities. [PR #198](https://github.com/leenusdarnal/guitarlab/pull/198) merged as `26a9033a4a7ba99f66503998e53e4c1461191125`; all three required CI jobs passed, including browser and accessibility acceptance. It moves only the skill-map outer container and existing 420px padding override to utilities; skill-state, loading, mobile list/detail and interaction styling remain scoped. CSS-04 stays open only for additional evidence-backed opportunities; do not expand route migrations until CSS-05 validation is complete. |
| CSS-05 — Verification | Compare screenshots and built CSS; run npm run check, npm run lint, npm run test:run, production build and browser acceptance | **IN PROGRESS — automated verification complete; manual visual acceptance remains open.** PR #201 adds the deterministic production asset report to `npm run build` and `npm run css:report`. Current merged `main` SHA `c7b90942ed6fbf88eb3f55860623f287de82c875` (Node.js `v22.23.5`, CI run [#45160910262](https://github.com/leenusdarnal/guitarlab/actions/runs/45160910262)) emits 23 CSS assets: **195,407 B raw, 39,767 B gzip and 33,754 B Brotli**; compression is measured independently per emitted asset. The exact JSON report is retained as [CI artifact #14810493776](https://github.com/leenusdarnal/guitarlab/actions/runs/45160910262/artifacts/14810493776). No comparable pre-migration artifact using the same lockfile, Node version and build command exists, so no CSS-size reduction or performance gain is claimed. Main CI passed formatting, lint, Svelte/type checks, unit tests, production build, browser acceptance, accessibility browser acceptance and WebKit accessibility/responsive acceptance. The CI workflow intentionally does not retain browser screenshots/traces because they may contain learner records or authenticated state. Desktop/mobile light/dark screenshot comparison and explicit manual keyboard-focus, 200% zoom, reduced-motion and responsive-overflow review therefore remain open; green CI is not represented as manual visual acceptance. |

### 10.4 Technical recommendations

1. **Keep Tailwind v4.** There is no v3-to-v4 migration to perform. Do not change package versions or add a legacy JavaScript config / PostCSS layer without a concrete, tested requirement.
2. **Keep the current Vite plugin and CSS import.** This matches Tailwind's documented Vite setup for SvelteKit. The absence of a legacy config file is not itself a defect in v4's CSS-first model.
3. **Preserve semantic CSS variables.** Do not move all 65 current tokens into @theme. Consider selective @theme inline aliases only when a real utility-class use case is established and the alias correctly follows the active light/dark theme.
4. **Use utilities selectively.** Prefer them for simple, local layout primitives. Keep authored component CSS for fretboard geometry, audio feedback, lesson states, practice controls and other domain-specific behaviour.
5. **Do not introduce @apply as a default abstraction.** Tailwind v4 requires @reference for theme definitions used from separately bundled Svelte style blocks; using the existing CSS variables directly is often clearer and avoids generating extra utility CSS in those blocks.
6. **Investigate the 19 !important declarations and 7 inline-style attributes individually.** Remove or replace them only when the cascade/state intent is understood and regression evidence exists.
7. **Treat compiler unused-selector warnings as leads, not automatic deletion instructions.** Check conditional rendering, dynamic class names and route states before removing a selector.
8. **Measure output before claiming performance gains.** Record generated CSS bytes and a consistent production build baseline before and after each change; do not infer bundle savings from source character counts.

Official Tailwind references: [Vite installation](https://tailwindcss.com/docs/installation/using-vite), [theme variables and CSS-first configuration](https://tailwindcss.com/docs/theme), [Preflight behaviour](https://tailwindcss.com/docs/preflight), and [Svelte @reference guidance](https://tailwindcss.com/docs/upgrade-guide).

### 10.5 CSS workstream acceptance

- [x] Confirm package declarations and exact lockfile-resolved Tailwind / Vite plugin versions.
- [x] Confirm Vite plugin and CSS entry-point integration.
- [x] Inventory all 26 source styling files and quantify the current style ownership model.
- [x] Record existing design-token and theme architecture to preserve.
- [x] Complete selector-level duplication review for the largest component stylesheets; exact shared tool-page chrome candidates are recorded above. Unused-style deletion remains conditional on runtime/browser evidence.
- [x] Agree on the styling contract before any CSS migration or rewrite.
- [x] Keep implementation after the P0 offline privacy fix and required cache-isolation checks; PR #186 is merged and final CI/browser acceptance passed.
- [x] Record production CSS asset byte counts for the current merged baseline: 23 assets, 195,407 B raw, 39,767 B gzip and 33,754 B Brotli at SHA `c7b90942ed6fbf88eb3f55860623f287de82c875`, Node.js `v22.23.5`, CI run [#45160910262](https://github.com/leenusdarnal/guitarlab/actions/runs/45160910262); JSON evidence [artifact #14810493776](https://github.com/leenusdarnal/guitarlab/actions/runs/45160910262/artifacts/14810493776).
- [x] Record the baseline limitation: no comparable pre-migration build artifact using the same lockfile, Node version and build command is available; do not claim a size reduction or performance gain.
- [ ] Capture and compare Practice Tools, lesson-catalog and skill-map screenshots at representative desktop/mobile viewports in light and dark themes. CI screenshot/trace retention remains disabled to avoid storing learner/session data.
- [ ] Complete explicit manual keyboard-focus visibility, 200% zoom, reduced-motion behaviour and responsive-overflow review for all three migrated slices; automated browser/accessibility and WebKit responsive checks passed in CI but do not replace this review.
- [ ] Record exact SHA, browser/version, viewport, theme, test steps, outcome and reviewer; do not infer manual visual acceptance from green CI.

**Current decision:** PR #188 extracted the shared fretboard/chords tool-page chrome and PR #189 extracted only the byte-for-byte identical back-link chrome across tuner, metronome and ear-training. Keep each tool's heading, panel, guidance, audio state and instrument geometry local. Do not infer further extractions from selector-name recurrence; identify a new exact duplication before continuing, and pair each implementation with build, unit, browser and visual checks.

---

## 11. Definition of done and update protocol

A task may move to **DONE — automated** only when its implementation is merged, relevant automated checks pass on the final merged SHA, and the evidence link is recorded.

A task may move to **VERIFIED — manual** only when:
- Every required manual acceptance item is completed or explicitly marked not applicable with a reason.
- Exact device/browser/OS/viewport/theme and commit SHA are recorded where relevant.
- Any failure is linked to an issue and is not silently waived.
- Privacy and test-data rules are followed.
- A reviewer records the outcome and limitations.

When updating this tracker:
1. Update the existing task row; do not create a second checklist in another tracker.
2. Add the PR, CI run or manual evidence link to the same row.
3. Keep issue state and implementation state distinct.
4. Move deferred scope into the deferred section with a reason.
5. Update the reconciliation baseline and review date.
6. Keep [ROADMAP.md](ROADMAP.md) at milestone level and link back here for detailed engineering-quality status.

**Current exit criterion:** OFF-01 and OFF-02 are automated-complete on merged PR #193; OFF-03 is automated-complete on merged PR #195 with required CI and real multi-tab update/waiting/activation acceptance; OFF-04 is deliberately DEFERRED and is not a blocker for the current implementation sequence. Revisit OFF-04 before describing offline behaviour as physically device-verified. OFF-01 and OFF-02 must pass before offline caching is described as privacy-verified. Other P1 physical-device, accessibility, authentication and production evidence gates remain subject to their own acceptance before declaring M9 release hardening verified.


## Curriculum release baseline update — 9 December 2026

- Main baseline: `0657b1c803fb54a4394c79143a12f2c3bdbf74b2` (PR #302 merge).
- Exact-SHA post-merge GuitarLab CI [#48368214418](https://github.com/leenusdarnal/guitarlab/actions/runs/48368214418): passed.
- Exact-SHA post-merge curriculum validation [#48368214610](https://github.com/leenusdarnal/guitarlab/actions/runs/48368214610): passed.
- Proposed curriculum PR: complete Year 2 52-week authoring in one PR; automated and independent musical review remain release gates.


## Historical curriculum-content baseline — PR #316 — 11 December 2026

- PR #316 established the curriculum-content source baseline at `5305226d7f9c8d31f8c303238f628793788a277b`. PR #317 subsequently advanced current main to `9c4eee4666e5524bee6bb73e47fd22c801913d22`; see the current-main section below.
- PR #316 completed Year 1 second-pass authoring for the 38 previously identified lessons and added a curriculum regression validator. Exact PR-head GuitarLab CI [#48729492690](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492690) and curriculum validation [#48729492451](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492451) passed.
- Exact merge-SHA main GuitarLab CI [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and curriculum validation [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088) passed.
- The live curriculum source `content/curriculum/release.json` declares `curriculum-v1.0.19`. PR #318 reconciles the curriculum tracker and index to distinguish this content baseline from the later PR #317 mainline documentation merge. The v1.0.19 lesson-to-skill register remains to be generated from the active source.
- Human instructor approval, mappings/prerequisites evidence review and production deployment are not implied by these CI passes.
- Issue #297 remains open only for the final targeted persisted-presentation reload confirmation. The 9 December timeout is historical; PRs #298–#300 and later full-main CI are recorded as follow-up evidence. Do not describe the old failure as a current main CI failure.

## Roadmap traceability contract

Every engineering item in this tracker should link to the product milestone or roadmap initiative it supports and to its governing architecture/specification. If multiple domains are affected, link both canonical trackers rather than duplicating task lists. `DONE — automated` requires merged implementation plus passing required CI on the exact merged/main SHA; `VERIFIED — manual` additionally requires dated evidence with device/browser/assistive-technology context where relevant. Production state is only updated from guarded deployment evidence for the exact source SHA.

## Current verified main baseline — 11 December 2026

- Current main SHA: `9c4eee4666e5524bee6bb73e47fd22c801913d22` (PR #317 merge); exact-main GuitarLab CI [#48734823272](https://github.com/leenusdarnal/guitarlab/actions/runs/48734823272) passed.
- Curriculum-content baseline: PR #316 merge SHA `5305226d7f9c8d31f8c303238f628793788a277b`, active release `curriculum-v1.0.19`; exact merge-SHA GuitarLab CI [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and Curriculum validation [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088) passed.
- PR #316 completes Year 1 second-pass authoring on 38 lessons. It is not instructor approval and not a production deployment.
- Latest confirmed guarded production deployment remains source SHA `8887636c29adf652ee54a86283956a5ea503f5fd`; QA-04 remains partial because it is behind current main and rollback rehearsal remains unproven.
- Issue #297 remains open only for the focused targeted reload regression confirmation after follow-up PRs #298–#300 and later successful full-main CI. The issue body and CI-12 status have been reconciled; no current main failure is claimed.
- CMS and instructor review remain separate workstreams. IR-01 tracks the missing dashboard integration. CMS production provisioning and INSTRUCTOR_REVIEW_DB production provisioning remain separately gated.


### UX-10 — Homepage Start learning contrast (P1)

**Finding (11 December 2026):** Product Design inspected the live application in a fresh session at desktop and 390 × 844 mobile viewports across Today, Learn, Practice, Skills, Tools, Repertoire and Onboarding. All seven routes loaded; no horizontal overflow was detected at 390px. The homepage “Start learning” link rendered green text on a green background and was effectively unreadable in the captured view. It links to `/learn/y1-w01-lesson`.

**Required execution:**
1. Inspect the actual component and computed semantic tokens for the link in default, hover, focus, active, light and dark themes.
2. Correct the foreground/background pairing using the existing Modern Music Studio design tokens; do not introduce a competing palette or one-off hard-coded color.
3. Add a focused automated regression assertion for the homepage CTA in the relevant theme states and retain the destination/navigation assertion.
4. Verify keyboard focus visibility, zoom/reflow, measured text contrast against the applicable WCAG target, and screen-reader accessible name/role.
5. Re-capture desktop and mobile screenshots for the same route and confirm the CTA remains legible in System, Light and Dark themes.
6. Record exact commit, test run, viewport/theme coverage and manual outcomes before changing status. Automated checks alone do not establish VERIFIED — manual.

**Scope boundary:** This is a targeted accessibility/visual defect. It does not authorize a broad redesign or replacement of the accepted cream/off-white, navy, emerald, serif-display and Inter-based visual direction. The other six routes are baseline observations, not certified accessible. The audit did not test keyboard, screen reader, contrast ratios, zoom, real devices or learner account flows.

**Status:** OPEN — no implementation or acceptance is claimed yet.


### UX-11 — Learner navigation consistency (P2)

**Finding (11 December 2026):** Desktop and mobile navigation used different labels for the same destinations, and lesson-section overflow lacked a discoverability cue.

**Implementation:** PR [#325](https://github.com/leenusdarnal/guitarlab/pull/325) merged at `5408b1af6670a0582aad69fa3067dd726bb1636a`. Desktop destinations now use `Learn` and `Progress`, matching mobile. The lesson-section navigator now has a small-screen swipe/scroll hint, an accessible description, a keyboard-focusable region and a visible focus outline. URL destinations, desktop/mobile layout patterns, curriculum and assessment/mastery semantics were preserved. Exact-merge-SHA main CI [#48831748111](https://github.com/leenusdarnal/guitarlab/actions/runs/48831748111) passed all three required jobs.

**Remaining acceptance:** manually verify 320px/390px and true desktop widths, keyboard-only operation, focus visibility and screen-reader naming. Desktop-site-mode phone screenshots remain structural references, not desktop viewport measurements.

**Status:** PARTIAL — source implementation and exact-main CI complete; manual responsive/accessibility acceptance remains open.

### UX-12 — Guided first lesson and beginner-friendly practice entry (P2)

**Finding (11 December 2026):** The first lesson has a strong observable target (tune and name six strings), a 50 BPM reference and a staged learn/understand/demonstrate/apply/retrieve structure. However, the six-item recall check is presented before the instruction, which may look like a test to a first-time learner unless its formative and non-blocking purpose is clear. The lesson copy check flagged “Continue” as an ambiguous action. Practice Studio uses “session” repeatedly; Better Design's text-only copy check flagged that term and estimated 24 seconds to explain the page from 38 words and three actions. The time estimate is a heuristic, not a usability measurement.

**Required execution:** make the next lesson action outcome-specific (for example, “Start the lesson” or “Continue to [section]”); use plain-language “Start practice”/“Start practising” wording where it does not alter the data model; simplify the Practice Studio introduction to one clear task; explain that the initial recall check is optional and non-blocking, or validate its current placement with beginner learners before moving it. Use progressive disclosure for reusable routines and detailed coverage data. Keep assessment and mastery semantics unchanged.

**Teaching pattern to apply:** borrow the reference's clear sequence—choose a small exercise, see/hear the target, try it slowly, check one observable result, repeat, then apply it musically. For Week 1, this means string identification/tuning and the authored open-string pulse, not replacing the curriculum with an E-major arpeggio. Keep feedback encouraging and evidence-aware.

**Status:** OPEN — copy and page structure are recommendations only; no implementation or learner testing is claimed.

### UX-13 — Learner level orientation mapped to the canonical curriculum (P2)

**Finding (11 December 2026):** The reference site makes progression legible with five named levels—Absolute beginner, Beginner, Intermediate, Upper intermediate and Advanced—each paired with a short skill description. The canonical app already exposes 152 searchable lessons across 52 Year 1, 52 Year 2 and 48 specialist lessons, plus four Year 1 phases. A direct one-to-one mapping is not established by this comparison.

**Required execution:** have the curriculum owner map any proposed learner-facing level labels to existing weeks and specialist routes with documented rationale before adding the labels to the Learn UI. Use the levels as orientation only; do not replace Year/Week structure, create duplicate lessons, change stable IDs, infer prerequisites or claim skill mastery from a label.

**Status:** OPEN — mapping and labels require curriculum-owner review before implementation.

### UX-14 — Repertoire starter path and song-practice guidance (P2)

**Finding (11 December 2026):** The canonical Repertoire route is a local project organiser for learner-created song notes, section structure, reference bookmarks and practice targets. It explicitly avoids bundling or redistributing copyrighted tabs, lyrics or audio. The reference backing-track guide provides a useful practice protocol: choose a short passage, listen/count, play the guitar part, repeat a loop, shorten the excerpt when necessary and increase tempo gradually. Its multitrack Guitar Pro imports and player controls are not capabilities of the canonical web Repertoire surface in this audit.

**Required execution:** improve the empty state with a sample project structure using original/public-domain material or a neutral template; add a concise, rights-safe practice recipe for external/user-owned accompaniment; state clearly what Repertoire stores and does not play/import. Do not add score/audio import, streaming, multitrack playback or a third-party licence flow without a separate product and rights decision.

**Status:** OPEN — no repertoire feature or import capability is claimed.


### 2 January 2027 — Secondary workspace interaction targets

- Tools hub: all eight tool/project destinations now wrap instead of forcing no-wrap labels, expose at least 44px height and retain visible 3px keyboard focus; the back link also meets 44px. The accessibility browser suite asserts the eight destinations and measured hit areas at each existing responsive viewport in both themes.
- Instructor review: lesson-review links and the lesson-detail back link now use 44px minimum height.
- Control Panel: curriculum, draft, release and user-management back links now use 44px minimum height; release candidate links, role-history disclosures and role-confirmation rows receive minimum 44px interaction height.
- UX-06 and UX-07 remain PARTIAL. These source changes do not establish physical-device, screen-reader, browser-zoom or learner acceptance.


### 2 January 2027 — Repertoire and account UI refinements

- Repertoire's empty state gives a neutral example structure without silently creating sections or altering learner data.
- Added a four-step practice recipe for a short passage using learner-created, public-domain or authorised material.
- Clarified that Repertoire stores learner notes and external links only; it does not import, stream, store or display third-party audio, tabs, scores or lyrics.
- Fixed the account avatar preview to render the currently validated URL in the edit field, and made its alternative text follow the edited display name.
- Added browser/source-contract assertions for the Repertoire rights boundary and practice guide, and the account avatar preview binding. These changes remain subject to exact-head CI and authenticated rendered acceptance.


### 2 January 2027 — Authenticated workspace source contracts

- Added source-contract assertions for Instructor review navigation and Control Panel back links, release candidate links, role-history disclosures and role-confirmation rows. These are checked by the existing accessibility and Control Panel acceptance scripts.
- These assertions prevent regression in declared minimum target sizes; they do not replace rendered hitbox measurement on authenticated screens or physical-device use.


- Repertoire navigation and recovery links now also meet the 44px minimum interaction height. Account avatar preview exposes one named image to assistive technology, with decorative inner image/initials hidden to avoid duplicate announcements.


### 2 January 2027 — Practice Studio acceptance selector correction

- The exact-head CI run on `74e6e2cdbf174a98ea13a714a3fd802de1f9c54c` failed in the browser acceptance assertion for the Practice principle placement. The failure was in the test selector, not evidence of a rendered layout defect: the principle is a direct child of `.practice-page`, but follows both the session panel and the separate practice-history section, so it is not an adjacent sibling of the panel.
- Updated the assertion selector from `.practice-page > .panel + .principle` to `.practice-page > .principle`, retaining the measured requirement that the principle's top edge is at or below the session panel's bottom edge.
- Commit: `daede3f14a199c4b5414bfd2fdc242f4e3cd58a4`. The fix is committed to PR #333. The exact-head workflow has not yet appeared in the workflow-run API at the time of this note; do not mark the check passed until the new run completes.
- This corrects the automated test's DOM assumption only. The separate UX-08 CLS lifecycle investigation remains open; this change does not claim a layout-shift fix or manual acceptance.


### 2 January 2027 — Route CLS follow-up and Today loading shell

- The successful exact-head route-transfer artifact for `d05e6e4082d15e651255fa7392eafb826557c38b` reports Practice CLS 0.000 on desktop and mobile, with no layout-shift entries; the final principle remains connected, visible and non-zero-sized. This does not erase the earlier Practice CLS regression; repeatability is still required.
- The same artifact exposed current initial-load movement elsewhere: Today CLS 0.018 desktop / 0.067 mobile, attributed to the footer leaving the short loading shell, and first-lesson reader CLS 0.012 desktop / 0.024 mobile, with the checkpoint and lesson layout moving.
- Updated Today’s footer to remain `visibility:hidden` and `aria-hidden` while the local dashboard is loading, retaining its space and revealing it only after the dashboard state resolves. Added browser acceptance coverage for the pending and completed footer visibility contract.
- Source/test commits: `46cf3b52f81513bad7ce1d83caef82f168ebd47a` and `82e7b6963e9fd33f71408cddd3a5410f51950da8`. The follow-up documentation and new exact-head CI are pending; do not claim the CLS change is verified until the next run measures it.
- Next: inspect the first-lesson checkpoint movement and repeat cold-cache route measurements on the new head. Keep UX-08 PARTIAL until repeated runs and wider viewports support closure.

- Follow-up lesson-reader fix: `src/routes/learn/[lessonId]/+page.svelte` now renders the lesson-format note in its final position from the initial response, using `visibility:hidden` and `aria-hidden` until the local profile read completes. This reserves the exact note box and prevents the checkpoint from being pushed down when the preference resolves. Commit `0c43b33333f0e16b703906c86344bb0c3e2f43b6`; regression coverage in `scripts/curriculum-browser-acceptance.mjs` commit `7b74ddef6fd2b5bee69bd61dad3e544511a6fa46`. New exact-head CI and route measurements remain pending.


### 2 January 2027 — Exact-head route stability verification

- Exact PR-head commit `5a483708bd216866b3b17b68e7313a5722e4b27e` passed all three required GuitarLab CI jobs in [run #53294574951](https://github.com/leenusdarnal/guitarlab/actions/runs/53294574951). The route-transfer artifact is [#18464267199](https://github.com/leenusdarnal/guitarlab/actions/runs/53294574951/artifacts/18464267199).
- The repeat of the cold-cache desktop/mobile matrix reports CLS 0.000 for each of `/`, `/learn`, `/learn/y1-w01-lesson`, `/practice` and `/tools` at desktop 1365×900 and mobile 390×844. LCP lab samples: desktop Today 156ms, Learn 192ms, lesson 184ms, Practice 140ms, Tools 144ms; mobile Today 232ms, Learn 148ms, lesson 172ms, Practice 276ms, Tools 116ms.
- Practice's final mastery principle remained present, connected and visible, with a non-zero layout box at both profiles. The previously recorded Practice CLS regression (0.109 desktop / 0.265 mobile) remains historical evidence, not erased by this clean run.
- The current run verifies that the Today footer and lesson-format note reservation changes did not produce a measured layout shift in the sampled routes. UX-08 remains PARTIAL pending additional cold-cache repeats, broader viewport coverage, production/field metrics, real-device checks and the remaining route/state recovery sweep.


### 2 January 2027 — Lesson reader target-size refinement

- Increased the lesson reader's Resume, checkpoint-choice, completion and per-block completion controls from 40px to 44px minimum height. This aligns these critical learning/progress actions with the project interaction-target contract without changing checkpoint or mastery semantics.
- Added rendered DOM geometry assertions in the curriculum browser suite at 390px mobile and 1440px desktop. Each visible lesson control must measure at least 44px.
- Source commit: `0fae7deb151481507e00bdb8fe9e582b6cb239c9`; test commit: `d4ab4478fb7143828b48fdaadb9356b386799ea0`. Exact-head CI pending. Physical-device reach and one-handed acceptance remain unverified.


### 2 January 2027 — Instrument-tool target-size refinement

- Tuner calibration, metronome meter, fretboard preference/find controls and chord-library form fields now meet the 44px minimum interaction target. The previous undersized values were tuner select 36px; metronome/chord/fretboard selectors 42px; fretboard primary/secondary actions 38px.
- Added rendered bounding-box assertions to `scripts/music-tools-browser-acceptance.mjs` for chord selectors, metronome meter selector, tuner calibration selector and fretboard selectors/actions at both desktop and phone widths. Assertions inspect visible live controls and require 44px minimum height.
- Source commits: tuner `7e70bac2d92810636e8b558d7b2d4f6f9635862f`, metronome `727cb6b6e17fb27a50a79dcd8cde49faa63a63cf`, fretboard `6f74728db15703e6a7e7db354f6428400cb3f53f`, chords `fe8a3606442382f4589b6a84f0ee42abeefd413f`; test commit `9a6ec975dfb713c3ab7650e7a9673d30c1f53f84`. Exact-head CI pending; no physical-device acceptance is implied.
