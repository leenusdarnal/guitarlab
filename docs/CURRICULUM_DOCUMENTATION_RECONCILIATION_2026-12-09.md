# Curriculum documentation reconciliation — 9 December 2026

**Repository:** `leenusdarnal/guitarlab`  
**Main baseline:** `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886` (merged PR #295)  
**Active curriculum release:** `curriculum-v1.0.13`  
**Post-merge CI:** [GuitarLab CI run #48296152028](https://github.com/leenusdarnal/guitarlab/actions/runs/48296152028) — failed on this exact SHA. Node.js 26 compatibility passed; application/curriculum browser acceptance timed out at `scripts/curriculum-browser-acceptance.mjs:296` during reload verification.

## Purpose

Establish one unambiguous authority map for curriculum facts, live remediation status, engineering/release status, supporting design guidance and historical audit evidence. This document records the scope and decisions of the documentation sweep; it is not a second task tracker.

## Canonical ownership

| Information | Canonical source | Rule |
|---|---|---|
| Active release, lesson content, stable IDs and mappings | `content/curriculum/release.json` and the versioned curriculum JSON files | Machine-readable source wins over prose summaries. |
| Skill definitions and assessment-profile status | `content/curriculum/skill-catalog.json`, `content/curriculum/skill-assessment-profiles.json` | Do not infer approval from presence or schema validity. |
| Curriculum remediation status | [Curriculum Audit & Remediation Tracker](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md) | Sole live curriculum checklist and priority order. |
| Current mapping inventory | [v1.0.13 Lesson-to-Skill Mapping Register](CURRICULUM_V1_0_13_LESSON_SKILL_MAPPING_REGISTER.md) | Inventory only; all 393 associations remain pending evidence review. |
| Curriculum document navigation and history | [Curriculum Documentation Index](CURRICULUM_DOCUMENTATION_INDEX.md) | Distinguishes current sources, supporting guidance and historical snapshots. |
| Engineering, CI, production and release gates | [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md) | Sole live engineering/release-quality tracker. |
| Product milestone scope | [Implementation Roadmap](ROADMAP.md) | Milestone-level status only; does not duplicate task acceptance checklists. |
| Documentation entry point | [Documentation README](README.md) | Routes maintainers to the canonical trackers and source index. |

## Reconciliation actions

1. Updated the curriculum tracker baseline from the PR #294 source snapshot to the actual post-PR #295 merge SHA.
2. Added a chronological PR #295 progress entry and an explicit post-merge CI-pending statement; merge status is not represented as CI success.
3. Updated the engineering tracker baseline and QA-04 current-main reference while preserving the separate, older production deployment evidence.
4. Updated the curriculum documentation index to the actual main SHA and removed a duplicated explanatory paragraph.
5. Added the curriculum documentation index and reconciliation record to the repository documentation entry point.
6. Linked the canonical tracker and documentation index from the curriculum overview.
7. Kept the 3 December audit report and M7.2 reports as historical evidence; their original counts, methods and dates are not rewritten as current release facts.
8. Kept the superseded execution and implementation trackers as navigation/compatibility pointers, not parallel active queues.

## Documentation inventory and review scope

The repository tree contained 84 Markdown documents under `docs/` at the baseline SHA. The sweep inventoried that set and performed targeted content checks on the canonical authority files and current curriculum-facing entry points: the curriculum tracker, engineering tracker, curriculum documentation index, documentation README, curriculum overview, current mapping register and 3 December historical audit report. It also checked the opening status banners on all 20 M7.2 snapshot reports: each explicitly identifies itself as historical and points back to the live tracker. The retained M7.2 curriculum-integrity-plan filename is an authority pointer, not a second active checklist. The index classifies supporting design/research material separately from dated audit and M7.2 snapshots.

This is a targeted authority, navigation and stale-status reconciliation. It does **not** claim that all 84 documents received a line-by-line technical, pedagogical, musical or factual review. Historical snapshots were intentionally not mass-edited: rewriting them would destroy the provenance of what was known on their original audit dates. Where an old finding remains useful, consult the live tracker for whether it is still open.

## Current curriculum facts and open work

The active `curriculum-v1.0.13` source baseline contains 152 lessons (52 Year 1, 52 Year 2, 48 Year 3+), 608 exercises, 35 stable skill IDs and 393 lesson-to-skill associations. All associations resolve to the catalogue, but all 393 still need evidence-backed human dispositions. There are 44 lessons with 87 prior-topic refresh records, zero formal lesson prerequisites, and 35 assessment profiles that remain draft.

The current authoring scan identifies 38 Year 1 lessons with residual generic subfields and 46 Year 2 lessons requiring task-specific authoring. A clean exact-template scan in Year 3+ is not instructor sign-off. The full open work remains in the canonical tracker:

- CURR-P1-04: Year 1 second-pass authoring and regression coverage.
- CURR-P1-05: Year 2 task-specific authoring.
- CURR-P1-06 / CURR-P1-07: evidence inventory and human disposition of all mappings.
- CURR-P1-08 / CURR-P1-09: prerequisite decisions and skill introduction/practice/retention/transfer review.
- CURR-P2-01: review of draft assessment profiles; automated grading remains disabled pending approval.
- Qualified guitar-instructor review: musical correctness, playability, ergonomics and accessibility.

## Explicit non-changes and guardrails

- No lesson JSON, outline, mapping, skill ID, prerequisite, assessment profile or release manifest was changed by this documentation reconciliation.
- No learner progress, recording, assessment attempt or other private learner data was changed or added.
- No schema, migration, application runtime, dependency, production secret, Worker binding or deployment configuration was changed.
- Do not mark curriculum tasks complete from a documentation edit, automated validator, generic-template scan or CI result alone.
- Do not infer prerequisite mastery from week order or mapping correctness from lexical similarity.
- Production deployment and rollback verification remain separate from source merge and CI; see QA-04 in the engineering tracker.

## Validation record

- PR #295 merged to `main` as `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886`.
- Post-merge main CI [#48296152028](https://github.com/leenusdarnal/guitarlab/actions/runs/48296152028) failed on this exact SHA. The failing application/curriculum check timed out in the lesson browser-acceptance reload verification at `scripts/curriculum-browser-acceptance.mjs:296`; Node.js 26 compatibility passed. Root-cause investigation is tracked in [Issue #297](https://github.com/leenusdarnal/guitarlab/issues/297). Do not treat the baseline as CI-verified until the root cause is fixed and a later run passes.
- No curriculum data validator is claimed for this docs-only change beyond the repository CI workflow.

**Status:** PR #295's initial index and mapping inventory are merged. The additional tracker, engineering-baseline, entry-point and historical-banner reconciliation is proposed in [PR #296](https://github.com/leenusdarnal/guitarlab/pull/296) and remains pending merge and passing CI. The post-merge main CI failure is tracked in [Issue #297](https://github.com/leenusdarnal/guitarlab/issues/297); its root cause remains unconfirmed. The next curriculum implementation batch remains CURR-P1-04, not another parallel documentation checklist.
