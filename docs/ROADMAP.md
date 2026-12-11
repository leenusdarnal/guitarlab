# GuitarLab Implementation Roadmap

## Delivery principles

Build a useful learning product in verified increments. Each milestone should leave the application buildable and usable. The initial learner profile is fresh; do not import lesson history from previous chats or external learning systems. The curriculum is versioned content; private learner data is never committed to this public source repository.

## Milestones

### M0 — Product definition and curriculum
- [x] Recover and reconcile the detailed Year 1 52-week plan.
- [x] Recover the Year 2 continuation and optional Year 3+ pathways.
- [x] Define curriculum content format and skill taxonomy.
- [x] Define stable weekly lesson IDs, authored lesson records and independent skill evidence.
- [x] Define first-release scope and product-level visual direction.
- [x] Document foundation and first-release acceptance criteria.
- [x] Define fresh learner profile initialization and privacy boundary.
- [x] Finalise the implementation architecture, trust boundaries, data model, sync policy, Cloudflare services and delivery gates.
- [x] Complete the pre-implementation readiness review, curriculum data audit, feature prioritisation, non-functional requirements and external-tool evaluation.
- [x] Complete multi-angle curriculum research and revise the spiral learning framework, practice progression and selected checkpoints (curriculum v1.1.0).
- [x] Author all 52 Year 1, 52 Year 2 and 48 Year 3 specialist lessons.
- [x] Add a versioned lesson JSON Schema, stable specialist-week IDs and a dependency-free content validator.
- [x] Establish the approved hybrid visual direction and publish the implementation guideline; define and contrast-test exact UI tokens during M1.
- [x] Retire all legacy learner-baseline import requirements; start profiles empty.

M0 product, architecture, curriculum and implementation guidelines are ready for M1. The approved hybrid design direction is documented in docs/DESIGN_DIRECTION.md and docs/IMPLEMENTATION_GUIDELINES.md. M1 can proceed without Work-mode access. The first profile will be initialized empty when local persistence is implemented; the learner's own preferences are entered into that private profile, not committed as shared defaults.

### M1 — Application foundation

- [x] Create SvelteKit/Svelte 5/TypeScript application (PR #21).
- [x] Configure Tailwind CSS 4.
- [x] Configure Cloudflare adapter and Wrangler for the local Worker runtime.
- [x] Establish isolated local, preview and production Worker configurations and guarded preview/production deployment workflows; remote authentication activation remains gated under SEC-02.
- [x] Build a versioned, profile-scoped learner settings model and skippable onboarding.
- [x] Add formatting, linting, type-checking, unit tests and GitHub Actions CI.
- [x] Add the initial responsive application shell using the approved hybrid design direction and semantic design tokens.
Manual mobile, keyboard and component-level accessibility acceptance remains tracked in the [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md); this roadmap does not duplicate its task checklist.

M1 foundation is merged in PR #21. Worker build and local smoke checks pass. Isolated local, preview and production configurations and guarded deployment workflows are implemented. The first local-first production release and its exact deployed SHA are recorded in [Production Environment Decision](PRODUCTION_ENVIRONMENT_DECISION.md). Later `main` changes must not be described as deployed until QA-04 in the [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md#74-production-and-ci-release-evidence) is verified. The temporary production URL is `https://guitarlab.leenusdarnal.workers.dev`; a custom domain has not been configured.

### M2 — Data foundation

- [x] Add the versioned Drizzle domain schema and local D1 migrations (PR #22).
- [x] Define repository/service boundaries and application use cases (PR #23).
- [x] Add Zod validation, typed errors and safe error boundaries.
- [x] Seed versioned curriculum metadata and stable skill IDs.
- [x] Test local migrations and data integrity.
- [x] Implement an empty learner profile and browser-local IndexedDB repositories (PR #24).
- [x] Implement local export, validated restore preview, transactional replacement and safe reset (PR #25).
- [ ] Complete physical-device IndexedDB reload/offline restart/upgrade and backup round-trip/rollback acceptance; automated Chromium migration and rollback coverage is merged (PRs #42–43).

The learner-domain D1 schema remains a local/test foundation; no learner-data cloud route or sync is enabled. Better Auth has a separate local auth database and dedicated preview/production auth D1 resources with environment-specific bindings and guarded migrations. Local account lifecycle/security acceptance is automated; remote account activation remains gated by SEC-02/SEC-05. Do not confuse identity/session storage with cloud learner-data storage.

### M3 — Learning dashboard

- [x] Today's practice and next recommended lesson.
- [x] Explainable next-action recommendations based on current lesson, review needs, available evidence and learner goals.
- [x] 10-, 20- and 40-minute practice plans plus custom duration.
- [x] Current learning phase and progress.
- [x] Review-due skills and recent practice context without inventing learner history.
- [x] Per-profile goals, practice duration and lesson presentation preferences.
- [x] Compose an explainable daily plan from learner preferences and available skill evidence.
- [x] Responsive desktop and mobile dashboard/planner journeys.

M3.1 is merged in PR #26 and M3.2 in PR #28. Advanced accessibility and offline browser verification remain part of M9.

### M4 — Curriculum and lesson engine

- [x] Curriculum overview and phase/week navigation across six routes.
- [x] Self-contained lesson content, objectives, prerequisites and optional refreshers.
- [x] Worked examples, demonstration steps, exercises, musical application, success criteria and accessible alternatives.
- [x] Interactive checkpoints, lesson completion events and resume behaviour (PR #33).
- [x] Load all 152 authored lessons with stable IDs and versioned content.
- [x] Record and restore learner progress against lesson blocks/checkpoints (PR #33; automated browser acceptance merged).
- [x] Render lesson sections in the learner's saved presentation order (balanced, visual-first, demonstration-first, text-first, interactive-first or song-first) while retaining all authored content, stable progress IDs and text fallbacks.

M4.1 is merged in PR #29. M4.2 section progress and checkpoint completion are implemented in PR #33; manual QA remains separate. The reader now consumes the optional profile presentation preference and defaults to the authored balanced sequence when no preference is selected. Presentation changes only section order: it does not rewrite curriculum JSON, hide content, or affect lesson completion or skill mastery.

### M5 — Learning state and synchronisation

- [x] Local IndexedDB learner profile and repository foundation (delivered in M2.3).
- [x] Initial privacy-safe offline app shell and previously visited public lesson caching (PR #35); complete selected-curriculum pre-caching remains future work.
- [ ] Complete offline lesson/practice capture and recovery across physical-device browser restarts; automated viewport acceptance is merged, manual device acceptance remains (task-level status and evidence: OFF-03/OFF-04 and QA-03 in [the unified tracker](ENGINEERING_QUALITY_TRACKER.md)).
- [x] Initialize an empty versioned learner profile.
- [ ] Outbox-based synchronisation and idempotent operation processing.
- [ ] Conflict detection and recovery.
- [x] Implement optional account surfaces and Better Auth runtime; local account lifecycle/security acceptance is automated-complete (PR #205). Remote preview/production account activation remains open under SEC-02/SEC-05 in the [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md); guest/local mode remains the default.
- [ ] Outbox-based learner-data cloud sync, idempotency, conflict recovery and account-scoped data ownership; this is distinct from Better Auth identity databases and remains disabled until export/deletion and security gates pass.
- [x] Local export and validated restore workflow; browser round-trip/rollback acceptance remains.

### M6 — Interactive music tools

- [x] Tuning-aware fretboard pitch model and standard E tuning (merged PR #45).
- [x] Interactive fretboard explorer, sharp/flat spelling, note finding and keyboard navigation (merged PR #45).
- [x] Persist handedness per learner profile and mirror only the diagram presentation (merged PR #45).
- [x] Chord diagrams and chord library (PR #46).
- [x] Chord-transition observations with clean-change quality tracked separately from elapsed time (PR #46).
- [x] Metronome with tempo/meter controls and user-initiated reference tone (PR #46).
- [x] Feature-owned audio sessions and deterministic playback lifecycle tests/fixes (PRs #73–80).
- [x] Explicit-action microphone input with local-only sample access and track cleanup (PR #82).
- [x] Confidence-aware single-note pitch estimation and stable-note tracking (PRs #81 and #83).
- [x] Chromatic tuner and guided note-recognition exercise (PRs #84–85).
- [x] Synthetic pitch benchmarks and local real-recording evaluation tooling (PRs #86, #90–91).
- [ ] Real-guitar corpus measurements and physical-browser/device acceptance (Issue #89; detailed evidence status: QA-01/QA-02 in [the unified tracker](ENGINEERING_QUALITY_TRACKER.md)).

PRs #45–46 provide the fretboard, chord library and metronome. The audio follow-up is now implemented through PRs #73–86 and #90–91: feature-owned audio sessions, local opt-in microphone capture, a confidence-aware pitch estimator, stable-note tracking, tuner, guided recognition exercise and synthetic/local-recording evaluation tools. Issue #68 is closed. Issue #89 remains open for consented real-guitar corpus measurements and physical-device/browser acceptance; do not represent synthetic or mocked browser tests as hardware evidence.

### M7 — Practice studio

- [ ] Custom practice routines and reusable exercise sequences.
- [x] Local session lifecycle, timer, pause/resume and recovery (PRs #50–51).
- [x] Practice observations, exercise logging, reflection and next target (PRs #56–57).
- [x] Searchable/filterable session history (PR #58).
- [x] Explainable skill states and learner corrections with provenance (PR #59).
- [ ] Accuracy-first tempo ladders and richer per-item performance trends.
- [x] First adaptive-practice read model: deterministic reason codes, active learner/release scoping, measured-score summaries, missing-evidence states and assessment-category coverage (PR #93).
- [x] Practice Studio recommendation list, category assessment-coverage view and canonical skill catalogue, now at 35 identifiers (PR #94 introduced its initial 34-skill version; active count is in the curriculum tracker).
- [x] Append-only local dismiss/correct feedback with provenance, deterministic resolution, backup/restore/reset handling and browser acceptance (PR #103).
- [x] Per-skill measured-score summaries, descriptive score spread and conservative four-score trends within the latest assessment kind (PR #104).
- [ ] Structured per-item assessment outcomes and confusion metadata with provenance, versioning and privacy-safe backup/restore.
- [x] Canonical topic/technique/fretboard tags and derived exposure coverage based only on explicit tags and learner evidence (PRs #113, #115–#116; Issue #69 closed 15 November 2026).

M7.1's core evidence loop is implemented in PRs #50–59. M7.2 added deterministic recommendations, category assessment coverage, append-only learner feedback, comparable measured-score trends, authored topic/technique/fretboard metadata and derived exposure coverage. Issue #69 closed on 15 November 2026 after its accepted scope was delivered; it is not an open implementation dependency. The separate structured per-item assessment-outcome/confusion-metadata work above remains unfinished and must not be merged into the closed Issue #69 scope. Current curriculum taxonomy and evidence remediation is tracked in the [Curriculum Audit & Remediation Tracker](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md); engineering gates remain in the [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md). Do not infer accuracy from repetition notes or mastery from time, lesson completion or repetitions.

- [ ] Optional external ComposeYogi launcher; core practice remains native.

### M8 — Musicianship and repertoire

- [ ] Music theory reference and recall exercises (name / sound / use).
- [x] Ear-training foundations: pulse, pitch and melodic contour (PR #61).
- [x] Interval recognition: unison, minor third, major third and perfect fifth (PR #67).
- [ ] Chord-movement listening and progressive interval coverage.
- [ ] Progressive scale, triad, inversion and CAGED fretboard modes using the shared music-theory domain.
- [ ] Song library, bookmarks, section structure and practice targets.
- [ ] TAB/notation viewer only for original, public-domain or properly licensed content.
- [ ] Song section loops and practice targets.
- [ ] Optional Midee MIDI-visualiser reference link after licence and mobile usability recheck.

PR #61 and PR #67 deliver the first local, generated-audio listening exercises. Theory recall, broader interval coverage, connected fretboard theory and the copyright-safe repertoire workspace remain open.

### M9 — Release hardening

M9 is the product-level release milestone. Detailed engineering-quality tasks, their owners, current states, CI links and physical-device evidence are maintained **only** in the [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md). This roadmap records the milestone gates, not duplicate task-level checklists.

- [ ] Privacy-safe offline caching and useful offline recovery verified (OFF-01–OFF-04).
- [ ] Accessibility, responsive usability and physical-device acceptance verified (UX-01–UX-10; QA-01–QA-03).
- [ ] Authentication lifecycle, environment isolation, CSP and privacy/security review verified (SEC-01–SEC-06).
- [ ] Performance, reliability, audio and data-recovery evidence recorded (PERF-01–PERF-05; QA-01–QA-05).
- [ ] Current production SHA, smoke tests and rollback procedure verified (QA-04).
- [ ] M9 release sign-off recorded and Issue #18 reconciled (QA-06).

The initial local-first production Worker and baseline security-header checks were deployed previously. A successful deployment of an earlier commit is not evidence that the latest `main` SHA is deployed. This release remains guest/local-first unless optional account infrastructure is separately configured; cloud learner-data sync remains disabled until its security, ownership and recovery gates pass.

## M7 implementation note (2026-11-12)

The first slice adds `/practice`, a local IndexedDB-backed session flow and history. It reuses the existing application services and does not award mastery from time spent. See the [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md) for cross-cutting quality gates and current verification evidence.

## Definition of done

A milestone is complete only when:
- Its acceptance criteria are documented and met.
- Type-check, lint, relevant tests and production build pass.
- Core flows work on mobile and desktop.
- Loading, empty, error and offline states are handled where applicable.
- No secrets or personal learning records are committed.
- Documentation reflects the actual implementation.

## Initial release priorities

1. A reliable, mobile-first dashboard.
2. The self-contained Year 1 curriculum with a fresh start and clear checkpoints.
3. Lesson viewing, checkpoints and resume behaviour.
4. Practice logging and evidence-based skill status.
5. Local/offline persistence, export and restore.
6. Basic fretboard, chord diagrams, metronome and single-note tuner.

Automatic polyphonic chord grading, AI tutoring, social features and collaboration are deferred.


### Personalisation and design implementation baseline

Follow [Implementation Guidelines](IMPLEMENTATION_GUIDELINES.md) for the approved hybrid visual direction, per-profile onboarding, lesson presentation types, daily-plan composition and acceptance criteria. The shared curriculum remains canonical; the learner's session plan, goals, practice emphasis and teaching format are profile-specific. Do not use the current owner's acoustic/20-minute/all-round choices as application-wide defaults.


### Historical M7.2 session-timing delivery

Pause/resume, accumulated active-time persistence, multi-tab session creation protection and browser acceptance were delivered in PR #51. Current remaining M7 product work is represented at milestone level above; task-level quality/evidence status belongs in the canonical trackers.


## Documentation governance and current delivery reconciliation — 11 December 2026

This roadmap owns **product milestone scope and sequence only**. It does not own task-level issue, pull-request, CI, manual-acceptance or deployment status. Those live in the two canonical execution trackers: the [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md) for cross-cutting engineering/release gates and the [Curriculum Audit & Remediation Tracker](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md) for authored content, mappings, progression, assessment and human musical review.

### Current roadmap interpretation

- **M0–M8 product capabilities:** the original product foundation and learner-facing capability milestones remain the product scope. Their checkboxes describe milestone-level feature delivery; they do not certify all quality, human-review, production or release acceptance.
- **Curriculum content work:** current Year 1–4 authoring and analysis tasks are governed by the curriculum tracker and its linked evidence registers. Do not infer instructor approval or curriculum completion from authored lesson counts, release metadata, a merged content PR or green automated validation.
- **M9 release hardening:** M9 remains the final product release gate. Its detailed evidence is exclusively in the engineering tracker, including privacy/offline, accessibility, physical-device, audio, security, performance, CI and exact-production-SHA verification. M9 cannot be marked complete by a successful older deployment or by a merged feature PR.
- **Curriculum Control Panel:** the in-app CMS is an administrative/editorial capability that extends the original roadmap and is governed by [CURRICULUM_CONTROL_PANEL_ARCHITECTURE.md](CURRICULUM_CONTROL_PANEL_ARCHITECTURE.md). Keep it in the existing SvelteKit application and Worker. Production CMS database provisioning, GitHub App credentials and deployment remain separate authorization gates.
- **Instructor curriculum review:** the canonical lesson-review workspace is a distinct quality/assurance capability governed by [INSTRUCTOR_CURRICULUM_REVIEW_PROGRAM.md](INSTRUCTOR_CURRICULUM_REVIEW_PROGRAM.md). It is not the CMS draft-review workflow, and it does not turn an editorial decision into musical approval.
- **Year 4:** Year 4 remains a proposal/blueprint until the curriculum tracker's explicit outcome, evidence, source-contract and qualified human-review gates pass. No learner-facing Year 4 sequence should be implied merely because a blueprint exists.

### Verified curriculum-content baseline from PR #316 source SHA `5305226d7f9c8d31f8c303238f628793788a277b`

- PR #316 merged at this exact SHA on 11 December 2026. It completes the Year 1 second-pass task-specific authoring batch for 38 lessons, preserves the stable Year 1 lesson/exercise/skill IDs and mappings, and adds the regression validator to the curriculum validation command.
- Exact PR-head full GuitarLab CI [run #48729492690](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492690) and curriculum validation [run #48729492451](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492451) both passed before merge. Exact post-merge mainline GuitarLab CI [run #48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and curriculum validation [run #48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088) also passed on the merge SHA.
- The repository's current `content/curriculum/release.json` declares `curriculum-v1.0.19` as active, published 11 December 2026, parented to v1.0.18. This is the machine-readable release authority; PR #318 reconciles the curriculum index and tracker to this release and distinguishes the PR #316 curriculum-content SHA from current main. The v1.0.19 mapping register still needs to be generated from active source. The merge does **not** establish qualified human musical approval or production deployment.
- Open task-level release gates remain open in GitHub and the engineering tracker. Issue #297's 9 December failure on SHA `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886` is historical; PRs #298–#300 and later successful full-main CI are follow-up evidence. The issue remains open only for a focused targeted persisted-presentation reload confirmation, tracked as CI-12 in the Engineering Quality Tracker.

### Required delivery order

1. Keep the canonical curriculum tracker and index aligned to active `curriculum-v1.0.19` and the current main baseline (reconciled in PR #318); generate the v1.0.19 mapping register from active source as specified in Stage 2 of `EXECUTION_ORDER.md`, and keep historic release analyses dated and immutable.
2. Finish the Year 3 mapping/prerequisite evidence review and resolve the Year 4 blueprint gates using the linked registers before expanding or activating content.
3. Continue the Year 1/Year 2/Year 3+ qualified instructor review across the canonical catalogue; treat automated structural validation and human musical review as independent gates.
4. Deliver the instructor curriculum review workspace as tracked under IR-01, without conflating it with CMS editorial review.
5. Continue only the next roadmap-aligned product capability after its prerequisites and acceptance contract are clear; keep M9 release evidence visible and do not trade it for feature velocity.
6. Close M9 only after all blocking evidence and owner sign-off recorded in the engineering tracker are complete.

### Change-control rule

Every new implementation PR must state the governing roadmap milestone/initiative, canonical tracker task or curriculum register, relevant source-of-truth document, dependencies, scope exclusions, and automated plus manual acceptance evidence. When docs conflict, machine-readable source content governs current content facts; architecture/specification documents govern design decisions; canonical trackers govern task state; GitHub governs issue/PR/check state; deployed Worker metadata and guarded deployment evidence govern production state. A document-only reconciliation must not change runtime, curriculum data, database schemas, migrations or deployment configuration unless its PR explicitly states that scope and includes the corresponding review.

### Current roadmap-to-delivery status — 11 December 2026

The roadmap's M0–M9 milestones remain the product-level scope authority. The more recent Curriculum Control Panel and Instructor Curriculum Review workflows are supporting in-application governance capabilities, not new learner product directions. Their architecture, requirements and remaining gates are documented in [CURRICULUM_CONTROL_PANEL_ARCHITECTURE.md](CURRICULUM_CONTROL_PANEL_ARCHITECTURE.md) and [INSTRUCTOR_CURRICULUM_REVIEW_PROGRAM.md](INSTRUCTOR_CURRICULUM_REVIEW_PROGRAM.md); task status must remain in the engineering tracker.

Current main is SHA `9c4eee4666e5524bee6bb73e47fd22c801913d22` after PR #317; exact-main GuitarLab CI [#48734823272](https://github.com/leenusdarnal/guitarlab/actions/runs/48734823272) passed. The curriculum-content source remains PR #316 merge SHA `5305226d7f9c8d31f8c303238f628793788a277b`, active release `curriculum-v1.0.19`; exact merge-SHA GuitarLab CI [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and curriculum validation [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088) passed. The latest confirmed production deployment remains older (source SHA `8887636c29adf652ee54a86283956a5ea503f5fd`, guarded run #45050317202), so current main is not claimed to be deployed. None of these automated checks closes qualified instructor review, mapping/prerequisite/assessment decisions, production deployment or M9 release gates. The only permitted interpretation of roadmap checkboxes is the capability or milestone work they specifically describe; they are not substitutes for current evidence in the canonical trackers.
