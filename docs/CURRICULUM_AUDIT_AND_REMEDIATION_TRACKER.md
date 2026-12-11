# GuitarLab Curriculum Audit & Remediation Tracker

**Status:** In progress — active merged release `curriculum-v1.0.19` includes Year 1 second-pass task-specific authoring (PR #316). Year 1 and Year 2 authoring batches are delivered; mapping dispositions, prerequisite decisions, draft assessment-profile decisions and qualified musical review remain open. PR #313's Year 4 outcome/evidence framework and 52-week draft specification remain proposal-only. 
**Audit date:** 2026-12-11  
**Baseline branch:** `main`  
**Current main baseline:** `5408b1af6670a0582aad69fa3067dd726bb1636a` (PR #325 merge); exact-merge-SHA GuitarLab CI [#48831748111](https://github.com/leenusdarnal/guitarlab/actions/runs/48831748111) passed all three required jobs.  
**Curriculum-content source baseline:** PR #316 merge `5305226d7f9c8d31f8c303238f628793788a277b`; exact merge-SHA GuitarLab CI [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and curriculum validation [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088) passed.  
**Active merged curriculum release:** `curriculum-v1.0.19`  
**Latest completed content release:** PR #316 merged as `curriculum-v1.0.19`; PR #307 remains the historical Year 3 checkpoint release `curriculum-v1.0.18`; PRs #305, #312 and #313 added Year 3/Year 4 audit and proposal artifacts.  
**Scope:** 152 authored lessons across Year 1, Year 2 and four optional Year 3 specialisations

## Recent curriculum release history — 10 December 2026 (historical entries)

- PR [#303](https://github.com/leenusdarnal/guitarlab/pull/303) merged the full Year 2 52-week authoring release `curriculum-v1.0.16` at `7c963dba968091b5c2ef9403ff43273d18ce06ba`.
- The release contains 52 Year 2 lessons and 208 Year 2 exercises; the repository-wide inventory remains 152 lessons, 608 exercises, 35 stable skill IDs and 393 lesson-to-skill associations.
- PR [#304](https://github.com/leenusdarnal/guitarlab/pull/304) merged Year 3 route-specific readiness foundations, optional enrichment and fresh formative diagnostics as immutable release `curriculum-v1.0.17`, parented to v1.0.16.
- The additive v1.0.17 migration was generated and committed by the release finalizer workflow. Existing release rows and learner history remain unchanged.
- PR #304 CI exposed release-manifest, taxonomy-version, migration-artifact and Svelte keyed-each issues. These were corrected before merge; the final merge-SHA curriculum validation passed. PR #307 reconciled the v1.0.18 catalog/profile/taxonomy references, stale specialist version assertion and generated migration artifacts.
- The v1.0.16 mapping register is retained as a historical snapshot of 152 lessons, 35 skill IDs and 393 associations; all associations in that snapshot remain pending evidence-based human review.
- Year 2 authoring is complete in PR #303; qualified guitar-instructor review of musical examples, playability, ergonomics and accessibility remains open.

> This file remains the sole live curriculum checklist. A structurally valid lesson, clean generic-template scan or green CI run does not alone prove musical accuracy, pedagogical effectiveness, approved mappings or learner mastery.

**Documentation navigation:** [Curriculum Documentation Index](CURRICULUM_DOCUMENTATION_INDEX.md) identifies authoritative current sources and historical reports. [Curriculum v1.0.16 Lesson-to-Skill Mapping Register](CURRICULUM_V1_0_16_LESSON_SKILL_MAPPING_REGISTER.md) is a historical inventory only. The current `CURRICULUM_V1_0_19_LESSON_SKILL_MAPPING_REGISTER.md` is generated from active v1.0.19 source; all 393 associations start Pending evidence review and still require qualified dispositions; see CURR-P1-06 and Stage 3 in [Execution Order](EXECUTION_ORDER.md). [Curriculum supplementary resource register](CURRICULUM_SUPPLEMENTARY_RESOURCE_REGISTER.md) records external resources and optional alignment. None of these replaces this tracker or approves mappings.

---

## 1. Current executive status

**Overall assessment:** All 152 canonical lesson records are structurally present in the active release `curriculum-v1.0.19`. Year 1 second-pass authoring (PR #316) and Year 2 authoring (PR #303) are merged and exact-SHA CI/curriculum validation passed. The current generated source inventory reports 608 exercises, 393 lesson-to-skill associations and 35 stable skills. These are structural source facts, not qualified instructor approval. The current live work is evidence-based mapping disposition, prerequisite decisions, skill progression/retention review, draft assessment-profile review and qualified musical/pedagogical/accessibility review. Year 4 remains proposal-only.

### Current source inventory — curriculum-v1.0.19

| Measure | Current source value |
|---|---:|
| Authored lessons | 152 (52 Year 1, 52 Year 2, 48 Year 3 specialist) |
| Authored exercises | 608 |
| Lesson-to-skill associations | 393 (all resolve to the catalogue) |
| Stable skill IDs | 35 |
| Assessment profiles | 35 (all draft; no automated decisions approved) |
| Formal lesson prerequisites | 0 / 152 (no hard gating is currently configured) |
| Year 3 specialist route lessons | 48 (12 per route) |

### Authoring completion versus quality review

| Workstream | Authoring / implementation state | Remaining quality gate |
|---|---|---|
| Year 1 | 52 / 52 lessons, including 38 second-pass remediations, merged in v1.0.19 | Qualified musical, ergonomic, pedagogical, accessibility and rights review |
| Year 2 | 52 / 52 authored in v1.0.16; current v1.0.19 inventory preserves all records | Qualified instructor / curriculum-owner review |
| Year 3 specialist routes | 48 / 48 authored; v1.0.18 progression checkpoints retained under v1.0.19 | Qualified lesson review, all 172 mapping dispositions, 48 prerequisite sequence decisions |
| Year 4 | Seven graduate-outcome proposals and 52-week authoring briefs exist | All seven outcome decisions, six taxonomy/portfolio decisions and G1–G4 approval before canonical authoring |

### Active curriculum quality blockers

- **393 mapping dispositions:** every lesson-to-skill association needs an evidence-backed Keep / Remove / Clarify / Owner decision against objectives, teaching, worked example, exercise, success criterion and checkpoint. The v1.0.16 register is historical. The active v1.0.19 source inventory is calculated in this tracker; generating a dedicated v1.0.19 register remains an open task.
- **48 Year 3 prerequisites:** decide Hard prerequisite / Optional non-blocking refresher / No dependency with rationale. Do not infer from week order or shared tags. All current prerequisite arrays are empty and remain non-gating.
- **35 assessment profiles:** all remain draft, `automatedDecisionStatus: not_approved`. Four `humanReviewRequired: false` flags (`ear.intervals`, `fretboard.natural-notes`, `fretboard.octaves`, `fretboard.string-map`) require explicit governance reconciliation.
- **Year 4 proposal gates:** seven graduate outcomes, six taxonomy/portfolio choices and the 52 proposed weekly briefs are not canonical lesson content. No Year 4 route, skill IDs, prerequisite gate, release or migration may be created before outcome/skill-gap approval and Year 3 dependency review.
- **Human review:** green schema validation, stable IDs, source-level generic-template checks and CI are engineering evidence only; they do not establish musical correctness, playability, safe technique, sound pedagogy, accessibility or copyright suitability.


**Curriculum-content source baseline:** PR #316 merge SHA `5305226d7f9c8d31f8c303238f628793788a277b`; active release `curriculum-v1.0.19`; exact merge-SHA GuitarLab CI [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and curriculum validation [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088) passed. Current repository main is PR #317 merge SHA `9c4eee4666e5524bee6bb73e47fd22c801913d22`; exact-main GuitarLab CI [#48734823272](https://github.com/leenusdarnal/guitarlab/actions/runs/48734823272) passed.

---


**Overall assessment:** The curriculum has 152 structurally complete lesson records, but content specificity, evidence-backed mapping decisions, progression review and qualified human musical review remain incomplete. The figures below are the last strict-scan baseline from `curriculum-v1.0.13`; they have not yet been recomputed across all subsequent releases. Do not treat them as a current post-remediation count. The strict authoring scan below checks repeated generic templates in objectives, explanation, criteria, exercises, retrieval and correction fields; it is not a substitute for a full pedagogical or musical review.

| Measure | Current release |
|---|---:|
| Authored lessons | 152 (52 Year 1, 52 Year 2, 48 Year 3+) |
| Authored exercises | 608 |
| Lessons with no detected generic template in scanned fields | 68 / 152 (44.7%) |
| Year 1 strict authoring status | 14 / 52 clear; 38 need second-pass template remediation |
| Year 2 strict authoring status (v1.0.13 historical scan) | 6 / 52 clear; 46 needed task-specific authoring |
| Year 3+ task-specific lessons | 48 / 48; no generic template matches in the scan |
| Year 2 v1.0.16 authoring pass | 52 / 52 lesson records; Weeks 7–52 task-specific authoring completed, pending PR validation and instructor review |
| Skill catalogue | 35 stable identifiers |
| Lesson-to-skill associations | 393 (all resolve to the catalogue) |
| Formal lesson prerequisites | 0 / 152; deliberate decisions still required |
| Prior-topic refresh coverage | 44 lessons; 87 refresh records |
| Draft assessment profiles | 35; none approved for automated grading |

### Year 3 specialist authoring

| Route | Task-specific lessons | Remaining |
|---|---:|---:|
| Rock & Blues | 12 / 12 | 0 |
| Fingerstyle & Acoustic | 12 / 12 | 0 |
| Jazz & Harmony | 12 / 12 | 0 |
| All-Round Musician | 12 / 12 | 0 |
| **Total** | **48 / 48** | **0** |

**Current blockers:** The `instrument.fretting` assessment profile remains draft and needs curriculum-owner / guitar-instructor review. All 393 lesson-to-skill associations still need a recorded evidence-based disposition. The prerequisite model, skill progression/retention audit and broader instructor review also remain open. PR #294 completed the Year 1 task-specific rewrite, but a second-pass source scan found residual generic objectives, criteria, exercise success statements, retrieval prompts and correction patterns in 38 Year 1 lessons. A schema validator pass confirms structural integrity only; it does not prove musical accuracy or instructional quality.

## 2. Priority definitions and workflow

### Priority

- **P0 — Correctness blocker:** Teaches or assesses the wrong concept, has an unsupported mapping, or has a materially misleading checkpoint. Resolve before declaring the affected route reliable.
- **P1 — Curriculum completion:** Missing task-specific authoring, progression, mapping decisions or specialist-route requirements.
- **P2 — Quality and maturity:** Assessment refinement, practice analytics, documentation alignment and longer-term quality automation.

### Task status

Use one status for each tracked item:

- `Not started`
- `In progress`
- `Blocked — owner decision`
- `Ready for review`
- `Done`
- `Deferred` (requires a reason and review date)

**Definition of done:** A task is not Done when code or JSON has merely been edited. It must be merged, pass the applicable validation, preserve stable IDs and learner-history compatibility, and have its evidence recorded in this document.

### Required change discipline

1. Preserve stable lesson IDs, week IDs and existing skill IDs unless an explicitly reviewed versioned migration approves a change.
2. Never infer or rewrite personal learner progress, assessment attempts, recordings or mastery history.
3. Do not award mastery from lesson completion, practice duration, streaks or a single take.
4. Do not promote draft skill profiles to automated grading without separate validation and approval.
5. Make curriculum edits in small, reviewable batches. Keep related changes together and merge in the agreed priority order.
6. Keep outline cards, authored lesson records, skill mappings, release manifests and migration snapshots consistent.
7. A validator pass confirms data integrity; it does not prove musical accuracy or instructional quality.

---

## 3. P0 — Correct known instructional errors

These are the first remediation items. Inspect the full lesson before changing it.

### CURR-P0-01 — Year 1 Week 2: Clear single notes

**Original pre-v1.0.7 finding:** The focus and checkpoint were about fretting-hand fundamentals, clean tone and relaxed pressure, but the mappings named `harmony.triads` and `harmony.voice-leading`, and the explanation/exercise included unrelated harmony material. Release v1.0.7 rewrote the lesson and replaced those mappings with `instrument.fretting`.

- [x] Rewrite the key idea and plain-language explanation around clean fretting, minimum effective pressure and relaxed movement.
- [x] Rewrite the demonstration and exercises to teach finger placement, note clarity, buzzing diagnosis and two-hand coordination.
- [x] Replace unrelated theory prompts with concrete single-note tasks and observable correction steps.
- [x] Define task-specific criteria for note clarity, pressure, coordination and comfort.
- [x] Resolve the mapping only after the skill-catalogue decision below; do not force-fit an unrelated skill.
- [x] Confirm outline checkpoint and authored lesson checkpoint remain identical.
- [ ] Record a guitar-instructor review of the exercise and fret/string examples.

**Decision included in merged release v1.0.7:** Remove both unsupported harmony mappings and add `instrument.fretting` as a focused instrument skill. The ID is consistent with the instrument-skill example already documented in `CURRICULUM_CONTENT_MODEL.md`. Its assessment profile remains draft, requires human review and has no automated grading approval.

**Acceptance evidence:** A reviewer can follow the lesson and learn the stated clean-note skill without being asked to perform unrelated chord theory; every mapped skill has direct task evidence.

**Status:** Ready for curriculum-owner / guitar-instructor review (v1.0.7)

### CURR-P0-02 — Year 1 Week 20: Play with expression

**Original pre-v1.0.7 finding:** The explanation and focused exercise contained unrelated music-theory/root-formula language despite a focus on slides, bends, dynamics and phrasing. Release v1.0.7 rewrote the lesson around expressive note movement, target pitch, timing, dynamics and phrase shape, retaining the supported `lead.phrasing` and `technique.bends` mappings.

- [x] Rewrite the explanation so it teaches expressive note movement, target pitch, timing, dynamics and phrase shape.
- [x] Add specific slide and bend demonstrations with playable note/fret examples.
- [x] Make the focused exercise practise the intended expressive technique rather than chord formulas.
- [x] Define task-specific criteria for intonation, timing, articulation, dynamics and comfort.
- [x] Confirm that `lead.phrasing` and `technique.bends` are justified by the actual learner tasks; document slides/dynamics as uncovered outcomes if no current ID fits.
- [x] Check the accessible alternative preserves the expressive learning goal.

**Acceptance evidence:** The whole lesson teaches and assesses expression; no unrelated harmony instructions remain; current stable lesson ID is preserved.

**Status:** Ready for curriculum-owner / guitar-instructor review (v1.0.7)

### CURR-P0-03 — Year 2 Week 1: Fretboard map 1

**Original pre-v1.0.7 finding:** The focus/worked example limited the exercise to low E and A through fret 5, while the checkpoint used the ambiguous phrase “every natural note to fret 5”. Release v1.0.7 aligned the focus, worked examples, exercises and checkpoint to one explicit string/fret scope.

- [x] Decide whether the intended scope is low E and A only or a wider set of strings.
- [x] Align focus, objectives, demonstration, exercises, worked examples and checkpoint to the same string/fret scope.
- [x] Make the independent recall task test the exact scope taught.
- [x] Keep the checkpoint aligned between the outline and authored lesson.

**Acceptance evidence:** A learner can tell exactly which strings and frets are included, and the demonstrated notes cover the complete stated task.

**Status:** Ready for curriculum-owner / guitar-instructor review (v1.0.7)

### CURR-P0-04 — Year 2 Week 2: Octaves across adjacent string sets

**Original pre-v1.0.7 finding:** The lesson taught octave relationships but did not map to `fretboard.octaves`. Release v1.0.7 added the supported octave mapping and aligned the task-specific criterion and transfer task.

- [x] Review the complete explanation, exercises and checkpoint for direct octave-skill evidence.
- [x] Add `fretboard.octaves` if the lesson explicitly teaches and assesses octave locations; otherwise document why it is not an assessed outcome.
- [x] Add a task-specific octave criterion and a transfer task across another string set.
- [x] Update the mapping register and coverage audit after the decision.

**Acceptance evidence:** Octave-location teaching, assessment and skill mapping agree; the learner demonstrates the relationship rather than only memorising a shape.

**Status:** Ready for curriculum-owner / guitar-instructor review (v1.0.7)


### CURR-P0-05 — Year 2 Week 35: Interval recognition

**Finding:** The lesson title/focus introduced intervals, but its explanation and focused practice taught chord construction/voicing instead. This was a concept mismatch: the learner could complete the written exercise without learning to hear, sing or locate the stated interval relationships.

- [x] Replace the unrelated chord-voicing explanation with an accurate definition of interval distance in semitones.
- [x] Teach unison, major third, perfect fifth and octave with original single-string fretboard examples from C.
- [x] Add a transfer example from G so learners practise interval distance rather than memorising one fretboard location.
- [x] Align listening, singing/humming, focused practice, musical application and retrieval with the interval outcomes.
- [x] Preserve lesson, week, exercise and skill identifiers; keep the checkpoint identical to the outline.
- [x] Publish the correction as immutable release `curriculum-v1.0.8`, with a corresponding seed migration and no rewriting of earlier learner evidence.

**Acceptance evidence:** PR #286 merged as `89df652c85c43fecbb8e12ab6a98ed0f9d825957`; curriculum validation and required GuitarLab CI passed. The lesson now practises unison (0), major third (4), perfect fifth (7) and octave (12 semitones) from C and G.

**Status:** Done in release v1.0.8; guitar-instructor review remains open.

---

## 4. P1 — Finish Year 3 specialist authoring

All Year 3 lessons must meet the same instructional contract. Keep the four route goals and stable week IDs.

### CURR-P1-01 — Jazz & Harmony Weeks 9–12

**Current remaining lessons:** 0 / 4. All four lesson records are authored in the active Year 3 specialist lesson source.

- [x] Week 9 — Chord-tone soloing: specify the chord progression, target chord tones, timing at changes and a playable solo exercise.
- [x] Week 10 — Tune learning workflow: teach a repeatable listening, form, bass, melody, harmony and recall process; include an original short tune example.
- [x] Week 11 — Reharmonisation: demonstrate a clear original progression, at least one justified reharmonisation option and voice-leading comparison.
- [x] Week 12 — Path capstone: define a coherent performance/analysis brief with measurable musical criteria and a delayed reflection.
- [x] Make objectives, explanations, demonstrations, four exercises, criteria, corrections, retrieval and accessible alternatives route-specific.
- [ ] Review skill mappings against what the learner actually demonstrates. Do not retain `harmony.open-chords` merely as a generic harmony label.
- [ ] Check chord spelling, voicing feasibility, harmonic function and voice-leading with a qualified reviewer.

**Acceptance evidence:** 12 Jazz & Harmony lesson records exist across Weeks 1–12; all four Week 9–12 lessons satisfy the checked lesson-content structure. The 48-lesson Year 3 source scan and 172-association inventory are recorded in [Year 3 implementation completion report](YEAR_3_IMPLEMENTATION_COMPLETION_REPORT.md).

**Status:** Authoring done in merged PR #288; mapping disposition and qualified musical review remain open.

### CURR-P1-02 — All-Round Musician Weeks 1–12

**Current remaining lessons:** 0 / 12. All twelve lesson records are authored in the active Year 3 specialist lesson source.

- [x] Week 1 — Listening journal: give a structured listen / notice / describe / compare prompt.
- [x] Week 2 — Ear intervals: define the interval set, reference note, direction and instrument/voice response.
- [x] Week 3 — Sight-reading routine: distinguish staff notation from TAB and provide a readable original excerpt.
- [x] Week 4 — Harmony analysis: use an original progression with chord quality, function and evidence prompts.
- [x] Week 5 — Transposition: demonstrate a progression moved to a new key with verifiable note/chord changes.
- [x] Week 6 — Musicianship review: integrate listening, reading, harmony and performance with separate criteria.
- [x] Week 7 — Arranging texture: compare at least two contrasting textures using an original musical seed.
- [x] Week 8 — Recording feedback: provide an actionable review process that distinguishes audible evidence from subjective preference.
- [x] Week 9 — Songwriting form: teach motif, section contrast, repetition and an intentional ending.
- [x] Week 10 — Ensemble preparation: include count-ins, cues, listening, role awareness and recovery.
- [x] Week 11 — Teaching a skill: require a clear explanation, demonstration, learner check and correction sequence.
- [x] Week 12 — Path capstone: integrate route outcomes into an original, assessable musical presentation.
- [x] Replace generic objectives and generic checkpoints with task-specific material in every lesson.
- [ ] Review the existing mappings, especially broad `harmony.open-chords` labels where no open-chord task is actually taught.
- [ ] Review the whole route for appropriate sequencing and a coherent progression from listening to independent musicianship.

**Acceptance evidence:** All twelve lessons exist with three objectives, four exercises, five success criteria, correction guidance, retrieval, musical application, accessible alternative and checkpoint. The source scan is documented in [Year 3 implementation completion report](YEAR_3_IMPLEMENTATION_COMPLETION_REPORT.md).

**Status:** Authoring done in merged PR #288; mapping disposition, sequence review and qualified musical review remain open.

### CURR-P1-03 — Year 3 route entry requirements

- [x] Define route-specific recommended readiness foundations for Rock & Blues, Fingerstyle & Acoustic, Jazz & Harmony and All-Round Musician.
- [x] Distinguish shared essential foundations from optional enrichment using existing stable skill IDs.
- [x] Add route readiness guidance to the Year 3 specialisation outline and public route directory.
- [x] Provide route-specific formative diagnostic tasks without importing prior learner history.
- [x] Preserve route access: readiness guidance is not a pass/fail test, calendar lock or mastery gate.
- [x] Publish the route metadata as immutable release `curriculum-v1.0.17`, parented to v1.0.16.
- [x] Complete implementation CI, generated migration verification and rendered browser acceptance in the merged release sequence.
- [ ] Obtain qualified guitar-instructor / curriculum-owner review of each route's foundations, diagnostic and optional enrichment.

**Implementation evidence:** PR #304 introduced `entryReadiness` metadata for all four routes and rendered it in the public route directory. PR #307 then published v1.0.18 with eight formative checkpoints. Exact v1.0.18 merge-SHA curriculum validation [#48386500304](https://github.com/leenusdarnal/guitarlab/actions/runs/48386500304) and GuitarLab CI [#48386500549](https://github.com/leenusdarnal/guitarlab/actions/runs/48386500549) passed. Readiness remains advisory; no route gates or mastery decisions are introduced.

**Status:** Implementation and CI done; qualified instructor / curriculum-owner review remains open.

### CURR-P1-10 — Year 3 formative checkpoints and source-contract reconciliation

- [x] Add a formative Week 6 midpoint checkpoint for each of the four specialist routes.
- [x] Add a formative Week 12 capstone checkpoint for each of the four specialist routes.
- [x] Preserve stable route, week, lesson, exercise and skill IDs; do not add mastery gates or rewrite learner history.
- [x] Verify all 48 Year 3 lesson IDs are unique and grouped as 12 lessons per route.
- [x] Verify all 172 Year 3 skill associations resolve to the 35-ID catalogue.
- [x] Verify all 48 lessons contain the checked objective, exercise, criteria, correction, retrieval, musical-application, accessibility and checkpoint fields.
- [ ] Complete evidence-based disposition of all 172 Year 3 associations.
- [ ] Complete all 48 lesson-level prerequisite / optional refresher / no-dependency decisions.
- [ ] Complete qualified musical, ergonomic, accessibility and route-readiness review.

**Acceptance evidence:** Source inventory and limitations are recorded in [Year 3 implementation completion report](YEAR_3_IMPLEMENTATION_COMPLETION_REPORT.md). The source scan is structural, not proof of musical correctness or learner mastery.

**Status:** Engineering/source-contract checks done; human evidence and instructor gates remain open.

---

## 5. P1 — Complete Year 1 and Year 2 lesson authoring

### CURR-P1-04 — Year 1 second-pass authoring quality (38 residual lessons)

PR #294 completed the first task-specific authoring pass across all 52 Year 1 lessons. PR #316 subsequently completed the second-pass remediation for all 38 audited records in active release `curriculum-v1.0.19`.

- [x] Replace the repeated third objective in all 38 affected lessons with a distinct transfer/application outcome.
- [x] Replace four repeated generic success-criteria statements per lesson with 152 observable, task-specific criteria.
- [x] Replace recall, musical-application and reflection exercise success statements with 114 task-specific checks.
- [x] Replace the three generic retrieval prompts per lesson with 114 lesson-specific prompts.
- [x] Replace the four generic mistake/correction pairs per lesson with 152 task-linked errors and corrective actions.
- [x] Make listen-and-notice cues task-specific and align worked-example success suffixes to authored evidence.
- [x] Preserve all 52 lesson IDs, 208 exercise IDs, 35 skill IDs, mappings, outline checkpoint text and learner-history boundaries.
- [x] Add the second-pass regression validator to `npm run curriculum:validate`.
- [x] Verify migration/snapshot/journal and unchanged previous release rows.
- [x] Pass PR-head GuitarLab CI [#48729492690](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492690) and curriculum validation [#48729492451](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492451).
- [x] Pass exact-merge-SHA main GuitarLab CI [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and curriculum validation [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088).
- [ ] Obtain qualified instructor approval for musical examples, playability, ergonomics, accessibility and reference/rights.

**Source evidence:** PR [#316](https://github.com/leenusdarnal/guitarlab/pull/316), merge SHA `5305226d7f9c8d31f8c303238f628793788a277b`. The regression scan covers the exact 38-week target set and the previously generic fields; it is not a full musical-quality judgement.

**Status:** DONE — authoring and automated validation; qualified human musical review remains open.

### CURR-P1-05 — Year 2 task-specific authoring

**Status:** Done in PR #303 (merged; active release `curriculum-v1.0.16`).

- [x] Complete all 52 Year 2 weeks; Weeks 1–6 retain their prior authored material and Weeks 7–52 receive week-specific authoring.
- [x] Provide task-specific objectives, explanations, worked examples, demonstrations, exercises, musical applications, observable success criteria, corrections, accessible alternatives and retrieval tasks.
- [x] Make all 52 Year 2 outline practice exercises actionable and align the outline source version to 1.1.2.
- [x] Align guided-demonstration blocks with their canonical step arrays.
- [x] Preserve all 52 lesson IDs, 208 exercise IDs, 35 stable skill IDs, existing mappings and outline checkpoint text.
- [x] Publish immutable release `curriculum-v1.0.16` with additive migration `0016_curriculum_release_1_0_16.sql`; preserve previous release rows and learner history.
- [x] Rebuild the source-aligned v1.0.16 mapping inventory: 152 lessons, 35 skills, 393 associations and zero unknown skill references.
- [x] Verify no matches for the checked generic authoring patterns across final Year 2 records. This narrow scan is not a complete quality or instructor review.
- [ ] Complete independent guitar-instructor / curriculum-owner review of Year 2 musical examples, playability, ergonomics and accessibility.

**Acceptance evidence:** PR #303 merged at `7c963dba968091b5c2ef9403ff43273d18ce06ba`. Exact-merge-SHA GuitarLab CI [#48373677122](https://github.com/leenusdarnal/guitarlab/actions/runs/48373677122) and browser acceptance [#48373677217](https://github.com/leenusdarnal/guitarlab/actions/runs/48373677217) passed. Content inventory confirms 52 Year 2 lessons and 208 Year 2 exercises.

**Status:** Done — engineering/content authoring and merge complete; qualified musical review remains open.


---


### Lesson-level checkbox appendix — superseded

The historical per-week checkbox tables below were based on the pre-PR #294 authoring pool and are no longer a valid status source. They are intentionally removed rather than silently carrying forward stale checkboxes.

Current lesson-level authoring status is:
- Year 1: 52 core lesson rewrites merged in PR #294; 14 lessons have no detected residual generic template, while 38 require second-pass remediation under CURR-P1-04.
- Year 2: 52 / 52 task-specific authoring completed in merged v1.0.16; qualified musical review remains open under CURR-P1-05.
- Year 3+: all 48 lessons have no detected generic template in the scanned fields; qualified musical and mapping review remains open.

The exact lesson IDs and source records remain in the three authored lesson JSON files. Future lesson-level checklists must be generated from the active release and must not duplicate or override these task summaries.

---

## 6. P1 — Complete the lesson-to-skill mapping audit

### CURR-P1-06 — Rebaseline the mapping register to active v1.0.19

**Current finding:** `docs/M7_2_LESSON_SKILL_MAPPING_REGISTER.md` and `docs/CURRICULUM_V1_0_16_LESSON_SKILL_MAPPING_REGISTER.md` are historical snapshots. The current `docs/CURRICULUM_V1_0_19_LESSON_SKILL_MAPPING_REGISTER.md` has now been generated from the active v1.0.19 manifest, lesson files and skill catalogue at main snapshot `5408b1af6670a0582aad69fa3067dd726bb1636a`.

- [x] Generate a 152-row register from the active v1.0.19 lesson sources (`CURRICULUM_V1_0_19_LESSON_SKILL_MAPPING_REGISTER.md`).
- [ ] Review every current skill association and record an evidence-backed disposition; the generated inventory currently labels all 393 associations **Pending evidence review**.
- [x] Capture source evidence cues from lesson focus, objective, key idea, worked example and checkpoint where available; reviewers must still inspect full lesson blocks before deciding.
- [ ] Record explicit human dispositions: Keep, Remove, Clarify or Owner decision.
- [x] Separate the generated evidence inventory from advisory lexical screens and historical mapping decisions.
- [x] Record current totals and the active release ID at the top of the register.
- [x] Reconcile current documentation navigation and distinguish the historical register from the current generated inventory.

**Acceptance evidence:** The new v1.0.19 register must match all 152 lessons and all 393 associations; every association ultimately has a human-reviewed rationale and disposition or a clearly assigned owner decision.

**Status:** INVENTORY GENERATION COMPLETE — 152 unique lessons, 393 associations, 35 catalogue IDs and zero unknown references. All 393 associations remain Pending evidence review; qualified instructor/curriculum-owner dispositions remain open.

### CURR-P1-07 — Review all mapping associations

- [ ] Review all lesson-to-skill associations against the actual authored lesson, not just its title or a keyword match.
- [ ] Resolve every remaining `harmony.open-chords` association where open-chord formation is incidental or absent.
- [ ] Review high-risk groups: triads, voice leading, ear rhythm, fingerstyle thumb independence and pentatonic skills.
- [ ] Check the Year 1 Week 2 unresolved clean-fretting mapping.
- [ ] Verify that review / capstone lessons show evidence for recording, recovery and repertoire where those skills are mapped.
- [ ] Review sparse coverage for octave navigation, chord transitions, power chords, barre chords, bends, alternate picking, string crossing and legato.
- [ ] Record missing capabilities separately from mapping errors; do not create new IDs simply to balance counts.
- [ ] Obtain curriculum-owner approval for disputed or consequential changes.
- [ ] Add mapping decisions to a versioned release and preserve historical learner evidence.

**Acceptance evidence:** All 393 associations have a disposition and rationale, unsupported mappings are removed only through approved changes, and missing capabilities are recorded without forced mappings.

**Status:** Not started

---


### CURR-P1-10 — Year 2 Weeks 3–6 task-specific authoring

**Batch scope:** Weeks 3, 5 and 6 require substantive rewrites; Week 4 is retained because its objectives, demonstration and checkpoint are already specific.

- [x] Week 3 — task-specific CAGED map, C-major reference voicings, root locations and octave/shared-root navigation.
- [x] Week 5 — 1–b3–5 minor-triad formula, root position and first inversion with explicit G–B–high-e voicings for Am, Dm and Em.
- [x] Week 6 — evidence-based review of natural-note locations, octave links and triad spelling; time secondary and mastery unclaimed.
- [x] Preserve lesson, week, exercise and existing skill identifiers; align authored checkpoints with the outline.
- [x] Preserve Week 4 without rewriting its authored lesson.
- [x] Prepare immutable release `curriculum-v1.0.14` and additive seed migration; prior release rows and learner evidence remain unchanged.
- [ ] Run curriculum validation, application tests, browser acceptance, formatting, lint, type-check and production build on the final PR head.
- [ ] Verify exact-head CI and post-merge main CI; obtain qualified guitar-instructor review of chord spellings, voicings and fretboard examples.

**Acceptance evidence:** Pending PR and CI. Migration adds v1.0.14 lookup metadata only; it does not update or delete v1.0.13 rows or learner history.

**Status:** In progress — authoring and release candidate prepared; automated validation pending.

## 7. P1 — Define a real learning progression

### CURR-P1-08 — Build the prerequisite model

**Current finding:** The active content model uses lesson IDs in `prerequisites`; all 152 lessons currently have empty arrays. Empty means no hard gate, not that prior knowledge is irrelevant. Year 3 route-readiness guidance now describes essential foundations and optional enrichment, but it does not settle lesson-level dependencies.

- [x] Confirm the existing lesson contract and runtime reference model: prerequisite references are stable lesson IDs.
- [x] Generate a Year 3 review register for all 48 lessons, including current arrays and candidate prior lessons sharing mapped skills.
- [x] Explicitly label candidate references as review hints only; shared mappings and week order do not prove a dependency.
- [ ] Define a documented distinction between hard prerequisite and optional refresher; keep optional refreshers non-blocking.
- [ ] Review each candidate against objectives, demonstrations, exercises and success criteria; record hard prerequisite / optional refresher / no dependency with rationale.
- [ ] Review cross-stage dependencies from Year 1 to Year 2 and from Year 2 to each Year 3 route.
- [ ] Add graph validation for unknown lesson IDs, self-edges and cycles before promoting any dependency.
- [ ] Replace generic Year 3 `priorTopicsToRefresh` text with task-specific retrieval prompts where justified.
- [ ] Ensure recommendations use fresh learner evidence; never infer history or gate route access.

**Evidence:** [Year 3 prerequisite decision register](YEAR_3_PREREQUISITE_DECISION_REGISTER.md) covers 48/48 specialist lessons. No prerequisite array has been changed and no candidate is approved. [Year 3 route readiness](https://github.com/leenusdarnal/guitarlab/pull/304) is merged in v1.0.17.

**Status:** In progress — review inventory prepared; owner decisions and validator / runtime work remain.

---

### CURR-P1-10 — Define and author Year 4 advanced curriculum

- [x] Establish a proposed Year 4 graduate profile that advances artistry and independent musicianship beyond Year 3 specialisation.
- [x] Define a 52-week sequence across six phases: advanced craft, harmony/arrangement, improvisation, composition/orchestration, studio/ensemble and independent artist portfolio.
- [x] Identify likely skill-taxonomy gaps without minting unreviewed stable IDs or overloading existing skill definitions.
- [ ] Obtain curriculum-owner / instructor approval of outcomes, phase boundaries, difficulty and weekly checkpoints.
- [ ] Complete Year 3 prerequisite and progression review before treating Year 4 assumptions as valid.
- [ ] Approve new skill IDs and assessment profiles only where existing IDs cannot accurately represent the outcome.
- [ ] Author 52 self-contained Year 4 lessons and a matching 52-week outline with stable IDs.
- [ ] Integrate Year 4 into schemas, validators, curriculum catalogue, learner UI, tests and immutable release migration.
- [ ] Complete musical, ergonomic, notation, recording, accessibility and copyright review before activation.

**Evidence:** [Year 4 Advanced Guitarist blueprint](YEAR_4_ADVANCED_CURRICULUM_BLUEPRINT.md) defines 52 weeks, six phases, graduate outcomes and release gates. It is not an active learner route and does not change the current 152-lesson count.

**Status:** In progress — architecture and sequence drafted; authoring and approval remain.
 
## 9. P2 — Assessment, practice evidence and taxonomy

### CURR-P2-01 — Improve skill-specific assessment profiles

- [ ] Keep the 35 current assessment profiles in draft until their criteria have been reviewed.
- [ ] Review each profile's assessment mode, criteria, evidence types, retention probe and transfer probe.
- [ ] Define level-appropriate expectations without universal numeric cut scores.
- [ ] Specify when human review is required.
- [ ] Document limitations and accessible alternatives for each assessment type.
- [ ] Separate measured evidence, observed/self-checked evidence, self-report and recording review.
- [ ] Keep automated mastery decisions disabled until evidence validity and reliability are demonstrated.

**Acceptance evidence:** Curriculum-owner and instructor review is recorded for all profiles; no profile is treated as an approved automated pass/fail rubric prematurely.

**Status:** Not started

### CURR-P2-02 — Expand practice taxonomy safely

- [ ] Review current practice-taxonomy coverage against the 608 authored exercises.
- [ ] Expand coverage only in source-reviewed batches.
- [ ] Tag only details explicitly stated by an exercise or its success criterion.
- [ ] Do not infer a string, fret range, technique or topic from a lesson title or generic template.
- [ ] Keep historic taxonomy versions resolvable and do not backfill historic learner observations with guessed tags.
- [ ] Keep exposure counts distinct from exercise completion, correctness, retention and mastery.
- [ ] Add misconception / confusion labels only where an exercise produces deterministic evidence for that misconception.

**Acceptance evidence:** Every new taxonomy tag has an authored-source rationale, versioned compatibility and tests; learner records remain immutable.

**Status:** Not started

### CURR-P2-03 — Improve retention and musical transfer

- [ ] Add delayed checks for high-value skills and review / capstone lessons.
- [ ] Ask learners to retrieve without immediately seeing the lesson explanation.
- [ ] Vary musical context when testing transfer: key, string set, register, rhythm, progression or repertoire.
- [ ] Keep review intervals as configurable heuristics, not claims of universally optimal spacing.
- [ ] Give specific next-step feedback from the learner's evidence rather than from elapsed time alone.

**Acceptance evidence:** Retention and transfer prompts exist for priority skills and do not misrepresent practice exposure as mastery.

---

## 10. Authoring standard and quality gates

Every lesson changed under this tracker must meet this minimum contract:

- [ ] **Objectives:** At least three distinct, observable objectives where appropriate: understand/name, perform, and apply/transfer/create. Do not reuse generic template sentences.
- [ ] **Explanation:** Accurate and specific to this lesson's focus. The explanation must not be copied from an unrelated topic family.
- [ ] **Demonstration:** Ordered steps that tell the learner what to play, listen for, notice and correct.
- [ ] **Worked example:** Concrete notes, strings, frets, chord spellings, rhythm counts, scale formula, phrase or original musical prompt where relevant.
- [ ] **Practice:** Focused exercise, musical application and retrieval are separate and directly relevant to the learning goal.
- [ ] **Success criteria:** Specific enough that a learner or reviewer can tell whether the task was performed successfully.
- [ ] **Evidence type:** Correctly distinguish measured, observed/self-checked, self-reported and recording-reviewed evidence.
- [ ] **Mistakes and corrections:** Include realistic mistakes paired with actionable corrections.
- [ ] **Accessible alternative:** Reduce complexity, range, tempo or duration while retaining the musical intention.
- [ ] **Transfer:** Where appropriate, use a changed context rather than repeating the exact same drill.
- [ ] **Pacing:** Explain that week numbering is an ordering aid, not a seven-day deadline.
- [ ] **Safety:** Include relevant comfort guidance; never diagnose or prescribe treatment.
- [ ] **Copyright:** Use original, learner-created, licensed or public-domain examples. Link to protected commercial material rather than reproducing it.
- [ ] **Privacy:** Keep learner progress, recordings, confidence and assessment history out of public curriculum source files.

### Human musical review

- [ ] Chord spellings and guitar voicings are musically correct and playable.
- [ ] TAB line order, string/fret positions and note names are correct.
- [ ] Rhythm notation, subdivision and bar counts are internally consistent.
- [ ] Scale / mode formulas and chord-tone examples are correct.
- [ ] Prerequisites and difficulty are appropriate for the target stage.
- [ ] Physical instructions are comfortable and avoid unnecessary strain.
- [ ] Accessible alternatives preserve the intended learning outcome.

**Acceptance evidence:** Each content batch has a named reviewer or explicit review record, not just a machine validator result.

---

## 10. Catalogue and documentation alignment

### CURR-P2-04 — Resolve candidate skill-definition gaps

The following are candidates for review, not approved new identifiers:

- [x] Clean fretting / individual-note tone: added `instrument.fretting` in release candidate v1.0.7 after comparing the gap with the instrument skill definitions; final scope approval remains a curriculum-owner review item.
- [ ] Staff notation / sight-reading: `docs/CURRICULUM_CONTENT_MODEL.md` references `notation.staff`, but the active catalogue currently contains only the TAB notation skill. Decide whether staff reading should be represented as a distinct skill or remain optional content outside the current assessable catalogue.
- [ ] Arpeggios: verify whether the content-model example `lead.arpeggios` should be a real catalogue skill or whether current chord-tone / harmony definitions sufficiently cover the outcomes.
- [ ] Slides and dynamics: review whether these are subcriteria under phrasing or require separately assessable skills.
- [ ] Clarify the boundaries of broad skills such as repertoire, open chords, scale patterns and performance recovery.

- [ ] Record the owner decision for each candidate.
- [ ] If new IDs are approved, version the catalogue and all dependent schemas, mappings, assessment profiles, tests and release manifests.
- [ ] Do not change the meaning of an existing skill ID in place.

**Acceptance evidence:** Every candidate has a recorded keep / add / defer decision with rationale and compatibility implications.

**Status:** Not started

### CURR-P2-05 — Reconcile curriculum documentation

- [x] Retain the old mapping register as a dated historical snapshot and create a source-aligned v1.0.13 mapping inventory.
- [x] Distinguish historical findings and release-specific counts from current source facts in the documentation index.
- [x] Add an index that points to the canonical tracker, active release manifest, current lesson datasets, skill catalogue, assessment profiles and generated mapping inventory.
- [ ] Reconcile historical curriculum reports that could be mistaken for live status: the 20 M7.2 snapshot reports and the 3 December audit report carry explicit historical-snapshot banners; the retained M7.2 integrity-plan filename is an authority pointer to the live tracker. Verified on this PR branch; check only after merge and CI.
- [ ] Link the index and tracker from the repository documentation README and the curriculum overview. Implemented on this PR branch; check only after merge and CI.
- [x] Update this tracker after merged batches with PR number, changed lesson IDs, validation result and reviewer evidence where available.

**Acceptance evidence:** The active curriculum tracker and source index identify the current release and canonical sources; dated reports are explicitly historical; entry points direct maintainers to one live tracker. Future documentation changes must preserve these rules.

**Status:** In progress — PR #295 established the initial index and mapping inventory; follow-up PR #296 completes the historical-banner sweep, entry-point links and post-merge evidence reconciliation. Mark Done only after PR #296 merges and its required CI passes. This documentation task does not close any curriculum authoring, mapping, progression, assessment or instructor-review task.

---

## 11. Validation and release checklist

Run the repository's curriculum integrity validation for every curriculum-data batch:

```sh
node scripts/validate-curriculum.mjs
```

Also complete the applicable repository checks for each PR:

- [ ] Prettier / formatting.
- [ ] Type checking and Svelte checks where relevant.
- [ ] Unit and integration tests.
- [ ] Curriculum validator and curriculum-specific tests.
- [ ] Full required CI.
- [ ] Manual learner-flow / browser acceptance where lesson rendering or practice behaviour changes.
- [ ] Guitar / music-content review for substantive musical edits.
- [ ] Release manifest and migration fingerprint checks where curriculum releases or migrations change.

### Curriculum data integrity

- [ ] 52 Year 1, 52 Year 2 and 48 Year 3 lessons remain linked to the correct outline records.
- [ ] Stable lesson IDs and week IDs are unique and unchanged unless specifically approved.
- [ ] Exercise IDs remain unique.
- [ ] Every lesson skill ID exists in the active catalogue.
- [ ] Every skill catalogue entry is deliberately represented or marked as deferred / not currently taught.
- [ ] Prerequisite references are valid and acyclic.
- [ ] All lesson outline checkpoints match their authored lesson counterparts.
- [ ] Release manifests and immutable curriculum snapshots remain consistent.
- [ ] No learner-specific data has entered public content.

**Release acceptance:** All required automated checks pass, all curriculum-owner decisions are recorded, and human musical review is complete for the changed content.

---

## 12. Progress log

Append one entry for every implementation batch. Keep entries chronological; do not rewrite historical evidence.

| Date | PR / commit | Scope / lesson IDs | Validation | Reviewer | Status / notes |
|---|---|---|---|---|---|
| 2026-12-09 | [PR #295](https://github.com/leenusdarnal/guitarlab/pull/295) / documentation reconciliation | Canonical curriculum tracker, source-of-truth index, generated v1.0.13 mapping inventory, docs navigation and engineering baseline | PR merged; post-merge main CI [#48296152028](https://github.com/leenusdarnal/guitarlab/actions/runs/48296152028) failed on exact merge SHA `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886` (Node.js 26 passed; application/curriculum browser acceptance timed out at line 296 during reload) | Documentation review complete for the scoped entry points; qualified musical review remains outstanding | Reconciled live status and historical-document boundaries; no curriculum JSON, mappings, assessment profiles, learner data, migrations, runtime or production settings changed. CI result remains pending. |
| 2026-12-09 | PR #294 / merged release v1.0.13 | All 52 Year 1 lessons; 38 previously generic lessons rewritten | Curriculum validation passed; post-merge GuitarLab CI run [#48287794444](https://github.com/leenusdarnal/guitarlab/actions/runs/48287794444) completed successfully with all three jobs passing | Qualified guitar-instructor review pending | Core task-specific rewrite merged. Follow-up audit found residual generic subfields in 38 lessons; second-pass work tracked under CURR-P1-04. |
| 2026-11-18 | Audit baseline | 152 lessons / 391 mappings | Source metrics inspected | Pending | Tracker created; no curriculum data changed by the audit |
| 2026-12-09 | PR #286 / merged release v1.0.8 | P0: y2-w35 interval lesson | Curriculum validation and required GuitarLab CI passed | Guitar-instructor review pending | Replaced chord-voicing content with interval hearing/singing, semitone examples and transfer practice; stable IDs and learner history preserved |
| 2026-12-03 | PR #244 / draft, superseded | Jazz & Harmony W9–12; All-Round Musician W1–12 | Draft PR; its own description records curriculum validation pending final CI rerun and migration-fingerprint validation | Qualified guitar-instructor review remains outstanding | Historical candidate for the same 16 lessons later completed and merged through PR #288 / release v1.0.9. PR #244 remains open/draft and is not a separate completion or release; do not count its lessons twice |
| 2026-12-09 | PR #288 / merged release v1.0.9 | Jazz & Harmony W9–12; All-Round Musician W1–12 | Curriculum validation and required GuitarLab CI passed | Qualified guitar-instructor review pending | Completed task-specific specialist-route authoring; preserved stable IDs and learner history |
| 2026-12-09 | PR #289 / merged release v1.0.10 | Year 1 W45 TAB sight-reading | Curriculum validation and required GuitarLab CI passed | Qualified guitar-instructor review pending | Clarified TAB sight-reading with an original two-bar phrase, repeated note and full-beat rest; taxonomy evidence aligned; stable IDs preserved |
| 2026-12-09 | PR #291 / merged release v1.0.11 | Year 1 W03 TAB and chord-box map reading | Full GuitarLab CI run #2354 passed, including curriculum validation, migration checks, unit tests, production build and browser acceptance | Qualified guitar-instructor review pending | Replaced generic objectives and criteria with explicit six-line standard-tuning TAB and open-position Em chord-box reading; stable IDs and learner history preserved |
| 2026-11-18 | PR #180 / merged release v1.0.7 | P0: y1-w02, y1-w20, y2-w01, y2-w02; add `instrument.fretting`; octave mapping correction | Curriculum validation [#44287911106](https://github.com/leenusdarnal/guitarlab/actions/runs/44287911106) and required PR CI [#44287911608](https://github.com/leenusdarnal/guitarlab/actions/runs/44287911608) passed | Curriculum-owner / guitar-instructor review pending | Four P0 corrections merged in v1.0.7; stable lesson/week IDs preserved; manual content review remains open |

### Decision log

| Date | Decision | Rationale / evidence | Approved by | Related task / PR |
|---|---|---|---|---|
| 2026-11-18 | Add `instrument.fretting` and correct P0 mappings | Week 2 clean-fretting outcome lacked a direct skill ID; content model already anticipated the instrument skill | Pending curriculum-owner review | PR #180 / curriculum-v1.0.7 |
| 2026-12-09 | Treat PR #244 as superseded historical evidence, not separate curriculum completion | PR #244 and merged PR #288 cover the same Jazz & Harmony W9–12 and All-Round Musician W1–12 scope; #288 is the authoritative merged release record | Reconciliation entry; instructor review still pending | PR #244 → PR #288 / curriculum-v1.0.9 |
|  |  |  |  |  |

### Blockers and deferred items

| Item | Blocker / reason | Owner | Next review date | Status |
|---|---|---|---|---|
| Review `instrument.fretting` definition and Year 1 Week 2 mapping in v1.0.7 | Confirm that the new skill boundary and evidence criteria match the intended curriculum standard | Curriculum owner / guitar instructor |  | Ready for review |

---

## 13. Overall completion criteria

The curriculum audit can be closed only when:

- [ ] Both P0 instructional errors and the identified Year 2 scope/mapping issues are resolved and reviewed.
- [ ] All 48 Year 3 lessons are fully task-specific and reviewed.
- [ ] All 104 Year 1 / Year 2 lessons meet the authoring standard.
- [ ] All 152 lessons have an explicit prerequisite / no-prerequisite decision.
- [ ] All 393 current skill associations have an evidence-backed disposition.
- [ ] All 35 skills have a reviewed introduction → practice → independent performance → retention → transfer progression, or a documented reason why a stage is not applicable.
- [ ] Candidate taxonomy gaps have approved decisions.
- [ ] Assessment profiles have appropriate human review and remain non-automated until justified.
- [ ] Required curriculum validation, repository CI and human musical review pass.
- [ ] Documentation and release metadata reflect the same current curriculum baseline.
- [ ] Learner history, release compatibility and privacy guarantees are preserved.

**Closure rule:** Do not mark the curriculum “complete” solely because all JSON files validate, all lesson cards render, or every week has a title and checkpoint. Completion requires instructional specificity, musical accuracy, coherent progression and evidence that the learner can apply and retain the skills.


---

## 14. Fresh repository and evidence audit — 8 December 2026

> **Historical snapshot — 8 December 2026.** The release IDs, counts and findings in this section describe the earlier source baseline and are retained as audit history. They are not current status. Use the executive summary above and the v1.0.13 source audit in Section 16 for current facts.

**Audit type:** Read-only source-data review and independent evidence review  
**Source baseline:** `main` at `43399c1d85f0fe351fab36692b6858ebb971c4d1`  
**Active release:** `curriculum-v1.0.7` (published 18 November 2026)  
**Content changes made during this audit:** None. This update records findings only.

### 14.1 Executive judgement

The curriculum has a sound structural foundation and broad musical coverage. It is **not ready to close**. The largest remaining issue is instructional specificity: 104 of 152 lessons still use the same generic second and third objectives and a shared plain-language explanation frame. The specialist All-Round Musician route is the clearest content gap, with 0 of 12 lessons task-specific.

The read-only checks confirm that the lesson records are structurally connected and skill IDs resolve. They do not establish that every exercise is musically accurate, that progression is fully specified, or that learners retain and transfer the skills. Human review by a qualified guitar instructor remains a release requirement.

### 14.2 Source integrity and structural findings

The active source files were inspected directly:

- `content/curriculum/year-1.json` and `year-1-lessons.json`
- `content/curriculum/year-2.json` and `year-2-lessons.json`
- `content/curriculum/year-3-specialisations.json` and `year-3-specialisation-lessons.json`
- `learning-framework.json`, `lesson.schema.json`, `skill-catalog.json`, `skill-assessment-profiles.json`, `practice-taxonomy.json` and `release.json`

| Check | Observed result | Assessment |
|---|---:|---|
| Lesson records | 152 (52 Year 1, 52 Year 2, 48 specialist) | Complete source coverage |
| Outline-to-lesson links | 152/152 | Every lesson points to an existing outline record |
| Title and route alignment | 152/152 | No title or route mismatches found |
| Duplicate lesson IDs | 0 | No duplicate IDs found |
| Missing/orphan outline links | 0 | No broken links found |
| Required lesson content fields | 152/152 | Structural completeness only |
| Skill catalogue | 35 stable IDs | All 35 are used at least once |
| Lesson-to-skill associations | 390 | All referenced IDs resolve; dispositions remain open |
| Assessment profiles | 35/35 | All draft; none approved for automated grading |
| Practice taxonomy exercise scopes | 24 | Sparse coverage relative to 152 lessons |

Every lesson contains objectives, explanation, demonstration guidance, ordered lesson blocks, four exercise types (recall, focused practice, musical application and reflection), musical application, success criteria, common mistakes/corrections, an accessible alternative, retrieval and review prompts, practice options, instructor notes, a checkpoint, skill IDs and worked examples.

This is a strong content contract. It must not be confused with pedagogical completeness or human musical validation.

### 14.3 Authoring specificity — current source count

The source scan reproduces the tracker’s 48/152 task-specific authoring count:

| Route | Task-specific | Remaining generic |
|---|---:|---:|
| Year 1 | 11/52 | 41 |
| Year 2 | 5/52 | 47 |
| Rock & Blues | 12/12 | 0 |
| Fingerstyle & Acoustic | 12/12 | 0 |
| Jazz & Harmony | 8/12 | 4 |
| All-Round Musician | 0/12 | 12 |
| **Total** | **48/152** | **104** |

The 104 remaining lessons use the exact same second objective — “Perform the target task accurately at a comfortable, controlled tempo” — and third objective — “Apply the skill in a short musical context and identify one next improvement.” Their plain-language explanations also use the same generic instructional frame with the lesson focus inserted.

Further current-source measures:

- `explanation.keyIdea` contains 61 distinct texts across 152 lessons.
- The 760 success-criteria entries contain 353 distinct texts.
- The three most repeated criteria appear in 108, 104 and 104 lessons respectively. The general comfort/safety criterion is useful, but repeated generic criteria cannot independently verify a specific skill.
- Task-specific authoring has improved the curriculum, but the remaining generic objectives and criteria still weaken learner clarity, skill evidence and adaptive recommendations.

**Priority:** Complete the 87 remaining Year 1/Year 2 lessons and the 16 remaining specialist lessons in small reviewed batches. Keep the existing lesson and week IDs stable.

### 14.4 Progression, pathways and strand coverage

**Prerequisites**

- All 152 `prerequisites` arrays are empty in the active release.
- 44 lessons have `priorTopicsToRefresh`; the remaining 108 do not.
- All 48 specialist lessons have empty prerequisites. Forty-four have refresh guidance, but refresh text is not a substitute for explicit essential or recommended dependencies.
- The weekly sequence is coherent at outline level, but the data does not yet distinguish “no prerequisite”, “recommended prior skill” and “essential mastery prerequisite”.

Do not add blanket gates. Record a deliberate dependency decision for every lesson and explain route-entry expectations so experienced learners can enter by evidence rather than calendar time.

**Ear and musicianship**

The learning framework says ear, singing and audiation recur every week from Year 1 Week 1. The active lesson catalogue has explicit `ear.*` skill mappings in only 12 lessons. Many lessons contain listening or humming prompts, but the current mapping does not demonstrate a consistently assessable ear-learning progression across the full course. Audit the weekly tasks against the framework and map only outcomes that are actually taught and demonstrated.

**Reading and notation**

Year 1 includes optional staff-reading content and a later reading checkpoint. However, the skill catalogue currently has `notation.tab`, not a distinct staff-reading skill. Year 1 Week 45 is now explicitly a TAB sight-reading lesson: the title, original two-bar task, string/fret instructions and existing `notation.tab` mapping agree. The example supplies a separate 4/4 count-and-rhythm row because TAB alone does not reliably encode note duration. Standard staff reading remains optional enrichment; no `notation.staff` skill ID was invented or added.

**Repertoire**

All 152 lessons have a musical-application field, which is positive. A text scan found explicit song/piece/tune/repertoire language in 56 lessons. Review whether the remaining applications are sufficiently musical and connected to learner-chosen repertoire, rather than treating the presence of an application field as proof of repertoire-led learning.

**Specialist pathways**

The four routes have 12 lessons each and all route IDs align with the outline. Rock & Blues and Fingerstyle & Acoustic have complete task-specific authoring. Jazz & Harmony Weeks 9–12 and the full All-Round Musician route remain generic. Route-specific instrument assumptions, entry skills and expected outcomes should be explicit without making specialist routes mandatory for every learner.

### 14.5 Skill mapping, assessment and practice taxonomy

**Skill mapping**

All 390 active lesson-to-skill associations reference valid IDs, and every catalogue skill is used. This is a referential-integrity pass, not a mapping-quality pass. The full 390-association disposition remains open. The historical focused review of 54 high-risk associations identified 26 likely unsupported mappings, but that review predates the current v1.0.7 corrections and must be rebaselined before its counts are treated as current. The v1.0.7 corrections to Year 1 Weeks 2 and 20 and Year 2 Weeks 1 and 2 remain awaiting curriculum-owner / guitar-instructor review.

**Assessment profiles**

All 35 skill profiles contain three distinct criteria, evidence types, a retention probe and a transfer probe. They remain draft and none is approved for automated decisions. This is the correct safety boundary. Next work is expert review, level/style-sensitive descriptors and a pilot with more than one reviewer to examine interpretation and disagreement. Do not introduce universal cut scores or automatic mastery decisions from these drafts.

**Practice taxonomy**

The active taxonomy contains 24 exercise-scope records for 152 lessons. All 24 reference an existing lesson and exercise, and each has source evidence. Coverage is still sparse. Two records need better evidence traceability:
- Year 1 Week 17 tags both C-major construction and A-minor-pentatonic note-set work, while its recorded source-evidence sentence mentions only the C-major fragment. The lesson exercise does include both tasks; update the evidence text or split the scope so both tags are auditable.
- Rock & Blues Week 4 tags alternate picking, string crossing and legato. The lesson exercise contains all three, but the recorded source-evidence sentence describes only the D/G-string picking section and omits the B-string legato cell.

These are evidence-record completeness issues, not confirmed incorrect lesson tags. Expand taxonomy coverage only from explicit task instructions and success criteria.

### 14.6 Independent research review

The external review used the Oak National Academy curriculum principles as a quality-assurance lens (knowledge/vocabulary, sequencing/coherence, evidence-informed design, flexibility, diversity and accessibility), alongside course-quality and feedback-pedagogy review frameworks. These are review frameworks, not proof of guitar-specific learning effects.

Research and benchmark review covered:

- **Guitar-specific auditory feedback:** A 2022 *Scientific Reports* study included 115 music students (56 guitarists and 59 pianists, ages 11–32). Auditory feedback was particularly important for less experienced players; listening during practice supported performance outcomes. This supports audible models and listening while playing, but it is not an adult-only trial. [Study](https://www.nature.com/articles/s41598-022-24262-x).
- **Performance assessment:** A 2024 PRISMA systematic review examined 20 publications and 26 assessment systems. It found technical, expressive and musical-feature criteria, but no differentiation of criteria by learner stage. This supports clearer beginner/intermediate/advanced descriptors and instrument/style-sensitive assessment. [Review](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1467434/full).
- **Technology feedback:** A 2026 systematic review retained 29 instrumental-feedback records. Later-session retention and testing on different pieces were uncommon, and the studies were too heterogeneous for a defensible pooled ranking of technologies. Immediate feedback must not be treated as proof of durable learning. [Review](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1956107/full).
- **Practice and spacing:** Music-practice meta-analyses find associations between task-relevant practice and achievement, but do not establish a universal number of practice hours. Spaced melodic-learning evidence supports distributing learning across sessions; evidence for interleaving is more mixed and task-dependent. [Platz et al.](https://doi.org/10.3389/fpsyg.2014.00646), [Macnamara et al.](https://doi.org/10.1177/0956797614535810), [Katz and Wiseheart](https://journals.sagepub.com/doi/10.1177/03057356251401906), [Carter and Grahn](https://doi.org/10.3389/fpsyg.2016.01251), [spacing/interleaving review](https://doi.org/10.1007/s10648-021-09613-w).
- **Self-regulated practice:** A systematic review found heterogeneous, generally modest relationships between self-regulation and music learning. A plan–attempt–listen–diagnose–adjust–reflect cycle is a defensible design, not a guarantee of achievement. [Review](https://doi.org/10.1177/0305735614554639).
- **Guitar curriculum benchmarks:** RCM classical, ABRSM classical, Trinity acoustic and Berklee course catalogues combine repertoire with technical work and musicianship in different ways. They are useful coverage and destination references, not causal evidence that one syllabus is more effective. [RCM syllabus](https://files.rcmusic.com/sites/default/files/S47_GuitarSyllabus_ONLINE_2018_F.pdf), [ABRSM syllabus](https://www.abrsm.org/sites/default/files/2025-05/Guitar%20Practical%20Grade%20Syllabus_0.pdf), [Trinity acoustic syllabus](https://www.trinitycollege.com/resource?id=8898), [Berklee guitar courses](https://college.berklee.edu/guitar/guitar-courses).
- **Physical comfort and accessibility:** Guitar posture studies are observational and musician-health intervention reviews report heterogeneous evidence. Keep comfort, accessible alternatives and stop-if-pain guidance, but do not claim that one posture, wrist angle or exercise routine is proven to prevent injury. [Guitar posture study](https://doi.org/10.1371/journal.pone.0262207), [musician health systematic review](https://doi.org/10.1080/19338244.2020.1860879).

**Evidence limitation:** Direct comparative trials of complete adult beginner-to-intermediate guitar curricula remain scarce. Several findings come from mixed guitar/piano samples, advanced musicians, other instruments or institutional syllabi. These sources support design principles and questions to test, not a claim that GuitarLab’s proposed sequence is experimentally proven to be optimal.

### 14.7 Research tools and execution limits

- **OMG Skills:** Retrieved and applied curriculum-review, course-quality and feedback-pedagogy frameworks. No skills were installed into the repository.
- **Keenable:** Searched and fetched peer-reviewed guitar research and official guitar syllabi.
- **Exa:** Completed a multi-theme deep research run covering sequencing, spacing/interleaving, practice, feedback, ear/rhythm, repertoire, assessment, accessibility/health and specialist pathways.
- **Firecrawl:** Searched research sources and directly inspected the auditory-feedback and music-assessment papers.
- **TinyFish:** A deep-research run was attempted, but the service rejected it because the connected wallet had no available credits. No TinyFish report is included or claimed.

### 14.8 Prioritised audit actions

| Priority | Action | Evidence required |
|---|---|---|
| P1 | Finish task-specific authoring for the remaining 104 lessons | Objectives, explanations, examples, criteria and checkpoints directly test each lesson’s actual musical target |
| P1 | Define explicit prerequisite / no-prerequisite decisions and route-entry expectations | All 152 lessons deliberately reviewed; dependencies valid and acyclic; recommended vs essential dependencies distinguished |
| P1 | Rebaseline and disposition all 390 skill mappings | Every association has a Keep / Remove / Add / Clarify / Escalate decision with lesson-task evidence |
| P1 | Complete instructor review of the four v1.0.7 corrections | Guitar instructor signs off accuracy, scope and mapping for y1-w02, y1-w20, y2-w01 and y2-w02 |
| P1 | Clarify Year 1 Week 45 reading target and the ear-strand progression | TAB vs staff-reading intent is explicit; weekly ear outcomes are visible and mapped only when assessable |
| P2 | Review all 35 draft assessment profiles with instructors and pilot reviewers | Criteria are interpretable, level/style appropriate, and tested for reviewer agreement; no automated grading until separately approved |
| P2 | Expand and correct practice-taxonomy evidence | Source evidence captures every tagged task dimension; coverage grows only from explicit lesson evidence |
| P2 | Resolve candidate skill gaps | Owner decisions for staff notation, arpeggios, slides/dynamics and other candidates are recorded before adding IDs |
| P2 | Test delayed retention and changed-context transfer | Learners demonstrate the skill later without immediate prompts and in a new musical context |
| P2 | Complete accessibility, physical-comfort and repertoire review | Human review covers adaptation, instrument/style assumptions, repertoire choice and safe practice boundaries |

**Audit closure remains blocked** until task-specific authoring, progression decisions, mapping dispositions, human musical review and the existing validation checklist are complete. No lesson content or application code was changed by this audit.


---

## 15. Year 1 actionable-authoring batch — 9 December 2026

**Baseline:** `main` after `curriculum-v1.0.12`  
**Proposed release:** `curriculum-v1.0.13`  
**Scope:** all 52 Year 1 lessons; 38 lessons whose objectives still used the generic authoring template were rewritten. The other 14 already had task-specific objectives and were retained.  
**Stable data:** lesson/week/exercise IDs and existing skill IDs and mappings are preserved.  
**Authoring changes:** PR #294 added task-specific objectives, explanations, worked examples, demonstrations, exercise instructions, musical applications, checkpoints and accessible alternatives across all 52 weeks.  
**Second-pass correction:** a post-merge scan found residual generic subfields in 38 lessons: the third learning objective, four of five success criteria, three exercise success statements, three retrieval prompts and all four common-mistake/correction pairs still reuse shared template language. These are tracked under CURR-P1-04; the earlier claim that all criteria and corrections were fully task-specific was too broad.
**Review boundary:** structural validation does not establish musical accuracy or instructor approval. Qualified guitar-instructor and curriculum-owner review remains required; no assessment profile is approved for automated mastery decisions.  
**Release integrity:** prior releases and learner evidence remain unchanged.


---

## 16. Post-PR #294 source audit — 9 December 2026

**Audit type:** Read-only source scan against merged `main`; no lesson data changed in this audit.
**Source baseline:** `main` at `6ac2ae4f89e7678e8fa10814028cf23df2d06360`.
**Active curriculum release:** `curriculum-v1.0.13`.
**Merged change:** [PR #294](https://github.com/leenusdarnal/guitarlab/pull/294).
**Post-merge validation:** curriculum validation [run #48287794538](https://github.com/leenusdarnal/guitarlab/actions/runs/48287794538) passed. GuitarLab CI [run #48287794444](https://github.com/leenusdarnal/guitarlab/actions/runs/48287794444) completed successfully on exact merge SHA `6ac2ae4f89e7678e8fa10814028cf23df2d06360`; application/curriculum validation, Node.js 26 compatibility and required legacy status all passed.

### 16.1 Structural reconciliation

| Measure | Observed |
|---|---:|
| Year 1 / Year 2 / Year 3+ lessons | 52 / 52 / 48 |
| Total lesson records | 152 |
| Unique lesson IDs | 152 |
| Exercises | 608 |
| Skill catalogue IDs | 35 |
| Lesson-to-skill associations | 393 |
| Unknown skill references | 0 |
| Lessons with formal prerequisites | 0 |
| Lessons with prior-topic refresh entries | 44 |
| Total prior-topic refresh records | 87 |
| Assessment profiles | 35, all draft |
| Year 1 outline/lesson checkpoint mismatches | 0 |
| Year 2 outline/lesson checkpoint mismatches | 0 |

The outline checkpoints currently match the authored lesson checkpoints exactly in both Year 1 and Year 2. This is structural alignment only; a matching short checkpoint is not necessarily a sufficiently explicit learner-facing success statement.

### 16.2 Residual generic-authoring scan

The scan looked for exact repeated template language and known generic authoring patterns. It does not assess every sentence, musical correctness or pedagogical effectiveness.

| Level | Lessons with residual generic templates | Findings |
|---|---:|---|
| Year 1 | 38 / 52 | Repeated third objective (38); four generic success criteria per lesson (152); three generic exercise success statements per lesson (114); three generic retrieval prompts per lesson (114); four repeated common-mistake/correction pairs per lesson (152). |
| Year 2 | 46 / 52 | Historical v1.0.13 scan only. PR #303 completed task-specific authoring for all 52 lessons in v1.0.16; qualified instructor review remains open. |
| Year 3+ | 0 / 48 | No matches for the scanned generic templates; qualified musical and mapping review remains required. |

The 68 lessons without matches in these scanned fields are not thereby certified as pedagogically complete. All 152 still require the broader checks in this tracker, including accuracy, mapping, progression and instructor review.

### 16.3 Corrected priority order

1. **CURR-P1-04:** finish the 38 Year 1 second-pass lessons; replace the exact generic fields with evidence tied to each actual task and add regression coverage.
2. **CURR-P1-05:** Year 2 task-specific authoring is complete in merged v1.0.16; complete qualified instructor review.
3. **CURR-P1-06 / P1-07:** use the active v1.0.16 mapping evidence register and review all 393 lesson-skill associations.
4. **CURR-P1-08 / P1-09:** decide prerequisites and map introduction, guided practice, independent performance, retention and transfer across all 35 skills.
5. **CURR-P2-01 / P2-04:** review the 35 draft assessment profiles and resolve candidate skill-definition gaps with curriculum-owner approval.

### 16.4 Limitations and release guardrails

- No lesson content, mappings, prerequisites, assessment profiles, migration files or release metadata were changed during this read-only scan.
- Do not change stable lesson, week, exercise or skill IDs.
- Do not promote draft assessment profiles to automated grading.
- Do not infer prerequisite mastery from week order.
- Do not describe the curriculum audit as complete until all closure criteria above have evidence and qualified musical review is recorded.
- Recheck the post-merge GuitarLab CI run before starting a curriculum content release that depends on this baseline.


---

## 17. Documentation reconciliation — 9 December 2026

**Baseline at the time of PR #295:** `curriculum-v1.0.13`, source commit `6ac2ae4f89e7678e8fa10814028cf23df2d06360`. The current documentation merge baseline is recorded in Section 18.
**Scope:** Documentation only. No lesson JSON, skill catalogue, assessment profile, mapping source data, learner evidence, migration, runtime or production configuration changed.

- Added `docs/CURRICULUM_DOCUMENTATION_INDEX.md` to identify authoritative current sources and clearly classify dated reports.
- Added `docs/CURRICULUM_V1_0_13_LESSON_SKILL_MAPPING_REGISTER.md`, generated from all 152 current lessons and all 393 associations. It includes task evidence cues and marks every association pending human review; it does not claim mapping approval.
- Marked the 3 December curriculum audit report as historical.
- Updated this tracker to reference the index and generated register, corrected CURR-P1-06 and CURR-P2-05 status, and explicitly marked the 8 December source audit as historical.
- Existing M7.2 reports already carrying historical-snapshot banners remain unchanged; their old counts are preserved as dated evidence rather than silently rewritten.
- PR #294 post-merge GuitarLab CI passed in run [#48287794444](https://github.com/leenusdarnal/guitarlab/actions/runs/48287794444). PR #295 subsequently merged the documentation reconciliation; its post-merge main CI [#48296152028](https://github.com/leenusdarnal/guitarlab/actions/runs/48296152028) failed on exact merge SHA `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886`: Node.js 26 compatibility passed, while application/curriculum browser acceptance timed out at line 296 during reload. Resolve the browser-test failure and verify a later exact-SHA main run before calling this baseline CI-verified.

**Review limitation:** This reconciliation improves document authority and traceability; it does not complete the 393 mapping decisions, 38 Year 1 second-pass lessons, 46 Year 2 authoring gaps, prerequisite decisions, progression review or qualified instructor sign-off.


## 18. Post-PR #295 tracker reconciliation — 9 December 2026

**Current source baseline:** `main` at `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886`; active curriculum remains `curriculum-v1.0.13`. [PR #295](https://github.com/leenusdarnal/guitarlab/pull/295) is merged. Post-merge GuitarLab CI [run #48296152028](https://github.com/leenusdarnal/guitarlab/actions/runs/48296152028) failed on this exact SHA: Node.js 26 compatibility passed; the application/curriculum job timed out in `scripts/curriculum-browser-acceptance.mjs:296` during lesson reload verification. The baseline is not CI-verified; a root-cause fix and successful rerun are required.

### Reconciled decisions and ownership

- The curriculum audit tracker remains the sole live curriculum work queue. The engineering-quality tracker remains the sole engineering/release-quality queue. The roadmap remains milestone-level; the superseded execution and implementation trackers remain navigation pointers only.
- The curriculum documentation index is the authority map for active source files, generated inventories, current design references and dated historical reports. Historical M7.2 registers and the 3 December audit report are not rewritten to resemble current release data.
- The current source facts remain those of `curriculum-v1.0.13`: 152 lessons, 608 exercises, 35 skill IDs, 393 lesson-to-skill associations, zero unknown skill references, 44 lessons with 87 prior-topic refresh records, and 35 draft assessment profiles. These counts are inventories, not pedagogical approval.
- CURR-P1-04 authoring is delivered in PR #316; qualified Year 1 review remains open. CURR-P1-05 Year 2 authoring is delivered in PR #303; qualified Year 2 review remains open. CURR-P1-06/P1-07 remain open for human evidence review and dispositions across all 393 associations. CURR-P1-08/P1-09 remain open for deliberate prerequisite and 35-skill progression/retention/transfer decisions. CURR-P2-01 remains open for review of all 35 draft assessment profiles.
- No prerequisite, mapping, assessment or instructor approval was inferred from lesson order, keyword similarity, schema validity or automated CI.

### Documentation sweep scope and limits

The repository documentation inventory contains 84 Markdown documents under `docs/` at this baseline. The reconciliation checked the live navigation/authority files, the curriculum overview, the canonical curriculum and engineering trackers, the current mapping index, and the dated 3 December audit report. The index classifies supporting design/research references separately from historical M7.2 and dated audit snapshots. This was a targeted authority and stale-status reconciliation, not a claim that every sentence in all 84 documents received a line-by-line pedagogical or technical review.

### Release and safety guardrails

- Documentation-only scope: no curriculum source JSON, stable IDs, mappings, prerequisites, assessment profiles, migrations, learner records, application runtime or deployment configuration changed.
- Do not mark CURR-P1-04/05/07/08/09 or instructor review complete until their own acceptance evidence is recorded.
- Do not deploy based solely on a green CI run. Production source SHA, smoke tests, database migration state and rollback rehearsal remain separate QA-04 evidence.
- Preserve the distinction between automated validation, qualified musical review and owner decisions.

**Status:** PR #295's initial documentation reconciliation is merged; this follow-up reconciliation is proposed in PR #296 and is not complete until that PR merges with passing CI. The post-merge main CI for PR #295 failed on the exact SHA; the browser-acceptance reload timeout is tracked in [Issue #297](https://github.com/leenusdarnal/guitarlab/issues/297) and remains open for root-cause resolution. Content remediation remains the next curriculum implementation work, beginning with CURR-P1-04.


## Year 1 second-pass authoring — PR #316 merged (11 December 2026)

- PR [#316](https://github.com/leenusdarnal/guitarlab/pull/316) merged as `curriculum-v1.0.19` at curriculum-content source SHA `5305226d7f9c8d31f8c303238f628793788a277b`.
- The 38 affected lessons received task-specific transfer objectives, success criteria, exercise checks, retrieval prompts, listening cues and mistake/correction guidance. The 14 unaffected lessons were retained.
- Stable Year 1 lesson IDs (52), exercise IDs (208), skill IDs (35), existing mappings and outline checkpoint text were preserved; Year 1 content version is now 1.0.5.
- Exact PR-head GuitarLab CI [#48729492690](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492690), PR-head curriculum validation [#48729492451](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492451), exact merge-SHA main GuitarLab CI [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and exact merge-SHA curriculum validation [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088) passed.
- **Status:** Authoring-only completion is validated. Qualified musical, pedagogical, playability, ergonomic, accessibility and rights review remains open.

## Complete Year 2 authoring — proposed v1.0.16 (9 December 2026)

- Main baseline verified at `0657b1c803fb54a4394c79143a12f2c3bdbf74b2`; post-merge full GuitarLab CI [#48368214418](https://github.com/leenusdarnal/guitarlab/actions/runs/48368214418) and curriculum validation [#48368214610](https://github.com/leenusdarnal/guitarlab/actions/runs/48368214610) passed before the authoring branch was created.
- One branch and one intended PR: `curriculum/year-2-complete-52-week-authoring`. Scope is the complete 52-week Year 2 route, not a Weeks 7–10 sub-batch.
- Weeks 1–6 retain their prior authored material; Weeks 7–52 now have week-specific objectives, conceptual explanations, demonstration steps, drills, musical applications, measurable criteria, common-error corrections, accessible alternatives and retrieval prompts. The two guided-demonstration blocks in Weeks 1–2 were aligned with their canonical step arrays; a full 52-week parity check passed.
- Existing lesson, exercise and skill identifiers and outline checkpoint text are preserved. The release is additive as `curriculum-v1.0.16`; migration `0016_curriculum_release_1_0_16.sql` seeds 152 lessons and 35 skills under the new release ID without rewriting learner history.
- The v1.0.16 mapping register contains 152 lessons, 35 skill IDs and 393 associations. All associations remain pending evidence-based human review; no mapping approval is inferred from authoring or generation.
- **Open acceptance:** PR-head curriculum validation, full CI, rendered curriculum browser acceptance and independent guitar-instructor review. Automated checks do not substitute for musical/pedagogical sign-off.### CURR-P1-09 — Audit skill introduction, practice, retention and transfer

- [x] Generate a source-aligned matrix for all 35 stable skills across 152 lessons and 393 associations.
- [x] Record earliest mapped lesson, mapped lesson count, stage and specialist-route coverage for every skill.
- [x] List the exact lesson IDs and titles associated with each skill.
- [x] Identify sparse mapping signals and high-frequency broad mappings for human review.
- [ ] Review whether each first mapped lesson actually introduces the skill rather than assuming prior exposure.
- [ ] Identify guided practice and independent performance evidence for each skill from the lesson text.
- [ ] Verify delayed retrieval and changed-context transfer are genuinely skill-specific, not merely present as generic fields.
- [ ] Decide reinforce / retain / clarify / defer for every sparse skill and record a rationale.
- [ ] Check advanced lessons rely only on skills learners have had a fair opportunity to learn.
- [ ] Preserve the distinction between authored exposure, practice, evidence, retention and mastery.

**Evidence:** [Year 3 specialist skill progression audit](YEAR_3_SKILL_PROGRESSION_AUDIT.md) contains the full 35-skill / 393-association inventory. Earliest mapped occurrence is explicitly not treated as proof of introduction. All 35 assessment profiles remain draft.

**Status:** In progress — inventory generated; qualified musical and mapping review remains open.

---

## 1. Current executive status

**Overall assessment:** The curriculum has 152 structurally complete lesson records, but content specificity, evidence-backed mapping decisions, progression review and qualified human musical review remain incomplete. The figures below are the last strict-scan baseline from `curriculum-v1.0.13`; they have not yet been recomputed across all subsequent releases. Do not treat them as a current post-remediation count. The strict authoring scan below checks repeated generic templates in objectives, explanation, criteria, exercises, retrieval and correction fields; it is not a substitute for a full pedagogical or musical review.

| Measure | Current release |
|---|---:|
| Authored lessons | 152 (52 Year 1, 52 Year 2, 48 Year 3+) |
| Authored exercises | 608 |
| Lessons with no detected generic template in scanned fields | 68 / 152 (44.7%) |
| Year 1 strict authoring status | 14 / 52 clear; 38 need second-pass template remediation |
| Year 2 strict authoring status (v1.0.13 historical scan) | 6 / 52 clear; 46 needed task-specific authoring |
| Year 3+ task-specific lessons | 48 / 48; no generic template matches in the scan |
| Year 2 v1.0.16 authoring pass | 52 / 52 lesson records; Weeks 7–52 task-specific authoring completed, pending PR validation and instructor review |
| Skill catalogue | 35 stable identifiers |
| Lesson-to-skill associations | 393 (all resolve to the catalogue) |
| Formal lesson prerequisites | 0 / 152; deliberate decisions still required |
| Prior-topic refresh coverage | 44 lessons; 87 refresh records |
| Draft assessment profiles | 35; none approved for automated grading |

### Year 3 specialist authoring

| Route | Task-specific lessons | Remaining |
|---|---:|---:|
| Rock & Blues | 12 / 12 | 0 |
| Fingerstyle & Acoustic | 12 / 12 | 0 |
| Jazz & Harmony | 12 / 12 | 0 |
| All-Round Musician | 12 / 12 | 0 |
| **Total** | **48 / 48** | **0** |

**Current blockers:** The `instrument.fretting` assessment profile remains draft and needs curriculum-owner / guitar-instructor review. All 393 lesson-to-skill associations still need a recorded evidence-based disposition. The prerequisite model, skill progression/retention audit and broader instructor review also remain open. PR #294 completed the Year 1 task-specific rewrite, but a second-pass source scan found residual generic objectives, criteria, exercise success statements, retrieval prompts and correction patterns in 38 Year 1 lessons. A schema validator pass confirms structural integrity only; it does not prove musical accuracy or instructional quality.

## 2. Priority definitions and workflow

### Priority

- **P0 — Correctness blocker:** Teaches or assesses the wrong concept, has an unsupported mapping, or has a materially misleading checkpoint. Resolve before declaring the affected route reliable.
- **P1 — Curriculum completion:** Missing task-specific authoring, progression, mapping decisions or specialist-route requirements.
- **P2 — Quality and maturity:** Assessment refinement, practice analytics, documentation alignment and longer-term quality automation.

### Task status

Use one status for each tracked item:

- `Not started`
- `In progress`
- `Blocked — owner decision`
- `Ready for review`
- `Done`
- `Deferred` (requires a reason and review date)

**Definition of done:** A task is not Done when code or JSON has merely been edited. It must be merged, pass the applicable validation, preserve stable IDs and learner-history compatibility, and have its evidence recorded in this document.

### Required change discipline

1. Preserve stable lesson IDs, week IDs and existing skill IDs unless an explicitly reviewed versioned migration approves a change.
2. Never infer or rewrite personal learner progress, assessment attempts, recordings or mastery history.
3. Do not award mastery from lesson completion, practice duration, streaks or a single take.
4. Do not promote draft skill profiles to automated grading without separate validation and approval.
5. Make curriculum edits in small, reviewable batches. Keep related changes together and merge in the agreed priority order.
6. Keep outline cards, authored lesson records, skill mappings, release manifests and migration snapshots consistent.
7. A validator pass confirms data integrity; it does not prove musical accuracy or instructional quality.

---

## 3. P0 — Correct known instructional errors

These are the first remediation items. Inspect the full lesson before changing it.

### CURR-P0-01 — Year 1 Week 2: Clear single notes

**Original pre-v1.0.7 finding:** The focus and checkpoint were about fretting-hand fundamentals, clean tone and relaxed pressure, but the mappings named `harmony.triads` and `harmony.voice-leading`, and the explanation/exercise included unrelated harmony material. Release v1.0.7 rewrote the lesson and replaced those mappings with `instrument.fretting`.

- [x] Rewrite the key idea and plain-language explanation around clean fretting, minimum effective pressure and relaxed movement.
- [x] Rewrite the demonstration and exercises to teach finger placement, note clarity, buzzing diagnosis and two-hand coordination.
- [x] Replace unrelated theory prompts with concrete single-note tasks and observable correction steps.
- [x] Define task-specific criteria for note clarity, pressure, coordination and comfort.
- [x] Resolve the mapping only after the skill-catalogue decision below; do not force-fit an unrelated skill.
- [x] Confirm outline checkpoint and authored lesson checkpoint remain identical.
- [ ] Record a guitar-instructor review of the exercise and fret/string examples.

**Decision included in merged release v1.0.7:** Remove both unsupported harmony mappings and add `instrument.fretting` as a focused instrument skill. The ID is consistent with the instrument-skill example already documented in `CURRICULUM_CONTENT_MODEL.md`. Its assessment profile remains draft, requires human review and has no automated grading approval.

**Acceptance evidence:** A reviewer can follow the lesson and learn the stated clean-note skill without being asked to perform unrelated chord theory; every mapped skill has direct task evidence.

**Status:** Ready for curriculum-owner / guitar-instructor review (v1.0.7)

### CURR-P0-02 — Year 1 Week 20: Play with expression

**Original pre-v1.0.7 finding:** The explanation and focused exercise contained unrelated music-theory/root-formula language despite a focus on slides, bends, dynamics and phrasing. Release v1.0.7 rewrote the lesson around expressive note movement, target pitch, timing, dynamics and phrase shape, retaining the supported `lead.phrasing` and `technique.bends` mappings.

- [x] Rewrite the explanation so it teaches expressive note movement, target pitch, timing, dynamics and phrase shape.
- [x] Add specific slide and bend demonstrations with playable note/fret examples.
- [x] Make the focused exercise practise the intended expressive technique rather than chord formulas.
- [x] Define task-specific criteria for intonation, timing, articulation, dynamics and comfort.
- [x] Confirm that `lead.phrasing` and `technique.bends` are justified by the actual learner tasks; document slides/dynamics as uncovered outcomes if no current ID fits.
- [x] Check the accessible alternative preserves the expressive learning goal.

**Acceptance evidence:** The whole lesson teaches and assesses expression; no unrelated harmony instructions remain; current stable lesson ID is preserved.

**Status:** Ready for curriculum-owner / guitar-instructor review (v1.0.7)

### CURR-P0-03 — Year 2 Week 1: Fretboard map 1

**Original pre-v1.0.7 finding:** The focus/worked example limited the exercise to low E and A through fret 5, while the checkpoint used the ambiguous phrase “every natural note to fret 5”. Release v1.0.7 aligned the focus, worked examples, exercises and checkpoint to one explicit string/fret scope.

- [x] Decide whether the intended scope is low E and A only or a wider set of strings.
- [x] Align focus, objectives, demonstration, exercises, worked examples and checkpoint to the same string/fret scope.
- [x] Make the independent recall task test the exact scope taught.
- [x] Keep the checkpoint aligned between the outline and authored lesson.

**Acceptance evidence:** A learner can tell exactly which strings and frets are included, and the demonstrated notes cover the complete stated task.

**Status:** Ready for curriculum-owner / guitar-instructor review (v1.0.7)

### CURR-P0-04 — Year 2 Week 2: Octaves across adjacent string sets

**Original pre-v1.0.7 finding:** The lesson taught octave relationships but did not map to `fretboard.octaves`. Release v1.0.7 added the supported octave mapping and aligned the task-specific criterion and transfer task.

- [x] Review the complete explanation, exercises and checkpoint for direct octave-skill evidence.
- [x] Add `fretboard.octaves` if the lesson explicitly teaches and assesses octave locations; otherwise document why it is not an assessed outcome.
- [x] Add a task-specific octave criterion and a transfer task across another string set.
- [x] Update the mapping register and coverage audit after the decision.

**Acceptance evidence:** Octave-location teaching, assessment and skill mapping agree; the learner demonstrates the relationship rather than only memorising a shape.

**Status:** Ready for curriculum-owner / guitar-instructor review (v1.0.7)


### CURR-P0-05 — Year 2 Week 35: Interval recognition

**Finding:** The lesson title/focus introduced intervals, but its explanation and focused practice taught chord construction/voicing instead. This was a concept mismatch: the learner could complete the written exercise without learning to hear, sing or locate the stated interval relationships.

- [x] Replace the unrelated chord-voicing explanation with an accurate definition of interval distance in semitones.
- [x] Teach unison, major third, perfect fifth and octave with original single-string fretboard examples from C.
- [x] Add a transfer example from G so learners practise interval distance rather than memorising one fretboard location.
- [x] Align listening, singing/humming, focused practice, musical application and retrieval with the interval outcomes.
- [x] Preserve lesson, week, exercise and skill identifiers; keep the checkpoint identical to the outline.
- [x] Publish the correction as immutable release `curriculum-v1.0.8`, with a corresponding seed migration and no rewriting of earlier learner evidence.

**Acceptance evidence:** PR #286 merged as `89df652c85c43fecbb8e12ab6a98ed0f9d825957`; curriculum validation and required GuitarLab CI passed. The lesson now practises unison (0), major third (4), perfect fifth (7) and octave (12 semitones) from C and G.

**Status:** Done in release v1.0.8; guitar-instructor review remains open.

---

## 4. P1 — Finish Year 3 specialist authoring

All Year 3 lessons must meet the same instructional contract. Keep the four route goals and stable week IDs.

### CURR-P1-01 — Jazz & Harmony Weeks 9–12

**Current remaining lessons:** 0

- [x] Week 9 — Chord-tone soloing: specify the chord progression, target chord tones, timing at changes and a playable solo exercise.
- [x] Week 10 — Tune learning workflow: teach a repeatable listening, form, bass, melody, harmony and recall process; include an original short tune example.
- [x] Week 11 — Reharmonisation: demonstrate a clear original progression, at least one justified reharmonisation option and voice-leading comparison.
- [x] Week 12 — Path capstone: define a coherent performance/analysis brief with measurable musical criteria and a delayed reflection.
- [x] Make objectives, explanations, demonstrations, four exercises, criteria, corrections, retrieval and accessible alternatives route-specific.
- [ ] Review skill mappings against what the learner actually demonstrates. Do not retain `harmony.open-chords` merely as a generic harmony label.
- [ ] Check chord spelling, voicing feasibility, harmonic function and voice-leading with a qualified reviewer.

**Acceptance evidence:** Four distinct, self-contained lessons with playable original examples, task-specific criteria and defensible skill mappings.

**Status:** Done in PR #288 (merged); qualified guitar-instructor review remains open

### CURR-P1-02 — All-Round Musician Weeks 1–12

**Current remaining lessons:** 0

- [ ] Week 1 — Listening journal: give a structured listen / notice / describe / compare prompt.
- [ ] Week 2 — Ear intervals: define the interval set, reference note, direction and instrument/voice response.
- [ ] Week 3 — Sight-reading routine: distinguish staff notation from TAB and provide a readable original excerpt.
- [ ] Week 4 — Harmony analysis: use an original progression with chord quality, function and evidence prompts.
- [ ] Week 5 — Transposition: demonstrate a progression moved to a new key with verifiable note/chord changes.
- [ ] Week 6 — Musicianship review: integrate listening, reading, harmony and performance with separate criteria.
- [ ] Week 7 — Arranging texture: compare at least two contrasting textures using an original musical seed.
- [ ] Week 8 — Recording feedback: provide an actionable review process that distinguishes audible evidence from subjective preference.
- [ ] Week 9 — Songwriting form: teach motif, section contrast, repetition and an intentional ending.
- [ ] Week 10 — Ensemble preparation: include count-ins, cues, listening, role awareness and recovery.
- [ ] Week 11 — Teaching a skill: require a clear explanation, demonstration, learner check and correction sequence.
- [ ] Week 12 — Path capstone: integrate route outcomes into an original, assessable musical presentation.
- [x] Replace generic objectives and generic checkpoints with task-specific material in every lesson.
- [ ] Review the existing mappings, especially broad `harmony.open-chords` labels where no open-chord task is actually taught.
- [ ] Review the whole route for appropriate sequencing and a coherent progression from listening to independent musicianship.

**Acceptance evidence:** 12 complete lessons with distinct objectives, original examples, clear learner actions, specific evidence criteria and route-level capstone alignment.

**Status:** Done in PR #288 (merged); qualified guitar-instructor review remains open

### CURR-P1-03 — Year 3 route entry requirements

- [x] Define route-specific recommended readiness foundations for Rock & Blues, Fingerstyle & Acoustic, Jazz & Harmony and All-Round Musician.
- [x] Distinguish shared essential foundations from optional enrichment using existing stable skill IDs.
- [x] Add route readiness guidance to the Year 3 specialisation outline and public route directory.
- [x] Provide route-specific formative diagnostic tasks without importing prior learner history.
- [x] Preserve route access: readiness guidance is not a pass/fail test, calendar lock or mastery gate.
- [x] Publish the route metadata as a new immutable curriculum release, `curriculum-v1.0.17`, parented to v1.0.16.
- [ ] Complete exact-head CI, generated migration verification and rendered browser / accessibility acceptance.
- [ ] Obtain qualified guitar-instructor / curriculum-owner review of each route's foundations, diagnostic and optional enrichment.

**Implementation evidence:** PR #304 adds `entryReadiness` metadata for all four routes, exposes it through the curriculum catalogue and renders it in the public route directory. The release manifest is advanced to v1.0.17 because the content hash changed after v1.0.16. The migration finalizer remains authoritative for producing the additive seed migration. No stable route, week, lesson or skill IDs are changed.

**Status:** In progress — implementation and release-version correction prepared in PR #304; final CI and qualified review remain open.

---

## 5. P1 — Complete Year 1 and Year 2 lesson authoring

### CURR-P1-04 — Year 1 second-pass authoring quality (38 residual lessons)

PR #294 merged `curriculum-v1.0.13` and rewrote the 38 previously generic Year 1 lesson records. A strict follow-up source scan found that the changed records still share several generic subfields. The remaining work is not another rewrite of the whole Year 1 syllabus; it is to replace residual template text with criteria and evidence tied to each lesson's actual task.

- [x] Complete task-specific core lesson content across all 52 Year 1 weeks in PR #294.
- [ ] Replace the repeated third learning objective in the 38 affected lessons with a distinct transfer / application outcome.
- [ ] Replace four repeated generic success-criteria statements in each affected lesson with observable lesson-specific evidence.
- [ ] Replace generic recall, musical-application and reflection exercise success statements with task-specific checks.
- [ ] Replace repeated generic retrieval prompts with prompts that recall the actual note, rhythm, form, technique or musical decision.
- [ ] Replace the four repeated common-mistake/correction pairs with likely errors and corrective actions for each lesson's actual task.
- [ ] Recheck worked examples and musical applications for exact note, chord, string/fret, rhythm and form detail; do not infer missing musical data.
- [ ] Preserve all stable lesson, week, exercise and skill IDs; keep the immutable release and learner history rules.
- [ ] Run a regression scan so the exact generic templates cannot re-enter these lessons.

**Current source finding:** 38 / 52 lessons have residual generic fields. The scan finds 38 repeated third objectives, 152 generic success-criteria entries, 114 generic exercise success statements, 114 generic retrieval prompts and 152 generic mistake/correction entries. The other 14 Year 1 lessons have no matches for these exact templates.

**Acceptance evidence:** Each affected lesson has task-specific objectives, observable criteria, exercise success checks, retrieval prompts and realistic corrective actions. Generic-template regression tests pass and the curriculum validator / required CI pass.

**Status:** In progress — PR #294 core authoring is merged; second-pass remediation remains open.

### CURR-P1-05 — Year 2 task-specific authoring

**Status:** Done in PR #303 (merged; active release `curriculum-v1.0.16`).

- [x] Complete all 52 Year 2 weeks; Weeks 1–6 retain their prior authored material and Weeks 7–52 receive week-specific authoring.
- [x] Provide task-specific objectives, explanations, worked examples, demonstrations, exercises, musical applications, observable success criteria, corrections, accessible alternatives and retrieval tasks.
- [x] Make all 52 Year 2 outline practice exercises actionable and align the outline source version to 1.1.2.
- [x] Align guided-demonstration blocks with their canonical step arrays.
- [x] Preserve all 52 lesson IDs, 208 exercise IDs, 35 stable skill IDs, existing mappings and outline checkpoint text.
- [x] Publish immutable release `curriculum-v1.0.16` with additive migration `0016_curriculum_release_1_0_16.sql`; preserve previous release rows and learner history.
- [x] Rebuild the source-aligned v1.0.16 mapping inventory: 152 lessons, 35 skills, 393 associations and zero unknown skill references.
- [x] Verify no matches for the checked generic authoring patterns across final Year 2 records. This narrow scan is not a complete quality or instructor review.
- [ ] Complete independent guitar-instructor / curriculum-owner review of Year 2 musical examples, playability, ergonomics and accessibility.

**Acceptance evidence:** PR #303 merged at `7c963dba968091b5c2ef9403ff43273d18ce06ba`. Exact-merge-SHA GuitarLab CI [#48373677122](https://github.com/leenusdarnal/guitarlab/actions/runs/48373677122) and browser acceptance [#48373677217](https://github.com/leenusdarnal/guitarlab/actions/runs/48373677217) passed. Content inventory confirms 52 Year 2 lessons and 208 Year 2 exercises.

**Status:** Done — engineering/content authoring and merge complete; qualified musical review remains open.


---


### Lesson-level checkbox appendix — superseded

The historical per-week checkbox tables below were based on the pre-PR #294 authoring pool and are no longer a valid status source. They are intentionally removed rather than silently carrying forward stale checkboxes.

Current lesson-level authoring status is:
- Year 1: 52 core lesson rewrites merged in PR #294; 14 lessons have no detected residual generic template, while 38 require second-pass remediation under CURR-P1-04.
- Year 2: 52 / 52 task-specific authoring completed in merged v1.0.16; qualified musical review remains open under CURR-P1-05.
- Year 3+: all 48 lessons have no detected generic template in the scanned fields; qualified musical and mapping review remains open.

The exact lesson IDs and source records remain in the three authored lesson JSON files. Future lesson-level checklists must be generated from the active release and must not duplicate or override these task summaries.

---

## 6. P1 — Complete the lesson-to-skill mapping audit

### CURR-P1-06 — Rebaseline the mapping register to v1.0.16

**Current finding:** `docs/M7_2_LESSON_SKILL_MAPPING_REGISTER.md` is retained as a historical snapshot. The v1.0.16 inventory is historical. The current source-derived totals are documented in Section 1; generate a new v1.0.19 mapping register before marking inventory generation complete.

- [x] Generate a 152-row register from the active v1.0.16 lesson sources.
- [ ] Review every current skill association and record an evidence-backed disposition; the generated inventory currently labels all 393 associations **Pending evidence review**.
- [x] Capture source evidence cues from lesson focus, objective, key idea, worked example and checkpoint where available; reviewers must still inspect full lesson blocks before deciding.
- [ ] Record explicit human dispositions: Keep, Remove, Clarify or Owner decision.
- [x] Separate the generated evidence inventory from advisory lexical screens and historical mapping decisions.
- [x] Record current totals and the active release ID at the top of the register.
- [x] Reconcile current documentation navigation and distinguish the historical register from the current generated inventory.

**Acceptance evidence:** The current register matches all 152 lessons and all 393 associations; every association ultimately has a human-reviewed rationale and disposition or a clearly assigned owner decision.

**Status:** Historical v1.0.16 register retained; v1.0.19 mapping-register generation is still open; all 393 dispositions remain open.

### CURR-P1-07 — Review all mapping associations

- [ ] Review all lesson-to-skill associations against the actual authored lesson, not just its title or a keyword match.
- [ ] Resolve every remaining `harmony.open-chords` association where open-chord formation is incidental or absent.
- [ ] Review high-risk groups: triads, voice leading, ear rhythm, fingerstyle thumb independence and pentatonic skills.
- [ ] Check the Year 1 Week 2 unresolved clean-fretting mapping.
- [ ] Verify that review / capstone lessons show evidence for recording, recovery and repertoire where those skills are mapped.
- [ ] Review sparse coverage for octave navigation, chord transitions, power chords, barre chords, bends, alternate picking, string crossing and legato.
- [ ] Record missing capabilities separately from mapping errors; do not create new IDs simply to balance counts.
- [ ] Obtain curriculum-owner approval for disputed or consequential changes.
- [ ] Add mapping decisions to a versioned release and preserve historical learner evidence.

**Acceptance evidence:** All 393 associations have a disposition and rationale, unsupported mappings are removed only through approved changes, and missing capabilities are recorded without forced mappings.

**Status:** Not started

---


### CURR-P1-10 — Year 2 Weeks 3–6 task-specific authoring

**Batch scope:** Weeks 3, 5 and 6 require substantive rewrites; Week 4 is retained because its objectives, demonstration and checkpoint are already specific.

- [x] Week 3 — task-specific CAGED map, C-major reference voicings, root locations and octave/shared-root navigation.
- [x] Week 5 — 1–b3–5 minor-triad formula, root position and first inversion with explicit G–B–high-e voicings for Am, Dm and Em.
- [x] Week 6 — evidence-based review of natural-note locations, octave links and triad spelling; time secondary and mastery unclaimed.
- [x] Preserve lesson, week, exercise and existing skill identifiers; align authored checkpoints with the outline.
- [x] Preserve Week 4 without rewriting its authored lesson.
- [x] Prepare immutable release `curriculum-v1.0.14` and additive seed migration; prior release rows and learner evidence remain unchanged.
- [ ] Run curriculum validation, application tests, browser acceptance, formatting, lint, type-check and production build on the final PR head.
- [ ] Verify exact-head CI and post-merge main CI; obtain qualified guitar-instructor review of chord spellings, voicings and fretboard examples.

**Acceptance evidence:** Pending PR and CI. Migration adds v1.0.14 lookup metadata only; it does not update or delete v1.0.13 rows or learner history.

**Status:** In progress — authoring and release candidate prepared; automated validation pending.

## 7. P1 — Define a real learning progression

### CURR-P1-08 — Build the prerequisite model

**Current finding:** The active content model uses lesson IDs in `prerequisites`; all 152 lessons currently have empty arrays. Empty means no hard gate, not that prior knowledge is irrelevant. Year 3 route-readiness guidance now describes essential foundations and optional enrichment, but it does not settle lesson-level dependencies.

- [x] Confirm the existing lesson contract and runtime reference model: prerequisite references are stable lesson IDs.
- [x] Generate a Year 3 review register for all 48 lessons, including current arrays and candidate prior lessons sharing mapped skills.
- [x] Explicitly label candidate references as review hints only; shared mappings and week order do not prove a dependency.
- [ ] Define a documented distinction between hard prerequisite and optional refresher; keep optional refreshers non-blocking.
- [ ] Review each candidate against objectives, demonstrations, exercises and success criteria; record hard prerequisite / optional refresher / no dependency with rationale.
- [ ] Review cross-stage dependencies from Year 1 to Year 2 and from Year 2 to each Year 3 route.
- [ ] Add graph validation for unknown lesson IDs, self-edges and cycles before promoting any dependency.
- [ ] Replace generic Year 3 `priorTopicsToRefresh` text with task-specific retrieval prompts where justified.
- [ ] Ensure recommendations use fresh learner evidence; never infer history or gate route access.

**Evidence:** [Year 3 prerequisite decision register](YEAR_3_PREREQUISITE_DECISION_REGISTER.md) covers 48/48 specialist lessons. No prerequisite array has been changed and no candidate is approved. [Year 3 route readiness](https://github.com/leenusdarnal/guitarlab/pull/304) is merged in v1.0.17.

**Status:** In progress — review inventory prepared; owner decisions and validator / runtime work remain.

---

## 8. P2 — Assessment, practice evidence and taxonomy

### CURR-P2-01 — Improve skill-specific assessment profiles

- [ ] Keep the 35 current assessment profiles in draft until their criteria have been reviewed.
- [ ] Review each profile's assessment mode, criteria, evidence types, retention probe and transfer probe.
- [ ] Define level-appropriate expectations without universal numeric cut scores.
- [ ] Specify when human review is required.
- [ ] Document limitations and accessible alternatives for each assessment type.
- [ ] Separate measured evidence, observed/self-checked evidence, self-report and recording review.
- [ ] Keep automated mastery decisions disabled until evidence validity and reliability are demonstrated.

**Acceptance evidence:** Curriculum-owner and instructor review is recorded for all profiles; no profile is treated as an approved automated pass/fail rubric prematurely.

**Status:** Not started

### CURR-P2-02 — Expand practice taxonomy safely

- [ ] Review current practice-taxonomy coverage against the 608 authored exercises.
- [ ] Expand coverage only in source-reviewed batches.
- [ ] Tag only details explicitly stated by an exercise or its success criterion.
- [ ] Do not infer a string, fret range, technique or topic from a lesson title or generic template.
- [ ] Keep historic taxonomy versions resolvable and do not backfill historic learner observations with guessed tags.
- [ ] Keep exposure counts distinct from exercise completion, correctness, retention and mastery.
- [ ] Add misconception / confusion labels only where an exercise produces deterministic evidence for that misconception.

**Acceptance evidence:** Every new taxonomy tag has an authored-source rationale, versioned compatibility and tests; learner records remain immutable.

**Status:** Not started

### CURR-P2-03 — Improve retention and musical transfer

- [ ] Add delayed checks for high-value skills and review / capstone lessons.
- [ ] Ask learners to retrieve without immediately seeing the lesson explanation.
- [ ] Vary musical context when testing transfer: key, string set, register, rhythm, progression or repertoire.
- [ ] Keep review intervals as configurable heuristics, not claims of universally optimal spacing.
- [ ] Give specific next-step feedback from the learner's evidence rather than from elapsed time alone.

**Acceptance evidence:** Retention and transfer prompts exist for priority skills and do not misrepresent practice exposure as mastery.

---

## 9. Authoring standard and quality gates

Every lesson changed under this tracker must meet this minimum contract:

- [ ] **Objectives:** At least three distinct, observable objectives where appropriate: understand/name, perform, and apply/transfer/create. Do not reuse generic template sentences.
- [ ] **Explanation:** Accurate and specific to this lesson's focus. The explanation must not be copied from an unrelated topic family.
- [ ] **Demonstration:** Ordered steps that tell the learner what to play, listen for, notice and correct.
- [ ] **Worked example:** Concrete notes, strings, frets, chord spellings, rhythm counts, scale formula, phrase or original musical prompt where relevant.
- [ ] **Practice:** Focused exercise, musical application and retrieval are separate and directly relevant to the learning goal.
- [ ] **Success criteria:** Specific enough that a learner or reviewer can tell whether the task was performed successfully.
- [ ] **Evidence type:** Correctly distinguish measured, observed/self-checked, self-reported and recording-reviewed evidence.
- [ ] **Mistakes and corrections:** Include realistic mistakes paired with actionable corrections.
- [ ] **Accessible alternative:** Reduce complexity, range, tempo or duration while retaining the musical intention.
- [ ] **Transfer:** Where appropriate, use a changed context rather than repeating the exact same drill.
- [ ] **Pacing:** Explain that week numbering is an ordering aid, not a seven-day deadline.
- [ ] **Safety:** Include relevant comfort guidance; never diagnose or prescribe treatment.
- [ ] **Copyright:** Use original, learner-created, licensed or public-domain examples. Link to protected commercial material rather than reproducing it.
- [ ] **Privacy:** Keep learner progress, recordings, confidence and assessment history out of public curriculum source files.

### Human musical review

- [ ] Chord spellings and guitar voicings are musically correct and playable.
- [ ] TAB line order, string/fret positions and note names are correct.
- [ ] Rhythm notation, subdivision and bar counts are internally consistent.
- [ ] Scale / mode formulas and chord-tone examples are correct.
- [ ] Prerequisites and difficulty are appropriate for the target stage.
- [ ] Physical instructions are comfortable and avoid unnecessary strain.
- [ ] Accessible alternatives preserve the intended learning outcome.

**Acceptance evidence:** Each content batch has a named reviewer or explicit review record, not just a machine validator result.

---

## 10. Catalogue and documentation alignment

### CURR-P2-04 — Resolve candidate skill-definition gaps

The following are candidates for review, not approved new identifiers:

- [x] Clean fretting / individual-note tone: added `instrument.fretting` in release candidate v1.0.7 after comparing the gap with the instrument skill definitions; final scope approval remains a curriculum-owner review item.
- [ ] Staff notation / sight-reading: `docs/CURRICULUM_CONTENT_MODEL.md` references `notation.staff`, but the active catalogue currently contains only the TAB notation skill. Decide whether staff reading should be represented as a distinct skill or remain optional content outside the current assessable catalogue.
- [ ] Arpeggios: verify whether the content-model example `lead.arpeggios` should be a real catalogue skill or whether current chord-tone / harmony definitions sufficiently cover the outcomes.
- [ ] Slides and dynamics: review whether these are subcriteria under phrasing or require separately assessable skills.
- [ ] Clarify the boundaries of broad skills such as repertoire, open chords, scale patterns and performance recovery.

- [ ] Record the owner decision for each candidate.
- [ ] If new IDs are approved, version the catalogue and all dependent schemas, mappings, assessment profiles, tests and release manifests.
- [ ] Do not change the meaning of an existing skill ID in place.

**Acceptance evidence:** Every candidate has a recorded keep / add / defer decision with rationale and compatibility implications.

**Status:** Not started

### CURR-P2-05 — Reconcile curriculum documentation

- [x] Retain the old mapping register as a dated historical snapshot and create a source-aligned v1.0.13 mapping inventory.
- [x] Distinguish historical findings and release-specific counts from current source facts in the documentation index.
- [x] Add an index that points to the canonical tracker, active release manifest, current lesson datasets, skill catalogue, assessment profiles and generated mapping inventory.
- [ ] Reconcile historical curriculum reports that could be mistaken for live status: the 20 M7.2 snapshot reports and the 3 December audit report carry explicit historical-snapshot banners; the retained M7.2 integrity-plan filename is an authority pointer to the live tracker. Verified on this PR branch; check only after merge and CI.
- [ ] Link the index and tracker from the repository documentation README and the curriculum overview. Implemented on this PR branch; check only after merge and CI.
- [x] Update this tracker after merged batches with PR number, changed lesson IDs, validation result and reviewer evidence where available.

**Acceptance evidence:** The active curriculum tracker and source index identify the current release and canonical sources; dated reports are explicitly historical; entry points direct maintainers to one live tracker. Future documentation changes must preserve these rules.

**Status:** In progress — PR #295 established the initial index and mapping inventory; follow-up PR #296 completes the historical-banner sweep, entry-point links and post-merge evidence reconciliation. Mark Done only after PR #296 merges and its required CI passes. This documentation task does not close any curriculum authoring, mapping, progression, assessment or instructor-review task.

---

## 11. Validation and release checklist

Run the repository's curriculum integrity validation for every curriculum-data batch:

```sh
node scripts/validate-curriculum.mjs
```

Also complete the applicable repository checks for each PR:

- [ ] Prettier / formatting.
- [ ] Type checking and Svelte checks where relevant.
- [ ] Unit and integration tests.
- [ ] Curriculum validator and curriculum-specific tests.
- [ ] Full required CI.
- [ ] Manual learner-flow / browser acceptance where lesson rendering or practice behaviour changes.
- [ ] Guitar / music-content review for substantive musical edits.
- [ ] Release manifest and migration fingerprint checks where curriculum releases or migrations change.

### Curriculum data integrity

- [ ] 52 Year 1, 52 Year 2 and 48 Year 3 lessons remain linked to the correct outline records.
- [ ] Stable lesson IDs and week IDs are unique and unchanged unless specifically approved.
- [ ] Exercise IDs remain unique.
- [ ] Every lesson skill ID exists in the active catalogue.
- [ ] Every skill catalogue entry is deliberately represented or marked as deferred / not currently taught.
- [ ] Prerequisite references are valid and acyclic.
- [ ] All lesson outline checkpoints match their authored lesson counterparts.
- [ ] Release manifests and immutable curriculum snapshots remain consistent.
- [ ] No learner-specific data has entered public content.

**Release acceptance:** All required automated checks pass, all curriculum-owner decisions are recorded, and human musical review is complete for the changed content.

---

## 12. Progress log

Append one entry for every implementation batch. Keep entries chronological; do not rewrite historical evidence.

| Date | PR / commit | Scope / lesson IDs | Validation | Reviewer | Status / notes |
|---|---|---|---|---|---|
| 2026-12-09 | [PR #295](https://github.com/leenusdarnal/guitarlab/pull/295) / documentation reconciliation | Canonical curriculum tracker, source-of-truth index, generated v1.0.13 mapping inventory, docs navigation and engineering baseline | PR merged; post-merge main CI [#48296152028](https://github.com/leenusdarnal/guitarlab/actions/runs/48296152028) failed on exact merge SHA `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886` (Node.js 26 passed; application/curriculum browser acceptance timed out at line 296 during reload) | Documentation review complete for the scoped entry points; qualified musical review remains outstanding | Reconciled live status and historical-document boundaries; no curriculum JSON, mappings, assessment profiles, learner data, migrations, runtime or production settings changed. CI result remains pending. |
| 2026-12-09 | PR #294 / merged release v1.0.13 | All 52 Year 1 lessons; 38 previously generic lessons rewritten | Curriculum validation passed; post-merge GuitarLab CI run [#48287794444](https://github.com/leenusdarnal/guitarlab/actions/runs/48287794444) completed successfully with all three jobs passing | Qualified guitar-instructor review pending | Core task-specific rewrite merged. Follow-up audit found residual generic subfields in 38 lessons; second-pass work tracked under CURR-P1-04. |
| 2026-11-18 | Audit baseline | 152 lessons / 391 mappings | Source metrics inspected | Pending | Tracker created; no curriculum data changed by the audit |
| 2026-12-09 | PR #286 / merged release v1.0.8 | P0: y2-w35 interval lesson | Curriculum validation and required GuitarLab CI passed | Guitar-instructor review pending | Replaced chord-voicing content with interval hearing/singing, semitone examples and transfer practice; stable IDs and learner history preserved |
| 2026-12-03 | PR #244 / draft, superseded | Jazz & Harmony W9–12; All-Round Musician W1–12 | Draft PR; its own description records curriculum validation pending final CI rerun and migration-fingerprint validation | Qualified guitar-instructor review remains outstanding | Historical candidate for the same 16 lessons later completed and merged through PR #288 / release v1.0.9. PR #244 remains open/draft and is not a separate completion or release; do not count its lessons twice |
| 2026-12-09 | PR #288 / merged release v1.0.9 | Jazz & Harmony W9–12; All-Round Musician W1–12 | Curriculum validation and required GuitarLab CI passed | Qualified guitar-instructor review pending | Completed task-specific specialist-route authoring; preserved stable IDs and learner history |
| 2026-12-09 | PR #289 / merged release v1.0.10 | Year 1 W45 TAB sight-reading | Curriculum validation and required GuitarLab CI passed | Qualified guitar-instructor review pending | Clarified TAB sight-reading with an original two-bar phrase, repeated note and full-beat rest; taxonomy evidence aligned; stable IDs preserved |
| 2026-12-09 | PR #291 / merged release v1.0.11 | Year 1 W03 TAB and chord-box map reading | Full GuitarLab CI run #2354 passed, including curriculum validation, migration checks, unit tests, production build and browser acceptance | Qualified guitar-instructor review pending | Replaced generic objectives and criteria with explicit six-line standard-tuning TAB and open-position Em chord-box reading; stable IDs and learner history preserved |
| 2026-11-18 | PR #180 / merged release v1.0.7 | P0: y1-w02, y1-w20, y2-w01, y2-w02; add `instrument.fretting`; octave mapping correction | Curriculum validation [#44287911106](https://github.com/leenusdarnal/guitarlab/actions/runs/44287911106) and required PR CI [#44287911608](https://github.com/leenusdarnal/guitarlab/actions/runs/44287911608) passed | Curriculum-owner / guitar-instructor review pending | Four P0 corrections merged in v1.0.7; stable lesson/week IDs preserved; manual content review remains open |

### Decision log

| Date | Decision | Rationale / evidence | Approved by | Related task / PR |
|---|---|---|---|---|
| 2026-11-18 | Add `instrument.fretting` and correct P0 mappings | Week 2 clean-fretting outcome lacked a direct skill ID; content model already anticipated the instrument skill | Pending curriculum-owner review | PR #180 / curriculum-v1.0.7 |
| 2026-12-09 | Treat PR #244 as superseded historical evidence, not separate curriculum completion | PR #244 and merged PR #288 cover the same Jazz & Harmony W9–12 and All-Round Musician W1–12 scope; #288 is the authoritative merged release record | Reconciliation entry; instructor review still pending | PR #244 → PR #288 / curriculum-v1.0.9 |
|  |  |  |  |  |

### Blockers and deferred items

| Item | Blocker / reason | Owner | Next review date | Status |
|---|---|---|---|---|
| Review `instrument.fretting` definition and Year 1 Week 2 mapping in v1.0.7 | Confirm that the new skill boundary and evidence criteria match the intended curriculum standard | Curriculum owner / guitar instructor |  | Ready for review |

---

## 13. Overall completion criteria

The curriculum audit can be closed only when:

- [ ] Both P0 instructional errors and the identified Year 2 scope/mapping issues are resolved and reviewed.
- [ ] All 48 Year 3 lessons are fully task-specific and reviewed.
- [ ] All 104 Year 1 / Year 2 lessons meet the authoring standard.
- [ ] All 152 lessons have an explicit prerequisite / no-prerequisite decision.
- [ ] All 393 current skill associations have an evidence-backed disposition.
- [ ] All 35 skills have a reviewed introduction → practice → independent performance → retention → transfer progression, or a documented reason why a stage is not applicable.
- [ ] Candidate taxonomy gaps have approved decisions.
- [ ] Assessment profiles have appropriate human review and remain non-automated until justified.
- [ ] Required curriculum validation, repository CI and human musical review pass.
- [ ] Documentation and release metadata reflect the same current curriculum baseline.
- [ ] Learner history, release compatibility and privacy guarantees are preserved.

**Closure rule:** Do not mark the curriculum “complete” solely because all JSON files validate, all lesson cards render, or every week has a title and checkpoint. Completion requires instructional specificity, musical accuracy, coherent progression and evidence that the learner can apply and retain the skills.


---

## 14. Fresh repository and evidence audit — 8 December 2026

> **Historical snapshot — 8 December 2026.** The release IDs, counts and findings in this section describe the earlier source baseline and are retained as audit history. They are not current status. Use the executive summary above and the v1.0.13 source audit in Section 16 for current facts.

**Audit type:** Read-only source-data review and independent evidence review  
**Source baseline:** `main` at `43399c1d85f0fe351fab36692b6858ebb971c4d1`  
**Active release:** `curriculum-v1.0.7` (published 18 November 2026)  
**Content changes made during this audit:** None. This update records findings only.

### 14.1 Executive judgement

The curriculum has a sound structural foundation and broad musical coverage. It is **not ready to close**. The largest remaining issue is instructional specificity: 104 of 152 lessons still use the same generic second and third objectives and a shared plain-language explanation frame. The specialist All-Round Musician route is the clearest content gap, with 0 of 12 lessons task-specific.

The read-only checks confirm that the lesson records are structurally connected and skill IDs resolve. They do not establish that every exercise is musically accurate, that progression is fully specified, or that learners retain and transfer the skills. Human review by a qualified guitar instructor remains a release requirement.

### 14.2 Source integrity and structural findings

The active source files were inspected directly:

- `content/curriculum/year-1.json` and `year-1-lessons.json`
- `content/curriculum/year-2.json` and `year-2-lessons.json`
- `content/curriculum/year-3-specialisations.json` and `year-3-specialisation-lessons.json`
- `learning-framework.json`, `lesson.schema.json`, `skill-catalog.json`, `skill-assessment-profiles.json`, `practice-taxonomy.json` and `release.json`

| Check | Observed result | Assessment |
|---|---:|---|
| Lesson records | 152 (52 Year 1, 52 Year 2, 48 specialist) | Complete source coverage |
| Outline-to-lesson links | 152/152 | Every lesson points to an existing outline record |
| Title and route alignment | 152/152 | No title or route mismatches found |
| Duplicate lesson IDs | 0 | No duplicate IDs found |
| Missing/orphan outline links | 0 | No broken links found |
| Required lesson content fields | 152/152 | Structural completeness only |
| Skill catalogue | 35 stable IDs | All 35 are used at least once |
| Lesson-to-skill associations | 390 | All referenced IDs resolve; dispositions remain open |
| Assessment profiles | 35/35 | All draft; none approved for automated grading |
| Practice taxonomy exercise scopes | 24 | Sparse coverage relative to 152 lessons |

Every lesson contains objectives, explanation, demonstration guidance, ordered lesson blocks, four exercise types (recall, focused practice, musical application and reflection), musical application, success criteria, common mistakes/corrections, an accessible alternative, retrieval and review prompts, practice options, instructor notes, a checkpoint, skill IDs and worked examples.

This is a strong content contract. It must not be confused with pedagogical completeness or human musical validation.

### 14.3 Authoring specificity — current source count

The source scan reproduces the tracker’s 48/152 task-specific authoring count:

| Route | Task-specific | Remaining generic |
|---|---:|---:|
| Year 1 | 11/52 | 41 |
| Year 2 | 5/52 | 47 |
| Rock & Blues | 12/12 | 0 |
| Fingerstyle & Acoustic | 12/12 | 0 |
| Jazz & Harmony | 8/12 | 4 |
| All-Round Musician | 0/12 | 12 |
| **Total** | **48/152** | **104** |

The 104 remaining lessons use the exact same second objective — “Perform the target task accurately at a comfortable, controlled tempo” — and third objective — “Apply the skill in a short musical context and identify one next improvement.” Their plain-language explanations also use the same generic instructional frame with the lesson focus inserted.

Further current-source measures:

- `explanation.keyIdea` contains 61 distinct texts across 152 lessons.
- The 760 success-criteria entries contain 353 distinct texts.
- The three most repeated criteria appear in 108, 104 and 104 lessons respectively. The general comfort/safety criterion is useful, but repeated generic criteria cannot independently verify a specific skill.
- Task-specific authoring has improved the curriculum, but the remaining generic objectives and criteria still weaken learner clarity, skill evidence and adaptive recommendations.

**Priority:** Complete the 87 remaining Year 1/Year 2 lessons and the 16 remaining specialist lessons in small reviewed batches. Keep the existing lesson and week IDs stable.

### 14.4 Progression, pathways and strand coverage

**Prerequisites**

- All 152 `prerequisites` arrays are empty in the active release.
- 44 lessons have `priorTopicsToRefresh`; the remaining 108 do not.
- All 48 specialist lessons have empty prerequisites. Forty-four have refresh guidance, but refresh text is not a substitute for explicit essential or recommended dependencies.
- The weekly sequence is coherent at outline level, but the data does not yet distinguish “no prerequisite”, “recommended prior skill” and “essential mastery prerequisite”.

Do not add blanket gates. Record a deliberate dependency decision for every lesson and explain route-entry expectations so experienced learners can enter by evidence rather than calendar time.

**Ear and musicianship**

The learning framework says ear, singing and audiation recur every week from Year 1 Week 1. The active lesson catalogue has explicit `ear.*` skill mappings in only 12 lessons. Many lessons contain listening or humming prompts, but the current mapping does not demonstrate a consistently assessable ear-learning progression across the full course. Audit the weekly tasks against the framework and map only outcomes that are actually taught and demonstrated.

**Reading and notation**

Year 1 includes optional staff-reading content and a later reading checkpoint. However, the skill catalogue currently has `notation.tab`, not a distinct staff-reading skill. Year 1 Week 45 is now explicitly a TAB sight-reading lesson: the title, original two-bar task, string/fret instructions and existing `notation.tab` mapping agree. The example supplies a separate 4/4 count-and-rhythm row because TAB alone does not reliably encode note duration. Standard staff reading remains optional enrichment; no `notation.staff` skill ID was invented or added.

**Repertoire**

All 152 lessons have a musical-application field, which is positive. A text scan found explicit song/piece/tune/repertoire language in 56 lessons. Review whether the remaining applications are sufficiently musical and connected to learner-chosen repertoire, rather than treating the presence of an application field as proof of repertoire-led learning.

**Specialist pathways**

The four routes have 12 lessons each and all route IDs align with the outline. Rock & Blues and Fingerstyle & Acoustic have complete task-specific authoring. Jazz & Harmony Weeks 9–12 and the full All-Round Musician route remain generic. Route-specific instrument assumptions, entry skills and expected outcomes should be explicit without making specialist routes mandatory for every learner.

### 14.5 Skill mapping, assessment and practice taxonomy

**Skill mapping**

All 390 active lesson-to-skill associations reference valid IDs, and every catalogue skill is used. This is a referential-integrity pass, not a mapping-quality pass. The full 390-association disposition remains open. The historical focused review of 54 high-risk associations identified 26 likely unsupported mappings, but that review predates the current v1.0.7 corrections and must be rebaselined before its counts are treated as current. The v1.0.7 corrections to Year 1 Weeks 2 and 20 and Year 2 Weeks 1 and 2 remain awaiting curriculum-owner / guitar-instructor review.

**Assessment profiles**

All 35 skill profiles contain three distinct criteria, evidence types, a retention probe and a transfer probe. They remain draft and none is approved for automated decisions. This is the correct safety boundary. Next work is expert review, level/style-sensitive descriptors and a pilot with more than one reviewer to examine interpretation and disagreement. Do not introduce universal cut scores or automatic mastery decisions from these drafts.

**Practice taxonomy**

The active taxonomy contains 24 exercise-scope records for 152 lessons. All 24 reference an existing lesson and exercise, and each has source evidence. Coverage is still sparse. Two records need better evidence traceability:
- Year 1 Week 17 tags both C-major construction and A-minor-pentatonic note-set work, while its recorded source-evidence sentence mentions only the C-major fragment. The lesson exercise does include both tasks; update the evidence text or split the scope so both tags are auditable.
- Rock & Blues Week 4 tags alternate picking, string crossing and legato. The lesson exercise contains all three, but the recorded source-evidence sentence describes only the D/G-string picking section and omits the B-string legato cell.

These are evidence-record completeness issues, not confirmed incorrect lesson tags. Expand taxonomy coverage only from explicit task instructions and success criteria.

### 14.6 Independent research review

The external review used the Oak National Academy curriculum principles as a quality-assurance lens (knowledge/vocabulary, sequencing/coherence, evidence-informed design, flexibility, diversity and accessibility), alongside course-quality and feedback-pedagogy review frameworks. These are review frameworks, not proof of guitar-specific learning effects.

Research and benchmark review covered:

- **Guitar-specific auditory feedback:** A 2022 *Scientific Reports* study included 115 music students (56 guitarists and 59 pianists, ages 11–32). Auditory feedback was particularly important for less experienced players; listening during practice supported performance outcomes. This supports audible models and listening while playing, but it is not an adult-only trial. [Study](https://www.nature.com/articles/s41598-022-24262-x).
- **Performance assessment:** A 2024 PRISMA systematic review examined 20 publications and 26 assessment systems. It found technical, expressive and musical-feature criteria, but no differentiation of criteria by learner stage. This supports clearer beginner/intermediate/advanced descriptors and instrument/style-sensitive assessment. [Review](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1467434/full).
- **Technology feedback:** A 2026 systematic review retained 29 instrumental-feedback records. Later-session retention and testing on different pieces were uncommon, and the studies were too heterogeneous for a defensible pooled ranking of technologies. Immediate feedback must not be treated as proof of durable learning. [Review](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1956107/full).
- **Practice and spacing:** Music-practice meta-analyses find associations between task-relevant practice and achievement, but do not establish a universal number of practice hours. Spaced melodic-learning evidence supports distributing learning across sessions; evidence for interleaving is more mixed and task-dependent. [Platz et al.](https://doi.org/10.3389/fpsyg.2014.00646), [Macnamara et al.](https://doi.org/10.1177/0956797614535810), [Katz and Wiseheart](https://journals.sagepub.com/doi/10.1177/03057356251401906), [Carter and Grahn](https://doi.org/10.3389/fpsyg.2016.01251), [spacing/interleaving review](https://doi.org/10.1007/s10648-021-09613-w).
- **Self-regulated practice:** A systematic review found heterogeneous, generally modest relationships between self-regulation and music learning. A plan–attempt–listen–diagnose–adjust–reflect cycle is a defensible design, not a guarantee of achievement. [Review](https://doi.org/10.1177/0305735614554639).
- **Guitar curriculum benchmarks:** RCM classical, ABRSM classical, Trinity acoustic and Berklee course catalogues combine repertoire with technical work and musicianship in different ways. They are useful coverage and destination references, not causal evidence that one syllabus is more effective. [RCM syllabus](https://files.rcmusic.com/sites/default/files/S47_GuitarSyllabus_ONLINE_2018_F.pdf), [ABRSM syllabus](https://www.abrsm.org/sites/default/files/2025-05/Guitar%20Practical%20Grade%20Syllabus_0.pdf), [Trinity acoustic syllabus](https://www.trinitycollege.com/resource?id=8898), [Berklee guitar courses](https://college.berklee.edu/guitar/guitar-courses).
- **Physical comfort and accessibility:** Guitar posture studies are observational and musician-health intervention reviews report heterogeneous evidence. Keep comfort, accessible alternatives and stop-if-pain guidance, but do not claim that one posture, wrist angle or exercise routine is proven to prevent injury. [Guitar posture study](https://doi.org/10.1371/journal.pone.0262207), [musician health systematic review](https://doi.org/10.1080/19338244.2020.1860879).

**Evidence limitation:** Direct comparative trials of complete adult beginner-to-intermediate guitar curricula remain scarce. Several findings come from mixed guitar/piano samples, advanced musicians, other instruments or institutional syllabi. These sources support design principles and questions to test, not a claim that GuitarLab’s proposed sequence is experimentally proven to be optimal.

### 14.7 Research tools and execution limits

- **OMG Skills:** Retrieved and applied curriculum-review, course-quality and feedback-pedagogy frameworks. No skills were installed into the repository.
- **Keenable:** Searched and fetched peer-reviewed guitar research and official guitar syllabi.
- **Exa:** Completed a multi-theme deep research run covering sequencing, spacing/interleaving, practice, feedback, ear/rhythm, repertoire, assessment, accessibility/health and specialist pathways.
- **Firecrawl:** Searched research sources and directly inspected the auditory-feedback and music-assessment papers.
- **TinyFish:** A deep-research run was attempted, but the service rejected it because the connected wallet had no available credits. No TinyFish report is included or claimed.

### 14.8 Prioritised audit actions

| Priority | Action | Evidence required |
|---|---|---|
| P1 | Finish task-specific authoring for the remaining 104 lessons | Objectives, explanations, examples, criteria and checkpoints directly test each lesson’s actual musical target |
| P1 | Define explicit prerequisite / no-prerequisite decisions and route-entry expectations | All 152 lessons deliberately reviewed; dependencies valid and acyclic; recommended vs essential dependencies distinguished |
| P1 | Rebaseline and disposition all 390 skill mappings | Every association has a Keep / Remove / Add / Clarify / Escalate decision with lesson-task evidence |
| P1 | Complete instructor review of the four v1.0.7 corrections | Guitar instructor signs off accuracy, scope and mapping for y1-w02, y1-w20, y2-w01 and y2-w02 |
| P1 | Clarify Year 1 Week 45 reading target and the ear-strand progression | TAB vs staff-reading intent is explicit; weekly ear outcomes are visible and mapped only when assessable |
| P2 | Review all 35 draft assessment profiles with instructors and pilot reviewers | Criteria are interpretable, level/style appropriate, and tested for reviewer agreement; no automated grading until separately approved |
| P2 | Expand and correct practice-taxonomy evidence | Source evidence captures every tagged task dimension; coverage grows only from explicit lesson evidence |
| P2 | Resolve candidate skill gaps | Owner decisions for staff notation, arpeggios, slides/dynamics and other candidates are recorded before adding IDs |
| P2 | Test delayed retention and changed-context transfer | Learners demonstrate the skill later without immediate prompts and in a new musical context |
| P2 | Complete accessibility, physical-comfort and repertoire review | Human review covers adaptation, instrument/style assumptions, repertoire choice and safe practice boundaries |

**Audit closure remains blocked** until task-specific authoring, progression decisions, mapping dispositions, human musical review and the existing validation checklist are complete. No lesson content or application code was changed by this audit.


---

## 15. Year 1 actionable-authoring batch — 9 December 2026

**Baseline:** `main` after `curriculum-v1.0.12`  
**Proposed release:** `curriculum-v1.0.13`  
**Scope:** all 52 Year 1 lessons; 38 lessons whose objectives still used the generic authoring template were rewritten. The other 14 already had task-specific objectives and were retained.  
**Stable data:** lesson/week/exercise IDs and existing skill IDs and mappings are preserved.  
**Authoring changes:** PR #294 added task-specific objectives, explanations, worked examples, demonstrations, exercise instructions, musical applications, checkpoints and accessible alternatives across all 52 weeks.  
**Second-pass correction:** a post-merge scan found residual generic subfields in 38 lessons: the third learning objective, four of five success criteria, three exercise success statements, three retrieval prompts and all four common-mistake/correction pairs still reuse shared template language. These are tracked under CURR-P1-04; the earlier claim that all criteria and corrections were fully task-specific was too broad.
**Review boundary:** structural validation does not establish musical accuracy or instructor approval. Qualified guitar-instructor and curriculum-owner review remains required; no assessment profile is approved for automated mastery decisions.  
**Release integrity:** prior releases and learner evidence remain unchanged.


---

## 16. Post-PR #294 source audit — 9 December 2026

**Audit type:** Read-only source scan against merged `main`; no lesson data changed in this audit.
**Source baseline:** `main` at `6ac2ae4f89e7678e8fa10814028cf23df2d06360`.
**Active curriculum release:** `curriculum-v1.0.13`.
**Merged change:** [PR #294](https://github.com/leenusdarnal/guitarlab/pull/294).
**Post-merge validation:** curriculum validation [run #48287794538](https://github.com/leenusdarnal/guitarlab/actions/runs/48287794538) passed. GuitarLab CI [run #48287794444](https://github.com/leenusdarnal/guitarlab/actions/runs/48287794444) completed successfully on exact merge SHA `6ac2ae4f89e7678e8fa10814028cf23df2d06360`; application/curriculum validation, Node.js 26 compatibility and required legacy status all passed.

### 16.1 Structural reconciliation

| Measure | Observed |
|---|---:|
| Year 1 / Year 2 / Year 3+ lessons | 52 / 52 / 48 |
| Total lesson records | 152 |
| Unique lesson IDs | 152 |
| Exercises | 608 |
| Skill catalogue IDs | 35 |
| Lesson-to-skill associations | 393 |
| Unknown skill references | 0 |
| Lessons with formal prerequisites | 0 |
| Lessons with prior-topic refresh entries | 44 |
| Total prior-topic refresh records | 87 |
| Assessment profiles | 35, all draft |
| Year 1 outline/lesson checkpoint mismatches | 0 |
| Year 2 outline/lesson checkpoint mismatches | 0 |

The outline checkpoints currently match the authored lesson checkpoints exactly in both Year 1 and Year 2. This is structural alignment only; a matching short checkpoint is not necessarily a sufficiently explicit learner-facing success statement.

### 16.2 Residual generic-authoring scan

The scan looked for exact repeated template language and known generic authoring patterns. It does not assess every sentence, musical correctness or pedagogical effectiveness.

| Level | Lessons with residual generic templates | Findings |
|---|---:|---|
| Year 1 | 38 / 52 | Repeated third objective (38); four generic success criteria per lesson (152); three generic exercise success statements per lesson (114); three generic retrieval prompts per lesson (114); four repeated common-mistake/correction pairs per lesson (152). |
| Year 2 | 46 / 52 | Historical v1.0.13 scan only. PR #303 completed task-specific authoring for all 52 lessons in v1.0.16; qualified instructor review remains open. |
| Year 3+ | 0 / 48 | No matches for the scanned generic templates; qualified musical and mapping review remains required. |

The 68 lessons without matches in these scanned fields are not thereby certified as pedagogically complete. All 152 still require the broader checks in this tracker, including accuracy, mapping, progression and instructor review.

### 16.3 Corrected priority order

1. **CURR-P1-04:** finish the 38 Year 1 second-pass lessons; replace the exact generic fields with evidence tied to each actual task and add regression coverage.
2. **CURR-P1-05:** Year 2 task-specific authoring is complete in merged v1.0.16; complete qualified instructor review.
3. **CURR-P1-06 / P1-07:** use the active v1.0.16 mapping evidence register and review all 393 lesson-skill associations.
4. **CURR-P1-08 / P1-09:** decide prerequisites and map introduction, guided practice, independent performance, retention and transfer across all 35 skills.
5. **CURR-P2-01 / P2-04:** review the 35 draft assessment profiles and resolve candidate skill-definition gaps with curriculum-owner approval.

### 16.4 Limitations and release guardrails

- No lesson content, mappings, prerequisites, assessment profiles, migration files or release metadata were changed during this read-only scan.
- Do not change stable lesson, week, exercise or skill IDs.
- Do not promote draft assessment profiles to automated grading.
- Do not infer prerequisite mastery from week order.
- Do not describe the curriculum audit as complete until all closure criteria above have evidence and qualified musical review is recorded.
- Recheck the post-merge GuitarLab CI run before starting a curriculum content release that depends on this baseline.


---

## 17. Documentation reconciliation — 9 December 2026

**Baseline at the time of PR #295:** `curriculum-v1.0.13`, source commit `6ac2ae4f89e7678e8fa10814028cf23df2d06360`. The current documentation merge baseline is recorded in Section 18.
**Scope:** Documentation only. No lesson JSON, skill catalogue, assessment profile, mapping source data, learner evidence, migration, runtime or production configuration changed.

- Added `docs/CURRICULUM_DOCUMENTATION_INDEX.md` to identify authoritative current sources and clearly classify dated reports.
- Added `docs/CURRICULUM_V1_0_13_LESSON_SKILL_MAPPING_REGISTER.md`, generated from all 152 current lessons and all 393 associations. It includes task evidence cues and marks every association pending human review; it does not claim mapping approval.
- Marked the 3 December curriculum audit report as historical.
- Updated this tracker to reference the index and generated register, corrected CURR-P1-06 and CURR-P2-05 status, and explicitly marked the 8 December source audit as historical.
- Existing M7.2 reports already carrying historical-snapshot banners remain unchanged; their old counts are preserved as dated evidence rather than silently rewritten.
- PR #294 post-merge GuitarLab CI passed in run [#48287794444](https://github.com/leenusdarnal/guitarlab/actions/runs/48287794444). PR #295 subsequently merged the documentation reconciliation; its post-merge main CI [#48296152028](https://github.com/leenusdarnal/guitarlab/actions/runs/48296152028) failed on exact merge SHA `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886`: Node.js 26 compatibility passed, while application/curriculum browser acceptance timed out at line 296 during reload. Resolve the browser-test failure and verify a later exact-SHA main run before calling this baseline CI-verified.

**Review limitation:** This reconciliation improves document authority and traceability; it does not complete the 393 mapping decisions, 38 Year 1 second-pass lessons, 46 Year 2 authoring gaps, prerequisite decisions, progression review or qualified instructor sign-off.


## 18. Post-PR #295 tracker reconciliation — 9 December 2026

**Current source baseline:** `main` at `06d3a1b12cfd83d0ef49ef6204846e7d2e8a7886`; active curriculum remains `curriculum-v1.0.13`. [PR #295](https://github.com/leenusdarnal/guitarlab/pull/295) is merged. Post-merge GuitarLab CI [run #48296152028](https://github.com/leenusdarnal/guitarlab/actions/runs/48296152028) failed on this exact SHA: Node.js 26 compatibility passed; the application/curriculum job timed out in `scripts/curriculum-browser-acceptance.mjs:296` during lesson reload verification. The baseline is not CI-verified; a root-cause fix and successful rerun are required.

### Reconciled decisions and ownership

- The curriculum audit tracker remains the sole live curriculum work queue. The engineering-quality tracker remains the sole engineering/release-quality queue. The roadmap remains milestone-level; the superseded execution and implementation trackers remain navigation pointers only.
- The curriculum documentation index is the authority map for active source files, generated inventories, current design references and dated historical reports. Historical M7.2 registers and the 3 December audit report are not rewritten to resemble current release data.
- The current source facts remain those of `curriculum-v1.0.13`: 152 lessons, 608 exercises, 35 skill IDs, 393 lesson-to-skill associations, zero unknown skill references, 44 lessons with 87 prior-topic refresh records, and 35 draft assessment profiles. These counts are inventories, not pedagogical approval.
- CURR-P1-04 authoring is delivered in PR #316; qualified Year 1 review remains open. CURR-P1-05 Year 2 authoring is delivered in PR #303; qualified Year 2 review remains open. CURR-P1-06/P1-07 remain open for human evidence review and dispositions across all 393 associations. CURR-P1-08/P1-09 remain open for deliberate prerequisite and 35-skill progression/retention/transfer decisions. CURR-P2-01 remains open for review of all 35 draft assessment profiles.
- No prerequisite, mapping, assessment or instructor approval was inferred from lesson order, keyword similarity, schema validity or automated CI.

### Documentation sweep scope and limits

The repository documentation inventory contains 84 Markdown documents under `docs/` at this baseline. The reconciliation checked the live navigation/authority files, the curriculum overview, the canonical curriculum and engineering trackers, the current mapping index, and the dated 3 December audit report. The index classifies supporting design/research references separately from historical M7.2 and dated audit snapshots. This was a targeted authority and stale-status reconciliation, not a claim that every sentence in all 84 documents received a line-by-line pedagogical or technical review.

### Release and safety guardrails

- Documentation-only scope: no curriculum source JSON, stable IDs, mappings, prerequisites, assessment profiles, migrations, learner records, application runtime or deployment configuration changed.
- Do not mark CURR-P1-04/05/07/08/09 or instructor review complete until their own acceptance evidence is recorded.
- Do not deploy based solely on a green CI run. Production source SHA, smoke tests, database migration state and rollback rehearsal remain separate QA-04 evidence.
- Preserve the distinction between automated validation, qualified musical review and owner decisions.

**Status:** PR #295's initial documentation reconciliation is merged; this follow-up reconciliation is proposed in PR #296 and is not complete until that PR merges with passing CI. The post-merge main CI for PR #295 failed on the exact SHA; the browser-acceptance reload timeout is tracked in [Issue #297](https://github.com/leenusdarnal/guitarlab/issues/297) and remains open for root-cause resolution. Content remediation remains the next curriculum implementation work, beginning with CURR-P1-04.


## Complete Year 2 authoring — proposed v1.0.16 (9 December 2026)

- Main baseline verified at `0657b1c803fb54a4394c79143a12f2c3bdbf74b2`; post-merge full GuitarLab CI [#48368214418](https://github.com/leenusdarnal/guitarlab/actions/runs/48368214418) and curriculum validation [#48368214610](https://github.com/leenusdarnal/guitarlab/actions/runs/48368214610) passed before the authoring branch was created.
- One branch and one intended PR: `curriculum/year-2-complete-52-week-authoring`. Scope is the complete 52-week Year 2 route, not a Weeks 7–10 sub-batch.
- Weeks 1–6 retain their prior authored material; Weeks 7–52 now have week-specific objectives, conceptual explanations, demonstration steps, drills, musical applications, measurable criteria, common-error corrections, accessible alternatives and retrieval prompts. The two guided-demonstration blocks in Weeks 1–2 were aligned with their canonical step arrays; a full 52-week parity check passed.
- Existing lesson, exercise and skill identifiers and outline checkpoint text are preserved. The release is additive as `curriculum-v1.0.16`; migration `0016_curriculum_release_1_0_16.sql` seeds 152 lessons and 35 skills under the new release ID without rewriting learner history.
- The v1.0.16 mapping register contains 152 lessons, 35 skill IDs and 393 associations. All associations remain pending evidence-based human review; no mapping approval is inferred from authoring or generation.
- **Open acceptance:** PR-head curriculum validation, full CI, rendered curriculum browser acceptance and independent guitar-instructor review. Automated checks do not substitute for musical/pedagogical sign-off.


## Year 3 progression audit and Year 4 blueprint — PR #305 merged (10 December 2026)

- PR [#305](https://github.com/leenusdarnal/guitarlab/pull/305) merged at `6145a5ddce5aa94c53145104d445f1c52fa841c6`.
- The merged audit artifacts document the 35 stable Year 3 skill IDs, 152 lessons and 393 lesson-to-skill associations; these counts are inventory exposure, not evidence of mastery or mapping correctness.
- The prerequisite decision register contains 48 Year 3 lesson decisions. Shared-skill matches remain review candidates; no hard prerequisites or learner gates were introduced.
- The 52-week Year 4 Advanced Guitarist blueprint remains a proposal. It is not an active learner route or a published curriculum release.
- Exact PR-head GuitarLab CI [#48381118844](https://github.com/leenusdarnal/guitarlab/actions/runs/48381118844) passed. Post-merge CI on the exact merge SHA is recorded above and must finish before release completion.

## Year 3 formative progression checkpoints — merged v1.0.18 (PR #307; historical release)

PR #307 added the eight route-specific formative checkpoints across the four optional Year 3 specialisations. This section records that historical release. The current active release is `curriculum-v1.0.19` (PR #316 merge SHA `5305226d7f9c8d31f8c303238f628793788a277b`). The exact-merge-SHA GuitarLab CI and curriculum validation passed in runs #48732646873 and #48732647088. The v1.0.18 migration and learner-history boundaries remain immutable historical evidence; this section is not the live current-release status.

- PR [#307](https://github.com/leenusdarnal/guitarlab/pull/307) carries the eight route-specific checkpoints onto the PR #305 merge baseline.
- Each of the four optional routes has a formative midpoint review at week 6 and a formative capstone at week 12. Tasks include a performance/application prompt, observable evidence cues and a reflection prompt.
- At the time of the v1.0.18 release, the release manifest, skill catalogue, draft assessment profiles and practice taxonomy referenced v1.0.18; this is a historical statement superseded by v1.0.19.
- The deterministic release migration, matching snapshot and journal entry are committed as `0018_curriculum_release_1_0_18`. The existing v1.0.17 migration and learner evidence remain unchanged.
- Existing route, week, lesson, exercise and skill IDs and lesson-to-skill mappings are preserved. No prerequisites, mastery decisions or route gates are introduced.
- Exact v1.0.18 acceptance was completed before PR #316; qualified guitar-instructor review remains a separate human gate.


## Year 3 mapping triage and Year 4 skill-gap decisions — 10 December 2026

- Added `docs/YEAR_3_MAPPING_EVIDENCE_TRIAGE.md` with three focused review candidates: All-Round Musician Week 1 listening journal → `arrangement.song-form`; Fingerstyle & Acoustic Week 10 open-D pedal → `ear.intervals`; and Fingerstyle & Acoustic Week 12 capstone → `harmony.open-chords`.
- These are evidence questions, not automatic mapping removals. No lesson, mapping, stable ID, assessment profile, prerequisite, migration or learner record changed. Qualified instructor / curriculum-owner dispositions remain pending.
- Added `docs/YEAR_4_SKILL_GAP_DECISION_REGISTER.md` comparing the proposed Year 4 outcomes with all 35 stable catalogue definitions. It identifies partial coverage for harmonic improvisation, composition / motif development and guitar orchestration, and material gaps in production workflow and ensemble communication / live-set planning.
- Candidate Year 4 concepts are not approved IDs. No catalogue, assessment, lesson, route or migration changes were made. The 52-week Year 4 blueprint remains proposal-only pending outcome and taxonomy approval.
- PR #308 documentation reconciliation is merged at `6e478a222058548a175af3054c7cc8f9ba9f0dfd`; its exact PR-head GuitarLab CI run [#48387156546](https://github.com/leenusdarnal/guitarlab/actions/runs/48387156546) passed. The preceding Year 3 v1.0.18 merge-SHA GuitarLab CI [#48386500549](https://github.com/leenusdarnal/guitarlab/actions/runs/48386500549) and curriculum validation [#48386500304](https://github.com/leenusdarnal/guitarlab/actions/runs/48386500304) both passed.
- This documentation batch is advisory and does not close the full 393-association mapping review or author / publish Year 4.


## CURR-P1-11 — Year 3 mapping evidence workbook

**Status:** Evidence workbook authored; qualified instructor / curriculum-owner dispositions remain open.  
**Baseline:** `curriculum-v1.0.18`; Year 3 lesson source v1.0.9; skill catalogue v1.0.1.  
**Scope:** 48 lessons and 172 lesson-to-skill associations across Rock & Blues (54), Fingerstyle & Acoustic (58), Jazz & Harmony (32) and All-Round Musician (28).

**Implementation:** Added `docs/YEAR_3_MAPPING_EVIDENCE_WORKBOOK.md`. It places each lesson's stable skill IDs and catalogue definitions beside all three objectives, four exercise success criteria, five lesson success criteria, musical-application prompt and checkpoint. The workbook is source-derived and preserves the existing mapping data.

**Acceptance evidence:** 48 unique lessons; 172 associations; all 172 references resolve to the 35-ID catalogue; no source JSON, stable ID, mapping, assessment profile, prerequisite, migration or learner record changed.

**Review still required:** Each association needs an independent construct-fit disposition and exact evidence rationale from a qualified instructor, with curriculum-owner confirmation where a mapping or skill definition is changed. The workbook does not auto-approve mappings or establish mastery.

**Release boundary:** Any approved content or mapping correction must be made in canonical source files and published as a new additive immutable curriculum release with generated inventory, migration and tests. Do not rewrite v1.0.18.


## CURR-P1-12 — Year 3 prerequisite sequence evidence workbook

**Status:** Evidence workbook authored; all 48 prerequisite / refresher / no-dependency decisions remain pending qualified instructor and curriculum-owner review.  
**Baseline:** `curriculum-v1.0.18`; Year 3 specialist lesson source v1.0.9.  
**Scope:** All 48 lessons across Rock & Blues, Fingerstyle & Acoustic, Jazz & Harmony and All-Round Musician.

**Implementation:** Added `docs/YEAR_3_PREREQUISITE_SEQUENCE_EVIDENCE_WORKBOOK.md`. For each lesson it places current objectives, checkpoint, mapped skills and refresh guidance beside the immediate prior lesson's objectives and checkpoint, including shared skill IDs only as sequence clues. Route-entry lessons are explicitly separated from within-route progression.

**Guardrails:** Existing formal prerequisite arrays remain empty. No lesson source, route metadata, skill mapping, assessment profile, migration or learner record changed. The workbook does not approve gates or infer dependencies from week order or shared mappings.

**Acceptance:** 48 lesson decisions have a consistent evidence template and an explicit Hard prerequisite / Optional non-blocking refresher / No dependency decision field. Any approved hard gate requires canonical source change, cycle validation, new additive immutable release and access / progress-preservation tests.


## CURR-P1-13 — Skill assessment profile evidence audit

**Status:** Source-derived structural audit authored; all 35 profiles remain draft and qualified instructor / curriculum-owner review remains open.  
**Baseline:** `curriculum-v1.0.18`; skill catalogue v1.0.1; source commit `07421ce3dfe33c493ae6550298f9da9afa44089b`.  
**Scope:** 35 profiles mapped one-to-one to 35 stable skill IDs.

**Implementation:** Added `docs/SKILL_ASSESSMENT_PROFILE_EVIDENCE_AUDIT.md`, checking criteria/evidence/retention/transfer completeness, human-review flags, automated-decision boundaries and focused construct-fit questions. Structural coverage is not pedagogical validation.

**Findings:** All 35 profiles have three criteria, two or three evidence types, distinct retention and transfer probes, and `automatedDecisionStatus: not_approved`. Thirty-one require human review; four set `humanReviewRequired: false` (`ear.intervals`, `fretboard.natural-notes`, `fretboard.octaves`, `fretboard.string-map`) and require governance clarification. All 35 remain draft.

**Guardrails:** No profile, catalogue definition, lesson, mapping, prerequisite, route, migration, learner record or release changed. No mastery threshold or automated decision was introduced. Any approved canonical change requires qualified review and a new additive immutable release with validation and preservation tests.


### CURR-P1-14 — Year 4 graduate outcome, evidence review and 52-week draft authoring

- [x] Translate the seven proposed graduate outcomes into outcome-specific, observable capstone evidence proposals.
- [x] Compare outcome evidence with current 35-skill catalogue definitions and five candidate gap concepts without minting IDs.
- [x] Define owner disposition fields, cross-cutting assessment/accessibility/provenance constraints and approval gates.
- [x] Add a gate-by-gate reviewer acceptance rubric and reusable decision-record template; keep all decisions pending until qualified review.
- [x] Draft task-specific briefs for all 52 proposed weeks, with learner outcomes, worked-example focus, progressive practice, evidence checks, retrieval/transfer and access/safety guidance.
- [x] Add 52 week-specific likely-error / coaching-response / retrieval-prompt sets and reconcile the draft's limits against the live canonical lesson schema.
- [x] Reconcile the documentation index and tracker so the draft package is discoverable and its proposal-only status is explicit.
- [ ] Obtain qualified instructor / curriculum-owner dispositions for all seven outcomes and six taxonomy/portfolio decisions.
- [ ] Reconcile Year 3 mapping, prerequisite and assessment review dependencies before approving Year 4 assumptions.
- [ ] After G1–G4 approval, convert approved drafts into canonical lesson records, resolve mappings and profiles, add route/outline integration, tests and an additive immutable release.
- [ ] Complete qualified musical, notation, ergonomic, recording, ensemble and accessibility review before activation.

**Evidence:** `docs/YEAR_4_GRADUATE_OUTCOME_EVIDENCE_REVIEW.md` and `docs/YEAR_4_52_WEEK_LESSON_DRAFT_SPECIFICATION.md`. The 52-week document is a task-specific draft specification, not 52 canonical lesson records. Year 4 remains proposal-only; no active route, learner-facing release, skill ID, prerequisite, migration or learner record is created.

**Status:** Outcome/evidence framework and all 52 week-specific lesson drafts authored; canonical authoring and activation remain blocked on G1–G4 and qualified review.


## PR #313 — Year 4 outcome/evidence review and 52-week draft specification (merged 10 December 2026)

- PR [#313](https://github.com/leenusdarnal/guitarlab/pull/313) merged at `8660f59f8dc407c9122e6d342a3f0691dbb9ef6e`.
- Added the seven-outcome graduate evidence review, six pending taxonomy/portfolio dispositions, G1–G7 sequencing and reviewer acceptance rubric.
- Added task-specific draft briefs for all 52 proposed Year 4 weeks, including weekly outcomes, worked-example focus, progressive practice, evidence checks, retrieval/transfer and access/safety guidance; added 52 likely-error, coaching-response and retrieval-prompt sets.
- Exact PR-head GuitarLab CI [#48402171903](https://github.com/leenusdarnal/guitarlab/actions/runs/48402171903) passed on head `3de22e92ded00cf00eeb3ea65d940123b74f1e32`. Exact merge-SHA `main` GuitarLab CI [#48471255560](https://github.com/leenusdarnal/guitarlab/actions/runs/48471255560) passed on `8660f59f8dc407c9122e6d342a3f0691dbb9ef6e`.
- Year 4 remains proposal-only. All seven outcome decisions and six taxonomy/portfolio dispositions remain pending qualified review; G1–G4 approval is required before canonical lesson authoring. No Year 4 skill IDs, canonical lessons, route, migration, release or learner records were created.


## Documentation baseline reconciliation — 11 December 2026

- PR [#314](https://github.com/leenusdarnal/guitarlab/pull/314) merged the documentation reconciliation at `5180cb6bafb1bf107cdf81e4bdacdbc16b33dbb2`.
- Exact-merge-SHA GuitarLab CI [#48717797172](https://github.com/leenusdarnal/guitarlab/actions/runs/48717797172) completed successfully; Node.js 26 compatibility, application/curriculum validation and required legacy status all passed.
- The audit/index baseline is now the verified PR #314 merge SHA. The active curriculum release remains `curriculum-v1.0.18`.
- This update changes documentation status only. It does not close any human-review gate or change curriculum content, mappings, prerequisites, profiles, route metadata, migrations or learner records.


## Post-PR #316 active-release reconciliation — 11 December 2026

- PR [#316](https://github.com/leenusdarnal/guitarlab/pull/316) established curriculum-content source SHA `5305226d7f9c8d31f8c303238f628793788a277b` and completed the Year 1 second-pass task-specific authoring remediation across 38 lessons. The 52 lesson IDs, 208 Year 1 exercise IDs, 35 skill IDs and lesson-to-skill associations were preserved by the PR scope.
- Exact PR-head GuitarLab CI [#48729492690](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492690), PR-head curriculum validation [#48729492451](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492451), merge-SHA main GuitarLab CI [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873), and merge-SHA main curriculum validation [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088) passed.
- The authoritative `content/curriculum/release.json` now identifies `curriculum-v1.0.19` as active, parented to v1.0.18, with `publishedAt` 11 December 2026. This replaces prior index/tracker text that described v1.0.19 as proposed and v1.0.18 as active. Update current release counts only from the actual curriculum files, not from these historical statements.
- The Year 1 authoring batch is engineering-validated, not independently instructor-approved. Qualified musical accuracy, playability, ergonomic safety, accessibility, pedagogy and reference/rights review remain human gates according to the review programme.
- Preserve the Year 3 mapping/prerequisite evidence workbooks and Year 4 graduate-outcome proposal as separate evidence artifacts. Do not promote proposed Year 4 sequencing, prerequisites, skill definitions or assessment profiles to canonical learner content without the documented owner and qualified-review gates.
- The full Year 3 specialist route set and all 152 lessons remain the current catalogue shape unless machine-readable source files establish a changed count; regenerate any inventory/register from those sources.

### Curriculum-content baseline — PR #316 merged, 11 December 2026

- **Curriculum-content source SHA:** `5305226d7f9c8d31f8c303238f628793788a277b`.
- **Current main SHA:** `9c4eee4666e5524bee6bb73e47fd22c801913d22` (PR #317 merge); exact-main GuitarLab CI [#48734823272](https://github.com/leenusdarnal/guitarlab/actions/runs/48734823272) passed.
- **Active curriculum release:** `curriculum-v1.0.19`, as declared by `content/curriculum/release.json` and confirmed by the exact merge commit for PR #316.
- PR [#316](https://github.com/leenusdarnal/guitarlab/pull/316) completed the Year 1 second-pass authoring batch for the 38 audited lessons. Exact PR-head GuitarLab CI [#48729492690](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492690) and curriculum validation [#48729492451](https://github.com/leenusdarnal/guitarlab/actions/runs/48729492451) passed. Exact merge-SHA main GuitarLab CI [#48732646873](https://github.com/leenusdarnal/guitarlab/actions/runs/48732646873) and curriculum validation [#48732647088](https://github.com/leenusdarnal/guitarlab/actions/runs/48732647088) passed.
- PR #316 preserves the 52 Year 1 lesson IDs, 208 exercise IDs, 35 stable skill IDs, the existing lesson-to-skill associations and outline checkpoint text. It increments the Year 1 lesson content version to `1.0.5` and adds `validate-year1-second-pass.mjs` to the curriculum validation script.
- This is a source/CI baseline, not qualified musical approval or production deployment. Year 1–3 qualified review, Year 3 mapping/prerequisite dispositions and assessment profile approval remain open. Year 4 stays proposal-only behind G1–G4 and qualified review.

### Required next reconciliation work

1. Regenerate the curriculum source-count and lesson-to-skill inventory from the active v1.0.19 JSON. Do not carry v1.0.13/v1.0.16 counts forward as if freshly measured.
2. Update every live Year 1/Year 2/Year 3 authoring task against the actual merged source; move fully delivered authoring-only scope to complete while leaving musical-review scope open.
3. Review the Year 3 mapping workbook (172 associations), prerequisite workbook (48 lesson decisions), full mapping register (393 associations) and 35 assessment profiles through qualified instructor/curriculum-owner dispositions.
4. Keep Year 4's seven outcomes, six taxonomy/portfolio decisions and 52-week brief package as proposals until documented G1–G4 decisions are approved. No inferred skill IDs, formal prerequisites or active route.
5. Keep PR/CI/main state separate. The latest CI failure issue #297 remains an open issue record and requires an evidence-based status check before closure.


## Canonical curriculum source inventory — verified at v1.0.19 — 11 December 2026

The source files were fetched from the same `main` baseline as the active release manifest. The source-derived inventory is:

| Source file | Version | Lessons | Exercises | Skill associations |
|---|---:|---:|---:|---:|
| `year-1-lessons.json` | 1.0.5 | 52 | 208 | 101 |
| `year-2-lessons.json` | 1.0.4 | 52 | 208 | 120 |
| `year-3-specialisation-lessons.json` | 1.0.9 | 48 | 192 | 172 |
| **Total** | — | **152** | **608** | **393** |

Additional source facts: the current skill catalog has 35 stable skill IDs and references v1.0.19; the assessment profile file has 35 records, all `draft`; the practice taxonomy references v1.0.19. The 393 associations all resolve to the catalogue's 35 IDs. This establishes structural referential integrity only; no association has a qualified review disposition merely because it resolves.

**Mapping-register action:** `CURRICULUM_V1_0_16_LESSON_SKILL_MAPPING_REGISTER.md` is a dated v1.0.16 inventory and is not the current register. Preserve it as historical evidence. Generate a new `CURRICULUM_V1_0_19_LESSON_SKILL_MAPPING_REGISTER.md` from the active release sources, include the SHA/versions of all three lesson files and skill catalogue, and reset every association to `Pending evidence review` until a qualified reviewer records a disposition. Do not reuse old reviewer status or inferred approvals.

**Review priorities:** complete the 393 lesson-to-skill dispositions; finalize the 48 Year 3 prerequisite/refresher/no-dependency decisions; resolve the four assessment-profile `humanReviewRequired: false` governance questions while all 35 profiles remain draft; obtain qualified review of all routes; and hold Year 4 at proposal-only until the seven outcome and six taxonomy/portfolio decisions pass the stated gates.


## Issue and documentation reconciliation — 11 December 2026

- Current repository `main` is `9c4eee4666e5524bee6bb73e47fd22c801913d22` after PR #317; exact-main GuitarLab CI [#48734823272](https://github.com/leenusdarnal/guitarlab/actions/runs/48734823272) passed. The active curriculum content baseline remains PR #316 merge SHA `5305226d7f9c8d31f8c303238f628793788a277b`, release `curriculum-v1.0.19`; PR #317 was documentation-only.
- The v1.0.16 lesson-to-skill register is historical, not the current disposition register. Generate the v1.0.19 register from machine-readable active source as prescribed in Stage 2 of [Execution Order](EXECUTION_ORDER.md); keep all 393 associations pending until qualified review.
- Issue [#297](https://github.com/leenusdarnal/guitarlab/issues/297) is a cross-cutting CI record, not a curriculum remediation checklist. Its 9 December failure is historical; PRs #298–#300 and later exact-main CI are follow-up evidence. It remains open only for a focused targeted persisted-presentation reload confirmation. Current CI-12 status and evidence live in the Engineering Quality Tracker.
- This reconciliation does not close any qualified curriculum review, mapping, prerequisite, profile, taxonomy or Year 4 proposal gate. No learner-facing content, stable ID, mapping, prerequisite, profile, migration or release has been changed by this documentation-only pass.
