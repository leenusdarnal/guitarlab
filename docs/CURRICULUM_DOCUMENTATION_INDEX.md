# Curriculum documentation index and source-of-truth rules

**Reconciled:** 2026-12-11  
**Active merged curriculum release:** `curriculum-v1.0.19`  
**Latest active content release:** PR #316 merged `curriculum-v1.0.19` (Year 1 second-pass authoring); PR #307's `curriculum-v1.0.18` is the historical Year 3 checkpoint release  
**Latest planning/review update:** PR #313 merged the proposal-only Year 4 outcome/evidence framework and 52-week draft specification; PR #317 merged the instructor-review tracker row and PR #318 carries the current documentation reconciliation  
**Current main baseline:** `5408b1af6670a0582aad69fa3067dd726bb1636a` (PR #325 merge, 11 December 2026); exact-merge-SHA GuitarLab CI [#48831748111](https://github.com/leenusdarnal/guitarlab/actions/runs/48831748111) passed all three required jobs. **Active curriculum release:** `curriculum-v1.0.19`, declared in `content/curriculum/release.json`.

This index prevents dated audit reports and implementation notes from being mistaken for current status. It does not replace the curriculum JSON, immutable release manifest or review evidence.

## Authoritative current sources

| Purpose | Source | Authority |
|---|---|---|
| Active immutable release | `content/curriculum/release.json` | Source of active release ID and compatibility |
| Lesson content | `content/curriculum/year-1-lessons.json`, `year-2-lessons.json`, `year-3-specialisation-lessons.json` | Source of lesson fields, stable IDs and current skill mappings |
| Skill catalogue | `content/curriculum/skill-catalog.json` | Source of the 35 stable skill IDs and definitions |
| Assessment profiles | `content/curriculum/skill-assessment-profiles.json` | Source of profile status; all 35 remain draft |
| Current audit status and priorities | [Curriculum Audit & Remediation Tracker](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md) | Sole live checklist, status and priority source |
| Current v1.0.19 mapping inventory | [Curriculum v1.0.19 Lesson-to-Skill Mapping Register](CURRICULUM_V1_0_19_LESSON_SKILL_MAPPING_REGISTER.md) | Generated from active release sources at main snapshot `5408b1af6670a0582aad69fa3067dd726bb1636a`; 152 lessons, 393 associations, 35 stable skill IDs, zero unknown references; all dispositions remain pending qualified review |
| Historical v1.0.16 mapping inventory | [Curriculum v1.0.16 Lesson-to-Skill Mapping Register](CURRICULUM_V1_0_16_LESSON_SKILL_MAPPING_REGISTER.md) | Historical release snapshot only; preserve unchanged; do not reuse its evidence or dispositions as current |

## Project execution sequence

The repository-wide dependency and delivery order is maintained in [Execution Order](EXECUTION_ORDER.md). This is a sequencing authority only; current task status remains in the engineering and curriculum trackers.

## Supporting documents

The following current design and product documents describe enduring contracts or implementation guidance; they are not curriculum-audit progress trackers:

| Document | Role |
|---|---|
| [Curriculum content model](CURRICULUM_CONTENT_MODEL.md) | Current data/privacy model and lesson contract |
| [Curriculum reader acceptance](CURRICULUM_READER_ACCEPTANCE.md) | Learner-facing reader acceptance criteria |
| [Curriculum research](CURRICULUM_RESEARCH.md) | Research and authoring principles |
| [Instructor curriculum review program](INSTRUCTOR_CURRICULUM_REVIEW_PROGRAM.md) | Instructor review workflow and access design |
| [Skill state rules](SKILL_STATE_RULES.md) | Learner-facing skill-state evidence rules |
| [Curriculum control panel architecture](CURRICULUM_CONTROL_PANEL_ARCHITECTURE.md) | CMS and curriculum operations architecture |
| [Curriculum supplementary resource register](CURRICULUM_SUPPLEMENTARY_RESOURCE_REGISTER.md) | External resource provenance and optional alignment |
| [Curriculum documentation reconciliation (9 Dec 2026)](CURRICULUM_DOCUMENTATION_RECONCILIATION_2026-12-09.md) | Scope, authority decisions, stale-status treatment and explicit limits of the documentation sweep |

The following reports preserve dated findings, methods, implementation decisions or design constraints. Their historical counts, checkboxes, release identifiers and status statements must not be treated as current. Consult the live tracker for current progress.

| Document | Role |
|---|---|
| [Curriculum audit report (3 Dec 2026)](CURRICULUM_AUDIT_REPORT_2026-12-03.md) | Historical dataset and quality baseline |
| [M7.2 lesson content quality audit](M7_2_LESSON_CONTENT_QUALITY_AUDIT.md) | Historical content-quality scan |
| [M7.2 authoring pilot](M7_2_CURRICULUM_AUTHORING_PILOT.md) | Historical authoring pilot and decisions |
| [M7.2 curriculum integrity plan](M7_2_CURRICULUM_INTEGRITY_PLAN.md) | Validation and integrity approach |
| [M7.2 evidence-based curriculum review](M7_2_EVIDENCE_BASED_CURRICULUM_REVIEW.md) | Evidence and assessment principles |
| [M7.2 lesson-skill mapping register](M7_2_LESSON_SKILL_MAPPING_REGISTER.md) | Historical mapping snapshot; current disposition inventory must be regenerated from v1.0.19 source as specified in Execution Order |
| [M7.2 mapping decisions, batch 1](M7_2_MAPPING_DECISIONS_BATCH_1.md) | Historical approved/considered decisions for its named release |
| [M7.2 mapping lexical screen](M7_2_MAPPING_LEXICAL_SCREEN.md) | Historical advisory lexical screen; not a mapping verdict |
| [M7.2 flagged mapping review](M7_2_FLAGGED_MAPPING_REVIEW.md) | Historical focused review and owner decisions |
| [M7.2 open-chord mapping review](M7_2_OPEN_CHORD_MAPPING_REVIEW.md) | Historical skill-specific review |
| [M7.2 priority skill mapping review](M7_2_PRIORITY_SKILL_MAPPING_REVIEW.md) | Historical high-risk mapping triage |
| [M7.2 progress and coverage audit](M7_2_PROGRESS_AND_COVERAGE_AUDIT.md) | Historical progression and coverage snapshot |
| [M7.2 skill catalogue audit](M7_2_SKILL_CATALOG_AUDIT.md) | Historical catalogue audit |
| [M7.2 skill definition audit](M7_2_SKILL_DEFINITION_AUDIT.md) | Historical skill-definition review |
| [Year 3 Fingerstyle & Acoustic route](M7_2_Y3_FINGERSTYLE_ACOUSTIC_FULL_ROUTE_AUTHORING.md) | Historical route authoring record |
| [Year 3 Jazz & Harmony batch 1](M7_2_Y3_JAZZ_HARMONY_AUTHORING_BATCH_1.md) | Historical route authoring record |
| [Year 3 Jazz & Harmony batch 2](M7_2_Y3_JAZZ_HARMONY_AUTHORING_BATCH_2.md) | Historical route authoring record |
| [Year 3 Rock & Blues pilot](M7_2_Y3_ROCK_BLUES_AUTHORING_PILOT.md) | Historical route authoring record |
| [Year 3 Rock & Blues full route](M7_2_Y3_ROCK_BLUES_FULL_ROUTE_AUTHORING.md) | Historical route authoring record |

## Year 3 and Year 4 progression work

- [Year 3 specialist skill progression audit](YEAR_3_SKILL_PROGRESSION_AUDIT.md) — full 35-skill / 393-association inventory, with explicit limits on what mapping counts prove.
- [Year 3 prerequisite decision register](YEAR_3_PREREQUISITE_DECISION_REGISTER.md) — all 48 specialist lessons and non-approved candidate refresher references; no new gates.
- [Year 3 implementation completion report](YEAR_3_IMPLEMENTATION_COMPLETION_REPORT.md) — 48-lesson / 172-association structural inventory, completed implementation and remaining human review gates.
- [Year 4 Advanced Guitarist blueprint](YEAR_4_ADVANCED_CURRICULUM_BLUEPRINT.md) — proposed 52-week, six-phase advanced curriculum; not yet an active learner route.

### Current focused review registers

- [Year 3 mapping evidence workbook](YEAR_3_MAPPING_EVIDENCE_WORKBOOK.md) — source-derived objectives, exercise criteria and checkpoints alongside all 172 Year 3 lesson-to-skill associations; all dispositions remain pending instructor review.
- [Year 3 prerequisite sequence evidence workbook](YEAR_3_PREREQUISITE_SEQUENCE_EVIDENCE_WORKBOOK.md) — all 48 route lessons paired with immediate predecessor objectives, checkpoints and shared-skill clues; decisions remain pending reviewer approval.
- [Skill assessment profile evidence audit](SKILL_ASSESSMENT_PROFILE_EVIDENCE_AUDIT.md) — structural coverage and focused construct-fit review questions for all 35 draft profiles; no profile is approved.

- [Year 3 mapping evidence triage](YEAR_3_MAPPING_EVIDENCE_TRIAGE.md) — three evidence-based mapping concerns for instructor / curriculum-owner disposition; no source mappings changed.
- [Year 4 skill-gap decision register](YEAR_4_SKILL_GAP_DECISION_REGISTER.md) — compares five proposed advanced outcomes with the 35-ID catalogue; no new IDs or learner-facing Year 4 content approved.
- [Year 4 graduate outcome and evidence review](YEAR_4_GRADUATE_OUTCOME_EVIDENCE_REVIEW.md) — translates seven proposed outcomes into observable evidence proposals and owner decisions; all remain pending.
- [Year 4 52-week lesson draft specification](YEAR_4_52_WEEK_LESSON_DRAFT_SPECIFICATION.md) — task-specific draft briefs for all 52 proposed weeks, including outcomes, worked examples, progressive practice, evidence checks, week-specific error/correction/retrieval checks and access/safety notes; reconciled against the canonical lesson schema but not canonical lessons or an active route.

## GitHub issue reconciliation

The execution order keeps the repository-wide issue crosswalk. Current open issue records map to canonical work as follows: #297 → CI-12; #176 → SEC-02; #18 → QA-06; #89 → QA-01/QA-02; #9 and #10 → QA-03. Do not duplicate their task status in this index. Closed Issue #69's delivered M7.2 tagging/exposure scope must not remain unchecked in the roadmap.

## Rules for future updates

1. Update the live tracker whenever audit scope, priority, status or acceptance evidence changes.
2. Generate mapping inventories from the active release; never hand-edit totals independently of the source JSON.
3. Keep historical reports immutable as historical evidence. If a new analysis is needed, create a dated report and link it here.
4. Distinguish generated inventory from human review. A listed association is not evidence that the mapping is correct.
5. When a new immutable curriculum release is published, update this index and tracker in the same documentation PR as the release evidence.
6. Preserve stable IDs, learner evidence and immutable release semantics. Do not infer prerequisites or mastery from week order.
7. Update the source baseline only from the actual merged main SHA; record post-merge CI as pending until its exact-SHA run concludes.
8. A dated historical report may retain old counts and release IDs, but its historical status must be explicit and its current replacement must be linked here.

## Reconciled source counts

| Measure | curriculum-v1.0.13 snapshot (historical) |
|---|---:|
| Lessons | 152 (52 Year 1, 52 Year 2, 48 Year 3+) |
| Exercises | 608 |
| Stable skill IDs | 35 |
| Lesson-to-skill associations | 393 |
| Unknown skill references | 0 |
| Formal lesson prerequisites | 0 |
| Lessons with prior-topic refresh | 44 |
| Prior-topic refresh records | 87 |
| Assessment profiles | 35, all draft |


## Current Year 3 checkpoint release — merged

The historical `curriculum-v1.0.18` release merged in PR #307 and added eight formative midpoint/capstone checkpoints across the four optional Year 3 routes. PR #305 merged the Year 3 skill-progression audit, prerequisite decision register and proposed Year 4 blueprint. PR #307 exact-head curriculum validation and GuitarLab CI passed; both exact merge-SHA curriculum validation and GuitarLab CI passed. PR #308 then reconciled this documentation on main at `6e478a222058548a175af3054c7cc8f9ba9f0dfd`; its exact-head GuitarLab CI passed.


## Year 3 progression and Year 4 planning artifacts

- [Year 3 Skill Progression Audit](YEAR_3_SKILL_PROGRESSION_AUDIT.md) — source-derived inventory of stable skills, lesson exposure and mapping counts; human review remains required.
- [Year 3 Prerequisite Decision Register](YEAR_3_PREREQUISITE_DECISION_REGISTER.md) — 48 lesson-level dependency decisions; candidate matches do not create prerequisites or learner gates.
- [Year 4 Advanced Curriculum Blueprint](YEAR_4_ADVANCED_CURRICULUM_BLUEPRINT.md) — proposed 52-week advanced route, not an active learner curriculum.
- [PR #305](https://github.com/leenusdarnal/guitarlab/pull/305) merged these audit and planning artifacts.
- [PR #307](https://github.com/leenusdarnal/guitarlab/pull/307) merged the Year 3 formative midpoint and capstone checkpoints as release v1.0.18.


## Documentation baseline reconciliation — PR #314

PR [#314](https://github.com/leenusdarnal/guitarlab/pull/314) reconciled the tracker and this index to the PR #313 merge baseline. Its exact-head GuitarLab CI passed; the subsequent `main` workflow [#48717797172](https://github.com/leenusdarnal/guitarlab/actions/runs/48717797172) completed successfully on merge SHA `5180cb6bafb1bf107cdf81e4bdacdbc16b33dbb2`. The live tracker and index now identify this as the latest verified main baseline. No curriculum source, release, lesson, mapping, prerequisite, assessment profile, migration or learner record changed.

## Year 1 second-pass authoring — merged curriculum-v1.0.19

The merged v1.0.19 release remediates the 38 Year 1 lessons whose second-pass fields retained generic wording. It replaces their transfer objective, four lesson success criteria, recall/application/reflection exercise checks, three retrieval prompts, four mistake/correction pairs and listening cues with task-specific evidence. A regression validator is included in npm run curriculum:validate. The change preserves stable lesson/exercise/skill IDs and the v1.0.18 learner-history boundary. This entry describes merged and engineering-validated authoring; independent instructor review is still open.


## Active curriculum release reconciliation — PR #316 — 11 December 2026

PR #316's merge commit `5305226d7f9c8d31f8c303238f628793788a277b` established the curriculum-content source baseline for active release `curriculum-v1.0.19`, parented to `curriculum-v1.0.18`, and describes the 38-lesson Year 1 second-pass authoring batch. Its exact merge-SHA GuitarLab CI and curriculum validation passed (runs [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088)). Current repository main advanced in PR #317 to `9c4eee4666e5524bee6bb73e47fd22c801913d22`; exact-main GuitarLab CI [#48734823272](https://github.com/leenusdarnal/guitarlab/actions/runs/48734823272) passed. The previous section that labels v1.0.19 as proposed and v1.0.18 as active is historical and must not be treated as current status. Rebuild the mapping register and source counts against the active release rather than carrying forward v1.0.16/v1.0.18 counts without verification. Qualified instructor review is still required; automated validation is not musical approval.

### Curriculum-content source baseline — PR #316 merged, 11 December 2026

- Curriculum-content source SHA: `5305226d7f9c8d31f8c303238f628793788a277b`.
- Current main SHA: `9c4eee4666e5524bee6bb73e47fd22c801913d22` (PR #317 merge); exact-main GuitarLab CI [#48734823272](https://github.com/leenusdarnal/guitarlab/actions/runs/48734823272) passed.
- Active immutable curriculum release: `curriculum-v1.0.19` (machine-readable source: `content/curriculum/release.json`).
- PR #316 completes the Year 1 second-pass authoring batch for 38 lessons and passes exact merge-SHA main GuitarLab CI [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and curriculum validation [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088).
- The prior v1.0.13/v1.0.16 counts and the prior paragraph calling v1.0.19 proposed are historical evidence only. Regenerate all current counts and the lesson-to-skill mapping register from v1.0.19 before treating their totals as current.
- PR #316 does not provide instructor approval. The 35 assessment profiles remain draft; the 393 mapping dispositions, Year 3 prerequisite sequence decisions and Year 4 G1–G4 gates remain pending qualified review.


## Active release update — curriculum-v1.0.19 (PR #316 merged 11 December 2026)

The authoritative release manifest now points at `curriculum-v1.0.19` and the 38-lesson Year 1 second-pass authoring batch. Exact merge-SHA GuitarLab CI and curriculum validation passed on `5305226d7f9c8d31f8c303238f628793788a277b`. The v1.0.18 checkpoint-release description remains historical. Mapping inventory counts and the source-aligned register must be regenerated against the active source files; the legacy v1.0.16 register is no longer the active-release register.


## Current source-derived inventory — curriculum-v1.0.19 — 11 December 2026

| Measure | Current source value |
|---|---:|
| Year 1 lessons / exercises / associations | 52 / 208 / 101 |
| Year 2 lessons / exercises / associations | 52 / 208 / 120 |
| Year 3 specialist lessons / exercises / associations | 48 / 192 / 172 |
| **Total lessons / exercises / associations** | **152 / 608 / 393** |
| Stable skill identifiers | 35 |
| Assessment profiles | 35 (all draft) |

These counts are regenerated from the v1.0.19 source files. The v1.0.16 register remains historical; the current v1.0.19 mapping register must be generated from the new release and all 393 associations remain pending qualified review.