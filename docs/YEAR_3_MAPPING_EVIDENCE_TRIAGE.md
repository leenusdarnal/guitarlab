# Year 3 lesson-to-skill mapping evidence triage

**Status:** Advisory evidence review; all three dispositions are pending qualified instructor / curriculum-owner review.  
**Source baseline:** active curriculum `curriculum-v1.0.18`; Year 3 specialist lesson source `content/curriculum/year-3-specialisation-lessons.json`; skill definitions from `content/curriculum/skill-catalog.json`.  
**Scope:** Three focused associations surfaced during the Year 3 content review. This is not a complete review of the 393 lesson-to-skill associations.

## Decision rules

- A mapping is supported only when the learner is asked to demonstrate or explain the skill described by the stable skill definition.
- Topic mention, shared vocabulary, worked-example presence or adjacent musical relevance alone is insufficient.
- A concern is a review candidate, not an automatic removal. Preserve stable IDs and source mappings until an authorised reviewer records a disposition.
- Do not infer learner mastery, prerequisites or route gates from these associations.

## Triage register

| Lesson / association | Current evidence in the lesson | Skill definition / fit question | Provisional assessment | Required review |
|---|---|---|---|---|
| `y3-all-round-musician-w01-lesson` → `arrangement.song-form` | “Listening journal” asks learners to listen to a passage, map repeated / contrasting phrases or sections, describe pulse and texture, cite an audible observation and distinguish observation from interpretation. The checkpoint is a listening journal; it does not ask the learner to arrange musical material. | Catalogue definition: “Organise musical ideas into sections and shape a coherent arrangement.” Does analysing another passage's form demonstrate the ability to organise the learner's own musical ideas into an arrangement? | **Potentially over-broad mapping.** Form recognition is relevant knowledge, but the observable task is analysis/listening rather than arranging. The adjacent `ear.rhythm` association is more directly evidenced by the pulse/rhythm observation task. | Instructor to decide whether the existing skill intentionally includes form analysis as an assessed subskill. If not, consider removing this association or authoring a separate explicit arrangement transfer task in a future lesson revision. |
| `y3-fingerstyle-acoustic-w10-lesson` → `ear.intervals` | “Open-string colour” asks learners to identify open D and explain it as the fifth of G, ninth of Cadd9 and root of Dsus4/D; they sustain the pedal and hear its changing harmonic role. The task keeps the pitch fixed while chords change. | Catalogue definition: “Hear, compare and identify the distance or relationship between pitches.” Does naming a pitch's chord-function / harmonic role demonstrate interval recognition, or should the task explicitly compare D with chord roots / other pitches and identify the resulting interval? | **Construct under-specified.** Harmonic relationships are discussed, but the task does not clearly require hearing or naming pitch distance between two pitches. | Instructor to decide whether chord-member function is within this skill's intended scope. If yes, clarify the assessed interval (for example, D against G or C) in learner instructions and criteria; otherwise consider a more suitable existing mapping or a separately approved skill concept. |
| `y3-fingerstyle-acoustic-w12-lesson` → `harmony.open-chords` | “Path capstone” requires an original 8–16 bar piece, independent bass, fingerstyle pattern, one chord-colour or open-string choice, a dynamic arc and a complete performance. Its objective does not explicitly require the learner to form and check an open-position chord shape. | Catalogue definition: “Form open-position chords and check their intended notes.” Does choosing a chord colour / open-string resonance necessarily evidence chord-shape formation and note checking? | **Evidence not explicit in the assessed requirement.** A worked example may use an open-position voicing, but the learner's success criterion should require the skill if this association is to be retained as assessed evidence. | Instructor to decide whether the capstone's actual required chord choice necessarily exercises open-chord formation. If retained, add an observable requirement to form and verify a named open-position voicing; otherwise revise the mapping in a future reviewed release. |

## Disposition template

For each row, an authorised reviewer should record:

1. **Decision:** Keep / Remove / Clarify lesson evidence / Escalate for skill-definition review.
2. **Evidence:** Exact objective, exercise, demonstration step and success criterion that demonstrates the skill.
3. **Rationale:** Why the evidence satisfies the full catalogue definition, not merely a related topic.
4. **Owner and date:** Qualified guitar instructor and curriculum owner, with any disagreement retained.
5. **Release action:** If a mapping or lesson changes, update the canonical source, generated mapping inventory, tests and additive immutable curriculum release together.

## Non-changes and limitations

- No lesson content, mapping, skill ID, assessment profile, prerequisite, migration or learner record was changed by this triage.
- These three cases do not establish that other mappings are correct or incorrect.
- Automated schema validation and inventory counts do not establish musical validity or instructor approval.
- The complete 393-association evidence review remains open; this document is a focused triage input only.
