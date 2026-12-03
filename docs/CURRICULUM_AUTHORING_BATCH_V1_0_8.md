# Curriculum Authoring Batch — Release Candidate 1.0.8

**Status:** Content authored; automated validation and required CI pending; qualified guitar-instructor review outstanding  
**Branch:** `curriculum/complete-year3-authoring`  
**Parent release:** `curriculum-v1.0.7`  
**Candidate release:** `curriculum-v1.0.8`  
**Scope:** 16 previously generic Year 3+ lessons across Jazz & Harmony and All-Round Musician

## 1. Outcome

Completed task-specific authoring for the final 16 specialist lessons. The candidate now has all 48 Year 3+ lessons authored to the lesson-specific standard. Total task-specific lesson coverage rises from 48/152 to 64/152 (42.1%); 88 generic Year 1/2 lessons remain.

| Route | Candidate task-specific coverage | Result |
|---|---:|---|
| Rock & Blues | 12/12 | No change |
| Fingerstyle & Acoustic | 12/12 | No change |
| Jazz & Harmony | 12/12 | Weeks 9–12 completed |
| All-Round Musician | 12/12 | Weeks 1–12 completed |
| **Year 3+ total** | **48/48** | **All specialist lessons now task-specific** |

Year 1 remains 11/52 task-specific and Year 2 remains 5/52. This batch does not rewrite those 104 lesson records.

## 2. Lessons authored

### Jazz & Harmony

| Lesson ID | Topic-specific teaching and evidence |
|---|---|
| `y3-jazz-harmony-w09-lesson` | Chord-tone targets across Dm7–G7–Cmaj7 and Gm7–C7–Fmaj7; guide-tone connection, phrasing and transfer |
| `y3-jazz-harmony-w10-lesson` | Original eight-bar tune; form, bass roots, full melody, chord map, fragment learning and delayed recall |
| `y3-jazz-harmony-w11-lesson` | Original C-major progression; Am7→A7 secondary-dominant reharmonisation and C#→D / G→F voice leading |
| `y3-jazz-harmony-w12-lesson` | 16-bar performance capstone with comping, chord-aware soloing, count-in, recovery, ending and reflective review |

### All-Round Musician

| Lesson ID | Topic-specific teaching and evidence |
|---|---|
| `y3-all-round-musician-w01-lesson` | Listening journal with pulse, form, texture, register, timestamped observation and interpretation |
| `y3-all-round-musician-w02-lesson` | Major 2nd, major 3rd, perfect 4th, perfect 5th and octave; ascending/descending; C and G reference transfer |
| `y3-all-round-musician-w03-lesson` | Original TAB reading cells, string/fret orientation, quarter-note pulse, look-ahead and recovery |
| `y3-all-round-musician-w04-lesson` | C–Am–F–G triad spelling, I–vi–IV–V analysis and shared-tone/voice-leading work |
| `y3-all-round-musician-w05-lesson` | G–D–Em–C transposed to A–E–F#m–D; whole-tone root movement and quality preservation |
| `y3-all-round-musician-w06-lesson` | Four separate musicianship review stations: ear/rhythm, TAB, harmony and integrated performance |
| `y3-all-round-musician-w07-lesson` | Original C–Am–F–G seed arranged with contrasting strummed and broken-chord/fingerstyle textures |
| `y3-all-round-musician-w08-lesson` | Repeatable recording setup, focused listening, evidence-based feedback and controlled second-take comparison |
| `y3-all-round-musician-w09-lesson` | Original eight-bar A–A'–B–A' composition with motif, variation, contrast, return and ending |
| `y3-all-round-musician-w10-lesson` | Eight-bar ensemble preparation with role, count-in, external cue, recovery point and coordinated ending |
| `y3-all-round-musician-w11-lesson` | Teach C-major root-position and first-inversion triads using explain–demonstrate–check–correct |
| `y3-all-round-musician-w12-lesson` | Original/learner-owned 16-bar capstone with form, chord map, arrangement, performance and reflection |

Each updated lesson has three distinct objectives, a task-specific explanation and worked example, a lesson-specific reference suggestion, ordered demonstration, five lesson blocks, four exercises with task-specific reflection criteria, five task-specific lesson criteria, corrective feedback, an accessible alternative, retrieval prompts, review guidance and flexible practice options.

## 3. Skill mapping decisions

No new skill IDs were introduced. The 35-ID catalogue and all 35 draft assessment profiles remain the same in scope; catalogue and profile metadata now reference candidate release v1.0.8. Assessment profiles remain `draft` and automated grading remains unapproved.

| Lesson group | Candidate mapping rationale |
|---|---|
| Jazz W9 | `harmony.seventh-chords`, `harmony.voice-leading`, `lead.phrasing`: chord spelling, guide-tone connection and shaped melodic phrases are taught and assessed |
| Jazz W10 | `ear.melody-transcription`, `ear.rhythm`, `repertoire.song-learning`: melody, rhythm, form and delayed tune recall are explicit |
| Jazz W11 | `harmony.seventh-chords`, `harmony.voice-leading`: seventh-chord substitution and voice resolution are the central tasks |
| Jazz W12 | `repertoire.song-learning`, `performance.recording`, `performance.recovery`, `harmony.seventh-chords`, `lead.phrasing`: integrated performance, harmonic comping, phrasing and review |
| All-Round W1 | `ear.rhythm`, `arrangement.song-form`: pulse listening and phrase/form mapping |
| All-Round W2 | `ear.intervals`, `ear.pitch`: interval recognition from a stated reference, without an absolute-pitch claim |
| All-Round W3 | `notation.tab`, `rhythm.pulse`, `performance.recovery`: TAB reading, steady count and continuity after an error |
| All-Round W4 | `harmony.triads`, `harmony.voice-leading`: triad spelling, shared tones and note movement |
| All-Round W5 | `fretboard.string-map`, `harmony.triads`: note/root location and chord-quality preservation during transposition |
| All-Round W6 | `ear.rhythm`, `notation.tab`, `harmony.triads`: four review strands remain separately assessed |
| All-Round W7 | `arrangement.song-form`, `fingerstyle.patterns`, `rhythm.strumming`: section structure and the two taught accompaniment textures |
| All-Round W8 | `performance.recording`: repeatable recording and focused review |
| All-Round W9 | `arrangement.song-form`, `lead.phrasing`: motif, variation, contrast and return |
| All-Round W10 | `rhythm.pulse`, `performance.recovery`, `repertoire.song-learning`: ensemble pulse, re-entry and form |
| All-Round W11 | `harmony.triads`: C-major triad voicings, inversion and teaching demonstration |
| All-Round W12 | `arrangement.song-form`, `repertoire.song-learning`, `performance.recording`, `performance.recovery`: capstone form, performance, review and recovery |

The former generic `harmony.open-chords` mappings were removed from Jazz W9 and W11 because the new lessons teach seventh-chord harmony and voice leading, not open-chord formation. The mapping register now includes all 152 lessons and 393 unique links. Forty-one lesson-level mapping dispositions are documented; 111 lessons still require explicit mapping review. The new 16 dispositions are provisional until human review.

### Notation scope decision

All-Round Week 3 now teaches guitar TAB and rhythmic values explicitly. It does not claim to teach staff-notation sight reading because the active catalogue has no `notation.staff` skill. Staff notation remains a separate catalogue/content decision; no new skill ID was invented in this batch.

## 4. Progression and learner-data safeguards

- Stable lesson IDs, week IDs and existing skill IDs are preserved.
- All 152 lessons still have empty formal prerequisite arrays; this batch does not add hard gates.
- The v1.0.8 candidate retains 44 lessons with `priorTopicsToRefresh`; the entries in the 16 changed lessons were made task-specific.
- No learner progress, completion, practice evidence, recording, assessment attempt or mastery record is changed or carried forward.
- No assessment profile is promoted and no automatic grading or mastery rule is introduced.
- Original GuitarLab examples are used; protected tabs, scores, recordings and paid-course material are not reproduced.
- Recording is used for learner review, not automated quality judgement.

## 5. Release and migration

- Year 3 specialist lesson dataset version increments from 1.0.6 to 1.0.7; its source outline version remains 1.1.0.
- Release manifest advances from `curriculum-v1.0.7` to candidate `curriculum-v1.0.8`, parented to v1.0.7; its timestamp is set to the candidate publication time `2026-12-03T18:07:00.000Z`.
- Skill catalogue version remains 1.0.1; assessment profile version remains 0.2.0 and all profiles remain draft. Their release references now identify v1.0.8.
- Practice taxonomy scope version remains 0.4.0 because its 24 curated scope records did not change; its active release reference is aligned to v1.0.8. Release-version test assertions are updated accordingly.
- Immutable migration `0008_curriculum_release_1_0_8.sql`, snapshot and journal entry are added.
- The seed fingerprint is `3c470e00c32a166d60ef1ac7b2ac0502f278d0bc3e6dcd63a99873281ad09918`.
- Migration seeds lookup metadata for 152 lessons and 35 skills. It does not alter or migrate learner evidence.
- No remote D1 migration or production change was run.

## 6. Validation and review still required

Source-level checks on the candidate confirm:
- 152 lessons and 608 exercises remain.
- 393 lesson-to-skill links are unique and resolve against all 35 catalogue IDs.
- No duplicate lesson IDs, exercise IDs or unknown skill references.
- All 16 changed lessons have three objectives, five lesson blocks, four exercises and five success criteria.
- No generic objective, plain-language or checkpoint template remains in the 16 changed lessons.
- All stable lesson/week identifiers remain unchanged.

**Pending before merge:**
- Curriculum validator passed on the initial PR commit. The first Node.js 26 unit-test run exposed stale hard-coded release/version assertions in practice-taxonomy, skill-catalog and curriculum-catalog tests; the taxonomy release reference and assertions were updated. The rerun and full repository formatting, type, unit and CI checks remain pending.
- Verify the exact release fingerprint and Drizzle migration/snapshot/journal consistency in CI.
- Review all new chord spellings, fret locations, rhythm counts, interval examples, TAB and voice-leading with a qualified guitar instructor.
- Perform browser/learner acceptance for the updated specialist lesson content.
- Keep the PR open if any required check or musical review fails; do not mark the curriculum complete.

The candidate is ready for technical and instructor review, not yet a pedagogically signed-off curriculum release.
