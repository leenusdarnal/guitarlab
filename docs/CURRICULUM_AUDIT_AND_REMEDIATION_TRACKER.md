# GuitarLab Curriculum Audit & Remediation Tracker

**Status:** In progress — curriculum-v1.0.7 remains the latest merged release; curriculum-v1.0.8 candidate completes Year 3+ lesson authoring and awaits CI / human review  
**Audit date:** 2026-12-03  
**Baseline branch:** `main`  
**Audit baseline commit:** `43399c1d85f0fe351fab36692b6858ebb971c4d1`  
**Latest merged curriculum release:** `curriculum-v1.0.7`  
**Candidate curriculum release:** `curriculum-v1.0.8`  
**Scope:** 152 authored lessons across Year 1, Year 2 and four optional Year 3 specialisations

> Working source of truth for closing the curriculum audit. Check tasks only when the change is merged and its acceptance evidence is recorded. A structurally valid lesson is not automatically a pedagogically complete lesson.

---

## 1. Current executive status

**Overall assessment:** The curriculum architecture, stable data model and specialist route authoring are established. The v1.0.8 candidate completes task-specific authoring across all 48 Year 3+ lessons; Year 1/2 authoring, mapping dispositions, progression review and human musical review remain open. The candidate figures below are source-derived from this branch; v1.0.7 remains the latest merged release until this work is merged.

| Measure | v1.0.8 candidate |
|---|---:|
| Authored lessons | 152 (52 Year 1, 52 Year 2, 48 Year 3+) |
| Authored exercises | 608 |
| Task-specific lesson authoring | 64 / 152 (42.1%); 88 remain generic |
| Year 1 task-specific lessons | 11 / 52; 41 remain |
| Year 2 task-specific lessons | 5 / 52; 47 remain |
| Year 3+ task-specific lessons | 48 / 48; 0 remain |
| Skill catalogue | 35 stable identifiers |
| Lesson-to-skill associations | 393 unique links |
| Draft assessment profiles | 35; none approved for automated grading |

### Year 3 specialist authoring

| Route | Task-specific lessons | Remaining |
|---|---:|---:|
| Rock & Blues | 12 / 12 | 0 |
| Fingerstyle & Acoustic | 12 / 12 | 0 |
| Jazz & Harmony | 12 / 12 | 0 |
| All-Round Musician | 12 / 12 | 0 |
| **Total** | **48 / 48** | **0** |

**Current blockers:** The 35 skill assessment profiles remain draft and need curriculum-owner / guitar-instructor review. The v1.0.8 candidate has 393 unique lesson-to-skill links; 41 of 152 lesson rows have documented provisional or prior dispositions, while 111 still need explicit review. All 152 lessons still have empty formal prerequisite arrays; 44 identify prior topics to refresh. The broader skill progression/retention audit and human musical review remain open. Structural validation does not prove musical accuracy or instructional quality.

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

---

## 4. P1 — Finish Year 3 specialist authoring

All Year 3 lessons must meet the same instructional contract. Keep the four route goals and stable week IDs.

### CURR-P1-01 — Jazz & Harmony Weeks 9–12

**Candidate remaining lessons:** 0 of 4; all four have task-specific content in the v1.0.8 candidate

- [x] Week 9 — Chord-tone soloing: original Dm7–G7–Cmaj7 and Gm7–C7–Fmaj7 studies with guide-tone targets and phrase transfer.
- [x] Week 10 — Tune learning workflow: original eight-bar tune with form, bass roots, melody, chord map and delayed recall.
- [x] Week 11 — Reharmonisation: Cmaj7–Am7–Dm7–G7 compared with Cmaj7–A7–Dm7–G7, including C#–D resolution.
- [x] Week 12 — Path capstone: 16-bar performance brief with comping, chord-aware phrasing, recovery and reflective review.
- [x] Make objectives, explanations, demonstrations, four exercises, criteria, corrections, retrieval and accessible alternatives route-specific.
- [x] Reassess the mappings against the authored demonstrations; remove the unsupported generic `harmony.open-chords` tags.
- [ ] Check chord spelling, voicing feasibility, harmonic function and voice-leading with a qualified reviewer.

**Acceptance evidence:** Four self-contained lessons with original playable examples, task-specific criteria and provisional evidence-aligned mappings. Guitar-instructor sign-off remains outstanding.

**Status:** Ready for instructor review — v1.0.8 candidate; CI pending

### CURR-P1-02 — All-Round Musician Weeks 1–12

**Candidate remaining lessons:** 0 of 12; all twelve have task-specific content in the v1.0.8 candidate

- [x] Week 1 — Listening journal: structured listen / notice / describe / compare journal with evidence and interpretation separated.
- [x] Week 2 — Ear intervals: defined major 2nd, major 3rd, perfect 4th, perfect 5th and octave from C and G references.
- [x] Week 3 — Sight-reading routine: original TAB and quarter-note reading cells with pulse and recovery. Scope is explicitly TAB plus rhythmic values; staff notation remains a separate unresolved skill-catalogue decision.
- [x] Week 4 — Harmony analysis: original C–Am–F–G progression with triad spelling, I–vi–IV–V and voice-leading evidence.
- [x] Week 5 — Transposition: G–D–Em–C moved up a whole tone to A–E–F#m–D with root and quality checks.
- [x] Week 6 — Musicianship review: separate rhythm, TAB, triad analysis and integrated performance stations.
- [x] Week 7 — Arranging texture: original C–Am–F–G seed arranged with strummed and broken-chord/fingerstyle textures.
- [x] Week 8 — Recording feedback: consistent two-take setup, named review criterion and evidence-based comparison.
- [x] Week 9 — Songwriting form: original eight-bar A–A'–B–A' motif structure with variation, contrast and return.
- [x] Week 10 — Ensemble preparation: eight-bar role-based part with count-in, external cue, recovery point and coordinated ending.
- [x] Week 11 — Teaching a skill: teach C-major root-position and first-inversion triads using explain–demonstrate–check–correct.
- [x] Week 12 — Path capstone: original/learner-owned 16-bar project with form, harmony, arrangement, performance and reflection.
- [x] Replace generic objectives, plain-language explanations, demonstration steps, checkpoints and criteria in all twelve lessons.
- [x] Review the twelve mappings against the authored tasks; remove unsupported generic harmony tags and add only evidence-aligned existing skill IDs.
- [x] Review the source-level sequence from listening and ear skills through reading, harmony, transposition, arrangement, recording, songwriting, ensemble, teaching and capstone.

**Acceptance evidence:** Twelve complete lessons with distinct objectives, original examples, clear learner actions, specific evidence criteria and route-level capstone alignment. Staff notation is explicitly not claimed by the TAB lesson. Qualified musical review remains outstanding.

**Status:** Ready for instructor review — v1.0.8 candidate; CI pending

### CURR-P1-03 — Year 3 route entry requirements

- [ ] Define route-specific recommended entry skills for Rock & Blues, Fingerstyle & Acoustic, Jazz & Harmony and All-Round Musician.
- [ ] Distinguish essential foundations from optional enrichment.
- [ ] Add route readiness guidance to the route outline / route selection experience.
- [ ] Provide a fresh placement / diagnostic option without importing prior learner history.
- [ ] Allow a learner to attempt a route while making any missing prerequisites visible; do not introduce blanket calendar locks.

**Acceptance evidence:** A learner can understand what each route expects and why it is recommended, with no hidden progression assumptions.

**Status:** Not started

---

## 5. P1 — Complete Year 1 and Year 2 lesson authoring

### CURR-P1-04 — Year 1 task-specific authoring (41 remaining)

- [ ] Process lessons in stable week order, in small reviewable batches.
- [ ] Replace generic objective 2 and objective 3 with distinct, observable tasks and transfer outcomes.
- [ ] Replace boilerplate criteria with criteria that assess the actual lesson target.
- [ ] Add concrete worked examples, note/string/fret or rhythm details where relevant.
- [ ] Make demonstration steps executable by a learner without a paid external resource.
- [ ] Ensure focused practice, musical application and retrieval each target the lesson's actual skill.
- [ ] Add specific common mistakes with corrective actions.
- [ ] Ensure accessible alternatives reduce complexity without removing the learning goal.
- [ ] Keep optional staff notation genuinely optional where the route says it is optional.
- [ ] Complete a musical accuracy review of chord names, fingerings, TAB, rhythms and scale examples.

**Current candidate:** 11 of 52 are task-specific; 41 remain.

**Acceptance evidence:** Every remaining lesson meets the authoring standard in Section 9 and is checked against its weekly outline.

**Status:** Not started

### CURR-P1-05 — Year 2 task-specific authoring (47 remaining)

- [ ] Process lessons in stable week order, in small reviewable batches.
- [ ] Replace generic objective 2 and objective 3 with specific performance, understanding and transfer outcomes.
- [ ] Make success criteria specific to the target skill and level.
- [ ] Add worked examples for fretboard, triads, chord voicings, rhythm, scales, blues, fingerstyle, ear training and jazz.
- [ ] Distinguish recognition, explanation, performance and transfer instead of treating them as interchangeable.
- [ ] Include review lessons that actually retest prior skills and identify evidence for the next learning target.
- [ ] Ensure Year 2 develops and revisits Year 1 foundations rather than only increasing topic difficulty.
- [ ] Complete a musical accuracy and accessibility review.

**Current candidate:** 5 of 52 are task-specific; 47 remain.

**Acceptance evidence:** Every remaining lesson is self-contained, level-appropriate, task-specific and aligned to its outline checkpoint.

**Status:** Not started

---


### Lesson-level checkbox appendix

Use these stable IDs to track the 92 in-scope Year 1 / Year 2 lessons individually. Four are already task-specific (two priority corrections plus the two completed pilot lessons); 88 remain in the generic-authoring pool. These records are included in the route-level totals above, not additional work. Check a row only after the lesson meets the authoring standard and its review evidence is recorded.

#### Year 1 — 43 in-scope lessons (2 task-specific; 41 remain)

Complete all remaining records below. CURR-001 and CURR-002 are priority corrections within this list.

| Done | Week | Lesson ID | Lesson |
|---|---:|---|---|
| [ ] | 1 | `y1-w01-lesson` | Meet your guitar |
| [x] | 2 | `y1-w02-lesson` | Clear single notes |
| [ ] | 3 | `y1-w03-lesson` | Read guitar maps |
| [ ] | 5 | `y1-w05-lesson` | Open chords A, D and E |
| [ ] | 6 | `y1-w06-lesson` | First complete chord loop |
| [ ] | 8 | `y1-w08-lesson` | Optional notation: strings 1 and 2 |
| [ ] | 9 | `y1-w09-lesson` | Add C, Am and Dm |
| [ ] | 10 | `y1-w10-lesson` | Make rhythm musical |
| [ ] | 12 | `y1-w12-lesson` | Quarter 1 review and recording |
| [ ] | 13 | `y1-w13-lesson` | Optional notation: strings 3 and 4 |
| [ ] | 14 | `y1-w14-lesson` | Optional notation: low E and A landmarks |
| [ ] | 18 | `y1-w18-lesson` | Shell chords: roots and guide tones |
| [ ] | 19 | `y1-w19-lesson` | Your first 12-bar blues |
| [x] | 20 | `y1-w20-lesson` | Play with expression |
| [ ] | 21 | `y1-w21-lesson` | Movable power chords |
| [ ] | 22 | `y1-w22-lesson` | Approach barre chords safely |
| [ ] | 24 | `y1-w24-lesson` | Half-year playing test |
| [ ] | 25 | `y1-w25-lesson` | Find roots and octaves |
| [ ] | 27 | `y1-w27-lesson` | Chords in keys |
| [ ] | 28 | `y1-w28-lesson` | Capo and transposition |
| [ ] | 29 | `y1-w29-lesson` | Suspended and seventh chords |
| [ ] | 30 | `y1-w30-lesson` | Sixteenth-note rhythm |
| [ ] | 31 | `y1-w31-lesson` | Hammer-ons and pull-offs |
| [ ] | 32 | `y1-w32-lesson` | Quarter 2 review |
| [ ] | 33 | `y1-w33-lesson` | Major pentatonic and phrasing |
| [ ] | 34 | `y1-w34-lesson` | Improvise with motifs |
| [ ] | 35 | `y1-w35-lesson` | Arpeggios and chord tones |
| [ ] | 36 | `y1-w36-lesson` | Three notes per string |
| [ ] | 38 | `y1-w38-lesson` | Songwriting and arrangement |
| [ ] | 39 | `y1-w39-lesson` | Blues turnarounds |
| [ ] | 40 | `y1-w40-lesson` | Rock rhythm and muting |
| [ ] | 41 | `y1-w41-lesson` | Jazz chord grips |
| [ ] | 42 | `y1-w42-lesson` | The ii-V-I connection |
| [ ] | 43 | `y1-w43-lesson` | Comping styles |
| [ ] | 44 | `y1-w44-lesson` | Quarter 3 review |
| [ ] | 45 | `y1-w45-lesson` | Sight-read across strings |
| [ ] | 46 | `y1-w46-lesson` | Move between positions |
| [ ] | 47 | `y1-w47-lesson` | Chord melody basics |
| [ ] | 48 | `y1-w48-lesson` | Compose a complete study |
| [ ] | 49 | `y1-w49-lesson` | Dynamics and articulation |
| [ ] | 50 | `y1-w50-lesson` | Repertoire polishing |
| [ ] | 51 | `y1-w51-lesson` | Mock performance and transcription |
| [ ] | 52 | `y1-w52-lesson` | Year-end playing test |

#### Year 2 — 49 in-scope lessons (2 task-specific; 47 remain)

CURR-003 and CURR-004 are priority corrections within this list.

| Done | Week | Lesson ID | Lesson |
|---|---:|---|---|
| [x] | 1 | `y2-w01-lesson` | Fretboard map 1 |
| [x] | 2 | `y2-w02-lesson` | Fretboard map 2 |
| [ ] | 3 | `y2-w03-lesson` | CAGED and advanced fretboard map |
| [ ] | 5 | `y2-w05-lesson` | Minor triad inversions |
| [ ] | 6 | `y2-w06-lesson` | Quarter review: fretboard |
| [ ] | 7 | `y2-w07-lesson` | Power-chord accuracy |
| [ ] | 8 | `y2-w08-lesson` | Palm-muted groove |
| [ ] | 9 | `y2-w09-lesson` | Barre chord refresh |
| [ ] | 10 | `y2-w10-lesson` | A-shape barre chords |
| [ ] | 11 | `y2-w11-lesson` | Quarter review: rhythm guitar |
| [ ] | 12 | `y2-w12-lesson` | Major scale position 1 |
| [ ] | 13 | `y2-w13-lesson` | Scale sequences |
| [ ] | 14 | `y2-w14-lesson` | Position changes |
| [ ] | 15 | `y2-w15-lesson` | Major scale phrase-making |
| [ ] | 16 | `y2-w16-lesson` | Quarter review: melody |
| [ ] | 17 | `y2-w17-lesson` | Blues shuffle 1 |
| [ ] | 18 | `y2-w18-lesson` | Blues shuffle 2 |
| [ ] | 19 | `y2-w19-lesson` | Blues lead vocabulary |
| [ ] | 20 | `y2-w20-lesson` | Bends and vibrato |
| [ ] | 21 | `y2-w21-lesson` | Blues turnaround |
| [ ] | 22 | `y2-w22-lesson` | Quarter review: blues |
| [ ] | 23 | `y2-w23-lesson` | Fingerstyle bass independence |
| [ ] | 24 | `y2-w24-lesson` | Fingerstyle pattern changes |
| [ ] | 25 | `y2-w25-lesson` | Fingerstyle melody balance |
| [ ] | 26 | `y2-w26-lesson` | Percussive and muted accents |
| [ ] | 27 | `y2-w27-lesson` | Arrange a folk piece |
| [ ] | 28 | `y2-w28-lesson` | Quarter review: acoustic |
| [ ] | 29 | `y2-w29-lesson` | Song form and sections |
| [ ] | 31 | `y2-w31-lesson` | Learn by ear: bass |
| [ ] | 32 | `y2-w32-lesson` | Learn by ear: melody |
| [ ] | 33 | `y2-w33-lesson` | Chord melody II |
| [ ] | 34 | `y2-w34-lesson` | Quarter review: repertoire |
| [ ] | 35 | `y2-w35-lesson` | Music theory: intervals |
| [ ] | 36 | `y2-w36-lesson` | Build seventh chords |
| [ ] | 37 | `y2-w37-lesson` | Chord extensions |
| [ ] | 38 | `y2-w38-lesson` | Chord substitution |
| [ ] | 39 | `y2-w39-lesson` | Quarter review: harmony |
| [ ] | 40 | `y2-w40-lesson` | Jazz swing comping |
| [ ] | 41 | `y2-w41-lesson` | Jazz ii-V-I voice leading |
| [ ] | 42 | `y2-w42-lesson` | Bossa nova foundation |
| [ ] | 43 | `y2-w43-lesson` | Jazz melody phrasing |
| [ ] | 44 | `y2-w44-lesson` | Jazz blues |
| [ ] | 45 | `y2-w45-lesson` | Quarter review: jazz |
| [ ] | 46 | `y2-w46-lesson` | Practice architecture |
| [ ] | 47 | `y2-w47-lesson` | Transcribe a phrase |
| [ ] | 48 | `y2-w48-lesson` | Write a solo chorus |
| [ ] | 49 | `y2-w49-lesson` | Arrangement, dynamics and style comparison |
| [ ] | 51 | `y2-w51-lesson` | Rehearsal, stamina and a 3-piece set |
| [ ] | 52 | `y2-w52-lesson` | Year 2 mock exam and next-path plan |

## 6. P1 — Complete the lesson-to-skill mapping audit

### CURR-P1-06 — Rebaseline the mapping register to v1.0.8 candidate

**Current finding:** The prior register was a historical v1.0.2 snapshot. It has now been regenerated from the candidate lesson sources while preserving prior review statuses and adding the sixteen new provisional lesson-level dispositions.

- [x] Regenerate the 152-row register from the v1.0.8 candidate lesson sources.
- [ ] Include every current skill association with an explicit keep/remove/clarify/owner decision; 41 lesson rows have documented dispositions, 111 remain.
- [x] Capture the source evidence for the sixteen new lesson mappings: objectives, teaching passage, exercises, worked examples and checkpoint.
- [x] Use explicit disposition labels and keep human review pending where required.
- [x] Separate prior advisory lexical flags from the new evidence-based provisional reviews.
- [x] Record candidate totals: 152 lessons, 35 IDs and 393 unique associations.
- [x] Update the live tracker to distinguish v1.0.7 merged from v1.0.8 candidate.

**Acceptance evidence:** The register matches all 152 candidate lessons and 393 unique links. Full per-association disposition remains open.

**Status:** In progress — 41 / 152 lesson-level dispositions recorded; instructor review pending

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

**Acceptance evidence:** All 393 candidate associations have a disposition and rationale, unsupported mappings are removed only through approved changes, and missing capabilities are recorded without forced mappings.

**Status:** Not started

---

## 7. P1 — Define a real learning progression

### CURR-P1-08 — Build the prerequisite model

**Current finding:** All 152 lessons still have empty `prerequisites` arrays. The v1.0.8 candidate now has 44 lessons with `priorTopicsToRefresh`; refresh topics are not a substitute for formal dependencies.

- [ ] Define a documented prerequisite vocabulary and reference model using stable skill IDs.
- [ ] For each lesson, decide whether it has no prerequisite, a recommended prerequisite, or an essential mastery prerequisite.
- [ ] Add only dependencies that are instructionally necessary; do not convert chronological order into a hard gate.
- [ ] Validate that referenced lesson / skill IDs exist.
- [ ] Detect circular dependencies.
- [ ] Add explicit refresh prompts for skills that should be revisited but are not hard prerequisites.
- [ ] Review cross-stage dependencies from Year 1 to Year 2 and from Year 2 to each Year 3 route.
- [ ] Add route-level entry skills and readiness explanations.
- [ ] Ensure progression recommendations use fresh learner evidence, never inferred history.

**Acceptance evidence:** All relevant dependencies are explicit, valid, acyclic and understandable; every lesson with an empty prerequisite list has been deliberately reviewed, not left empty by default.

**Status:** Not started

### CURR-P1-09 — Audit skill introduction, practice, retention and transfer

- [ ] For each of the 35 skills, record where it is introduced.
- [ ] Identify guided practice and independent performance opportunities.
- [ ] Identify delayed retrieval / retention opportunities.
- [ ] Identify application in a changed key, register, rhythm, progression or musical context.
- [ ] Decide whether each sparse skill needs a revisit, clearer mapping, or an intentional route-specific explanation.
- [ ] Check that advanced lessons rely on skills learners have had a fair chance to learn.
- [ ] Preserve a distinction between exposure, practice, evidence and mastery.

**Acceptance evidence:** A complete skill progression matrix exists and every apparent gap has an explicit keep / reinforce / clarify / defer decision.

**Status:** Not started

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

### CURR-P2-05 — Bring audit documents up to date

- [x] Update the mapping register source baseline from the historical v1.0.2 snapshot to the v1.0.8 candidate.
- [ ] Reconcile the counts in the lesson-quality, coverage, mapping and authoring-pilot reports.
- [ ] Distinguish historical findings from current source facts.
- [ ] Link this tracker from the relevant curriculum documentation / implementation tracker.
- [ ] Update this tracker after each merged batch with PR number, changed lesson IDs, validation result and reviewer evidence.
- [ ] Close tasks only after their acceptance criteria are met.

**Acceptance evidence:** No active curriculum tracker presents stale release IDs or historical counts as current facts.

**Status:** Not started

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
| 2026-11-18 | Audit baseline | 152 lessons / 391 mappings | Source metrics inspected | Pending | Tracker created; no curriculum data changed by the audit |
| 2026-11-18 | PR #180 / merged release v1.0.7 | P0: y1-w02, y1-w20, y2-w01, y2-w02; add `instrument.fretting`; octave mapping correction | Curriculum validation [#44287911106](https://github.com/leenusdarnal/guitarlab/actions/runs/44287911106) and required PR CI [#44287911608](https://github.com/leenusdarnal/guitarlab/actions/runs/44287911608) passed | Curriculum-owner / guitar-instructor review pending | Four P0 corrections merged in v1.0.7; stable lesson/week IDs preserved; manual content review remains open |
| 2026-12-03 | Candidate v1.0.8 / branch `curriculum/complete-year3-authoring` | Author 16 lessons: Jazz & Harmony W9–12 and All-Round Musician W1–12; update mappings and immutable release seed | Curriculum validator, type checks, unit tests, migration finalizer, local D1, build, route transfer and general browser tests passed on latest run; curriculum browser test exposed a stale v1.0.7 assertion, now changed to read release.json; final rerun pending | Qualified guitar-instructor review pending | 64/152 task-specific; 48/48 Year 3+ complete; 393 unique associations; stable lesson/week/skill IDs preserved; learner history untouched |

### Decision log

| Date | Decision | Rationale / evidence | Approved by | Related task / PR |
|---|---|---|---|---|
| 2026-11-18 | Add `instrument.fretting` and correct P0 mappings | Week 2 clean-fretting outcome lacked a direct skill ID; content model already anticipated the instrument skill | Pending curriculum-owner review | PR #180 / curriculum-v1.0.7 |
|  |  |  |  |  |

### Blockers and deferred items

| Item | Blocker / reason | Owner | Next review date | Status |
|---|---|---|---|---|
| Review `instrument.fretting` definition and Year 1 Week 2 mapping in v1.0.7 | Confirm that the new skill boundary and evidence criteria match the intended curriculum standard | Curriculum owner / guitar instructor |  | Ready for review |

---

## 13. Overall completion criteria

The curriculum audit can be closed only when:

- [ ] Both P0 instructional errors and the identified Year 2 scope/mapping issues are resolved and reviewed.
- [ ] All 48 Year 3 lessons are fully task-specific and reviewed (task-specific authoring is complete in candidate v1.0.8; human review remains open).
- [ ] All 104 Year 1 / Year 2 lessons meet the authoring standard.
- [ ] All 152 lessons have an explicit prerequisite / no-prerequisite decision.
- [ ] All 393 candidate skill associations have an evidence-backed disposition.
- [ ] All 35 skills have a reviewed introduction → practice → independent performance → retention → transfer progression, or a documented reason why a stage is not applicable.
- [ ] Candidate taxonomy gaps have approved decisions.
- [ ] Assessment profiles have appropriate human review and remain non-automated until justified.
- [ ] Required curriculum validation, repository CI and human musical review pass.
- [ ] Documentation and release metadata reflect the same current curriculum baseline.
- [ ] Learner history, release compatibility and privacy guarantees are preserved.

**Closure rule:** Do not mark the curriculum “complete” solely because all JSON files validate, all lesson cards render, or every week has a title and checkpoint. Completion requires instructional specificity, musical accuracy, coherent progression and evidence that the learner can apply and retain the skills.
