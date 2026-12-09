# GuitarLab Curriculum Audit & Remediation Tracker

**Status:** In progress — curriculum-v1.0.11 is the active merged release; remaining P0/P1/P2 audit work stays open  
**Audit date:** 2026-12-09  
**Baseline branch:** `main`  
**Audit baseline commit:** `89df652c85c43fecbb8e12ab6a98ed0f9d825957`  
**Active curriculum release:** `curriculum-v1.0.11`  
**Scope:** 152 authored lessons across Year 1, Year 2 and four optional Year 3 specialisations

> Working source of truth for closing the curriculum audit. Check tasks only when the change is merged and its acceptance evidence is recorded. A structurally valid lesson is not automatically a pedagogically complete lesson.

**Supplementary references:** [CURRICULUM_SUPPLEMENTARY_RESOURCE_REGISTER.md](CURRICULUM_SUPPLEMENTARY_RESOURCE_REGISTER.md) records the nine external resources, their access and reuse classifications, corrections to the supplied directory, and topic-level optional alignment. It does not replace this tracker or approve lesson/skill mappings.

---

## 1. Current executive status

**Overall assessment:** The curriculum architecture, authored content breadth and stable data model are established, but detailed lesson authoring, mapping decisions, progression review and human musical review remain incomplete. The figures below describe the active merged release `curriculum-v1.0.11` only.

| Measure | Current release |
|---|---:|
| Authored lessons | 152 (52 Year 1, 52 Year 2, 48 Year 3+) |
| Authored exercises | 608 |
| Task-specific lesson authoring | 67 / 152 (44.1%); 85 remain generic |
| Year 1 task-specific lessons | 13 / 52; 39 remain |
| Year 2 task-specific lessons | 6 / 52; 46 remain |
| Year 3+ task-specific lessons | 48 / 48; 0 remain |
| Skill catalogue | 35 stable identifiers |
| Lesson-to-skill associations | 390 |
| Draft assessment profiles | 35; none approved for automated grading |

### Year 3 specialist authoring

| Route | Task-specific lessons | Remaining |
|---|---:|---:|
| Rock & Blues | 12 / 12 | 0 |
| Fingerstyle & Acoustic | 12 / 12 | 0 |
| Jazz & Harmony | 12 / 12 | 0 |
| All-Round Musician | 12 / 12 | 0 |
| **Total** | **48 / 48** | **0** |

**Current blockers:** The `instrument.fretting` assessment profile remains draft and needs curriculum-owner / guitar-instructor review. All 390 lesson-to-skill associations still need a recorded evidence-based disposition. The prerequisite model, skill progression/retention audit and broader instructor review also remain open. A schema validator pass confirms structural integrity only; it does not prove musical accuracy or instructional quality.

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

- [ ] Define route-specific recommended entry skills for Rock & Blues, Fingerstyle & Acoustic, Jazz & Harmony and All-Round Musician.
- [ ] Distinguish essential foundations from optional enrichment.
- [ ] Add route readiness guidance to the route outline / route selection experience.
- [ ] Provide a fresh placement / diagnostic option without importing prior learner history.
- [ ] Allow a learner to attempt a route while making any missing prerequisites visible; do not introduce blanket calendar locks.

**Acceptance evidence:** A learner can understand what each route expects and why it is recommended, with no hidden progression assumptions.

**Status:** Not started

---

## 5. P1 — Complete Year 1 and Year 2 lesson authoring

### CURR-P1-04 — Year 1 task-specific authoring (39 remaining)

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

**Current candidate:** 13 of 52 are task-specific; 39 remain. Week 3 was corrected in PR #291 (merged into `main`, release v1.0.11); Week 45 was corrected in PR #289 (merged, release v1.0.10).

**Acceptance evidence:** Every remaining lesson meets the authoring standard in Section 9 and is checked against its weekly outline.

**Status:** In progress — Week 3 merged in PR #291; 39 lessons remain.

### CURR-P1-05 — Year 2 task-specific authoring (46 remaining)

- [ ] Process lessons in stable week order, in small reviewable batches.
- [ ] Replace generic objective 2 and objective 3 with specific performance, understanding and transfer outcomes.
- [ ] Make success criteria specific to the target skill and level.
- [ ] Add worked examples for fretboard, triads, chord voicings, rhythm, scales, blues, fingerstyle, ear training and jazz.
- [ ] Distinguish recognition, explanation, performance and transfer instead of treating them as interchangeable.
- [ ] Include review lessons that actually retest prior skills and identify evidence for the next learning target.
- [ ] Ensure Year 2 develops and revisits Year 1 foundations rather than only increasing topic difficulty.
- [ ] Complete a musical accuracy and accessibility review.

**Current candidate:** 6 of 52 are task-specific; 46 remain. Weeks 1, 2 and 35 have task-specific corrections.

**Acceptance evidence:** Every remaining lesson is self-contained, level-appropriate, task-specific and aligned to its outline checkpoint.

**Status:** Not started

---


### Lesson-level checkbox appendix

Use these stable IDs to track the 92 in-scope Year 1 / Year 2 lessons individually. Seven are already task-specific (four Year 1 and three Year 2); 85 remain in the generic-authoring pool. These records are included in the route-level totals above, not additional work. Check a row only after the lesson meets the authoring standard and its review evidence is recorded.

#### Year 1 — 43 in-scope lessons (4 task-specific; 39 remain)

Complete all remaining records below. CURR-001 and CURR-002 are priority corrections within this list.

| Done | Week | Lesson ID | Lesson |
|---|---:|---|---|
| [ ] | 1 | `y1-w01-lesson` | Meet your guitar |
| [x] | 2 | `y1-w02-lesson` | Clear single notes |
| [x] | 3 | `y1-w03-lesson` | Read guitar maps |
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
| [x] | 45 | `y1-w45-lesson` | Sight-read a melody in TAB |
| [ ] | 46 | `y1-w46-lesson` | Move between positions |
| [ ] | 47 | `y1-w47-lesson` | Chord melody basics |
| [ ] | 48 | `y1-w48-lesson` | Compose a complete study |
| [ ] | 49 | `y1-w49-lesson` | Dynamics and articulation |
| [ ] | 50 | `y1-w50-lesson` | Repertoire polishing |
| [ ] | 51 | `y1-w51-lesson` | Mock performance and transcription |
| [ ] | 52 | `y1-w52-lesson` | Year-end playing test |

#### Year 2 — 49 in-scope lessons (3 task-specific; 46 remain)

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
| [x] | 35 | `y2-w35-lesson` | Music theory: intervals |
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

### CURR-P1-06 — Rebaseline the mapping register to v1.0.11

**Original finding (resolved in v1.0.7):** `docs/M7_2_LESSON_SKILL_MAPPING_REGISTER.md` still identifies v1.0.2 as its source baseline, while the active curriculum release is v1.0.7. Its stated disposition summary does not amount to a complete review of all current lesson mappings.

- [ ] Regenerate the 152-row register from the current v1.0.11 lesson sources.
- [ ] Include every current skill association, with one review decision per association.
- [ ] Capture the evidence source: objective, teaching passage, exercise, worked example or checkpoint.
- [ ] Use explicit dispositions: keep, remove, clarify, or owner decision.
- [ ] Separate advisory lexical flags from evidence-backed mapping decisions.
- [ ] Record current totals and the active release ID at the top of the register.
- [ ] Update the curriculum audit documents that cite older mapping totals or release versions.

**Acceptance evidence:** The register matches all 152 current lessons and all 390 current associations; every association has an evidence-backed disposition or a clearly assigned owner decision.

**Status:** Not started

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

**Acceptance evidence:** All 390 associations have a disposition and rationale, unsupported mappings are removed only through approved changes, and missing capabilities are recorded without forced mappings.

**Status:** Not started

---

## 7. P1 — Define a real learning progression

### CURR-P1-08 — Build the prerequisite model

**Original finding (resolved in v1.0.7):** All 152 lessons currently have empty `prerequisites` arrays. Year 3 specialist lessons do populate `priorTopicsToRefresh`, but refresh topics are not a substitute for formal dependencies.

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

- [ ] Update the mapping register source baseline from v1.0.2 to the active reviewed release v1.0.10.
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
- [ ] All 390 current skill associations have an evidence-backed disposition.
- [ ] All 35 skills have a reviewed introduction → practice → independent performance → retention → transfer progression, or a documented reason why a stage is not applicable.
- [ ] Candidate taxonomy gaps have approved decisions.
- [ ] Assessment profiles have appropriate human review and remain non-automated until justified.
- [ ] Required curriculum validation, repository CI and human musical review pass.
- [ ] Documentation and release metadata reflect the same current curriculum baseline.
- [ ] Learner history, release compatibility and privacy guarantees are preserved.

**Closure rule:** Do not mark the curriculum “complete” solely because all JSON files validate, all lesson cards render, or every week has a title and checkpoint. Completion requires instructional specificity, musical accuracy, coherent progression and evidence that the learner can apply and retain the skills.


---

## 14. Fresh repository and evidence audit — 8 December 2026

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
**Authoring changes:** objectives, explanations, worked examples, demonstrations, all four exercise instructions and success criteria, musical applications, retrieval prompts, checkpoints, common mistakes and accessible alternatives are tied to each week's stated practice task.  
**Review boundary:** structural validation does not establish musical accuracy or instructor approval. Qualified guitar-instructor and curriculum-owner review remains required; no assessment profile is approved for automated mastery decisions.  
**Release integrity:** prior releases and learner evidence remain unchanged.
