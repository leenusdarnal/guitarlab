# GuitarLab Curriculum Audit — 3 December 2026

> **Historical snapshot — 3 December 2026.** This report records the source data, release ID, counts and findings available on its audit date. It is not the live status tracker. The active curriculum release and current remediation status are maintained in [the Curriculum Audit & Remediation Tracker](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md); see the [Curriculum Documentation Index](CURRICULUM_DOCUMENTATION_INDEX.md) for the current source-of-truth map.

**Status:** Read-only source and evidence audit; instructor validation remains outstanding  
**Repository:** `leenusdarnal/guitarlab`  
**Main baseline:** `43399c1d85f0fe351fab36692b6858ebb971c4d1`  
**Curriculum release:** `curriculum-v1.0.7` (published 18 November 2026)  
**Scope:** 152 authored lessons, 608 exercises, 35 skill IDs, 35 draft assessment profiles, Year 1/2 outlines and four Year 3+ specialist routes.

> This report describes source data and research evidence. It is not a pedagogical sign-off, a musical accuracy test, a physical-device test, or approval to rewrite curriculum content. No lesson data, application code, schemas, migrations or production settings were changed.

## 1. Executive finding

GuitarLab has a promising and structurally consistent curriculum framework: the 152 lesson records match their outline titles and checkpoints; exercise and lesson identifiers are unique; every skill link resolves; and the framework explicitly separates practice evidence from mastery. It contains useful, detailed authored material in a number of areas, notably the specialist Rock & Blues, Fingerstyle & Acoustic, and first eight Jazz & Harmony lessons.

The main weakness is **uneven authoring depth**. Across Year 1 and Year 2, 88 of 104 lessons still use the same three generic learning-objective sentences and a generic plain-language explanation. In Year 3+, four Jazz & Harmony lessons and all 12 All-Round Musician lessons use generic objective, explanation and checkpoint templates. The generic count is 104 of 152 for the objective/plain-language templates, plus 16 Year 3 generic checkpoints. Many of these lessons have topic-specific titles, focus statements, task checkpoints and exercise metadata; the problem is that their detailed teaching narrative has not consistently been authored to that same level.

The second issue is that the curriculum's stated spiral/retrieval design is only partly encoded. All 152 lessons have empty formal prerequisite arrays. Only 44 lessons identify prior topics to refresh; all 104 Year 1/2 lessons with generic objectives have empty prior-topic arrays. The 128 default review suggestions are described as configurable product heuristics, not scientifically optimal intervals. The curriculum should not turn sequence alone into prerequisite truth.

**Overall assessment:** the curriculum is a sound structured outline with several genuinely authored instructional clusters, but it is not yet uniformly a fully authored, instructor-reviewed learning programme. The most important next work is curriculum authoring and assessment calibration—not adding more lessons or rushing into implementation.

## 2. Current source audit

### 2.1 Counts and data integrity

| Measure | Current result | Interpretation |
|---|---:|---|
| Year 1 lessons | 52 | Matches outline |
| Year 2 lessons | 52 | Matches outline |
| Year 3+ specialist lessons | 48 | Four routes × 12 lessons |
| Total | 152 | All expected lesson records present |
| Exercises | 608 | Four task blocks per lesson in the authored record structure |
| Skill catalogue | 35 IDs | All 35 have a draft assessment profile |
| Lesson-skill associations | 390 unique links | No unknown skill references |
| Duplicate lesson IDs | 0 | None detected |
| Duplicate exercise IDs | 0 | None detected |
| Outline title/checkpoint mismatches | 0 | All Year 1, Year 2 and Year 3+ title mappings/checkpoints match the outline |
| Lessons with a formal prerequisite | 0 | No explicit prerequisite links in any lesson |
| Lessons with prior topics to refresh | 44 | Present in only part of the curriculum |
| Profiles approved for automated grading | 0 | All 35 profiles remain draft |

**Version alignment needs an explicit check.** The active release manifest is `curriculum-v1.0.7`. The authored Year 1 and Year 2 detail files each report version 1.0.2 / source curriculum 1.1.1; the Year 3 detail file reports version 1.0.6 / source 1.1.0; the skill catalogue is 1.0.1; assessment profiles are 0.2.0 and reference release v1.0.7. These may be intentional independent artifact versions, but the release bundle should have a clear compatibility matrix so maintainers can tell which versions are expected to be consumed together.

The 390 current associations reconcile with the skill link count in the tracker. An older progression snapshot records 391, because it predates subsequent v1.0.7 changes. Do not carry forward historical frequency tables without regenerating them from the current files.

### 2.2 Task-specific authoring scan

The source-level scan used exact repeated template text in learning objectives, plain-language explanation and checkpoint fields. This detects template reuse, not the quality of every other lesson field.

| Level/path | Generic lesson records | Notes |
|---|---:|---|
| Year 1 | 41 / 52 | 11 lessons have task-specific objective/explanation content |
| Year 2 | 47 / 52 | 5 lessons have task-specific objective/explanation content |
| Rock & Blues | 0 / 12 | Strongly task-specific across the fields scanned |
| Fingerstyle & Acoustic | 0 / 12 | Strongly task-specific across the fields scanned |
| Jazz & Harmony | 4 / 12 | Weeks 9–12 use generic objectives, explanation, checkpoint and reference suggestions |
| All-Round Musician | 12 / 12 | All 12 lessons use generic objectives, explanation and checkpoint templates |
| **Total** | **104 / 152** | Generic objective/plain-language template in 104 lessons |

The Year 1/2 lessons do not all have generic checkpoints: their outline and lesson checkpoints are topic-specific and match exactly. The primary gap is the detailed explanation and learning objectives, not an absence of a weekly task. Every lesson has five success-criteria entries, but 104 Year 1/2 lessons share three generic rubric statements (sound/time, comfort, and understanding/transfer) rather than tailoring these dimensions to the precise lesson skill. The task-specific first and checkpoint criteria still provide some differentiation.

### 2.3 Year 3+ detailed findings

**Strongly authored clusters**

- Rock & Blues contains explicit musical examples and outcomes: target-pitch bends, 12-bar blues, chord-tone targets over dominant chords, modal colour, call-and-response phrasing, and an integrated performance capstone.
- Fingerstyle & Acoustic contains concrete hand roles and musical tasks: thumb/finger assignments, alternating bass, chord melody, sus/add9 comparisons, arrangement, and dynamic shaping.
- Jazz & Harmony Weeks 1–8 cover compact seventh-chord grips, swing subdivision, guide tones, ii–V–I movement, chord extensions, bossa-inspired accompaniment, and jazz blues. Some lessons appropriately label simplified patterns as starting points rather than universal rules.

**Authoring gaps**

- Jazz & Harmony Weeks 9–12 (`y3-jazz-harmony-w09-lesson` to `w12`) are generic in objectives, plain-language explanation, checkpoint and reference suggestion. The lesson titles are meaningful (Chord-tone soloing, Tune learning workflow, Reharmonisation, Path capstone), but the actual teaching and assessment detail does not meet those titles.
- All-Round Musician Weeks 1–12 (`y3-all-round-musician-w01-lesson` to `w12`) use generic objective, plain-language, checkpoint and reference text. The topics include Listening journal, Ear intervals, Sight reading routine, Harmony analysis, Transposition, Arranging texture, Recording feedback, Songwriting form, Ensemble preparation, Teaching a skill and Path capstone. Several keyIdea fields are topic-relevant, but the instructional steps/checkpoints remain generic.
- All-Round W3 is titled Sight reading routine but currently maps only to `notation.tab`; the outline/content scope should decide whether staff reading, TAB, or both are intended.
- All-Round W11 is titled Teaching a skill but its current skill mapping points to harmony/triad outcomes. This is a candidate for mapping review after the lesson's actual teaching/assessment content is authored.
- Jazz W9 Chord-tone soloing and W11 Reharmonisation currently map to `harmony.open-chords`. These appear to be candidates for a skill mapping audit, but the association should not be changed based on titles alone.

## 3. Skill map and progression

### 3.1 Data integrity is good; semantic validity remains partly unverified

All 390 links resolve against the 35-ID catalogue. No duplicate link pairs or unrecognised IDs were found. That confirms referential integrity; it does not establish that each lesson actually teaches, practises or assesses the mapped skill.

The current frequency scan flags sparse or isolated mapping patterns:

| Skill ID | Link count | Audit note |
|---|---:|---|
| `instrument.fretting` | 1 | New narrow ID introduced in v1.0.7; only one mapped lesson |
| `harmony.power-chords` | 2 | May be correct for a narrower capability; review route coverage |
| `harmony.transitions` | 2 | Chord changing occurs elsewhere but may not be identified consistently as a standalone skill |
| `fretboard.octaves` | 2 | Strongly concentrated in Year 1/2; confirm later application |
| `instrument.tuning` | 2 | Reasonable for foundational skill, but later independent maintenance is not mapped |
| `technique.legato` | 4 | Revisit in intermediate and specialist work |
| `technique.alternate-picking` | 4 | Year 2 has no association, despite picking appearing in the teaching sequence |
| `technique.string-crossing` | 3 | Year 2 has no association |
| `technique.bends` | 5 | Route-specific concentration may be intentional |
| `notation.tab` | 6 | Staff notation is present in outlines, but not represented by a distinct current skill ID |

These counts are diagnostic prompts only. Low counts do not prove a missing skill, and high counts do not establish over-teaching. Year 3+ counts combine four different optional routes, so a skill in one specialist route is not necessarily available to all learners.

### 3.2 Mapping candidates for human disposition

The existing focused review establishes a useful evidence standard: a skill should be associated when the lesson actually teaches, practises or assesses it. The current release corrected earlier Year 1 Week 20 mismappings and added `instrument.fretting`. The next review candidates are:

- Year 1 Week 31, Hammer-ons and pull-offs: check whether its teaching blocks still intentionally assess alternate-picking and string-crossing as well as legato.
- Year 2 Week 3, CAGED and advanced fretboard map: verify that both fretboard IDs represent the actual note/shape tasks.
- Year 2 Week 7, Power-chord accuracy: `harmony.open-chords` plus `harmony.power-chords` warrants a semantic review.
- Year 2 Weeks 17–18, Blues shuffle 1/2: assess whether rhythmic subdivisions and strumming IDs match the lesson task or whether chord/rhythm skill links need refinement.
- Year 3 Jazz Weeks 9 and 11, and All-Round Weeks 3, 4, 5 and 11: recheck after task-specific authoring.

No mapping changes are recommended in this audit without a curriculum-owner decision.

### 3.3 Prerequisites and spiral links

All 152 lessons have an empty `prerequisites` array. Forty-four have one or more `priorTopicsToRefresh` entries, leaving 108 without an explicit refresh reference. All 104 Year 1/2 records using generic objectives have no prior-topic refresh entries.

This is not a reason to make the curriculum rigid. Recommended approach:

1. Define only genuine prerequisites where the later task cannot reasonably be undertaken without the earlier capability.
2. Use “recommended review” or “helpful prior knowledge” for material that supports a lesson but should not block it.
3. Make alternate entry/skip rules visible to returning and experienced players.
4. Connect skills across later contexts through explicit delayed retrieval and transfer prompts.
5. Preserve the existing stable lesson IDs and history compatibility.

## 4. Assessment quality and mastery safeguards

### 4.1 What is already good

- All 152 lessons have five success criteria.
- Lesson records distinguish evidence types such as observed/self-checked, self-reported and recording-reviewed.
- The assessment framework identifies dimensions such as accuracy, sound, time, comfort, application and understanding.
- Each of the 35 skill IDs has a draft profile with evidence types, a delayed retention probe, a transfer probe and cautions.
- Skill profiles are all `draft`; there is no approved automatic grading policy.
- The criteria correctly warn that only a validated tool can report a measured result, and that practice time, lesson completion and streaks are not mastery proof.
- The framework treats review intervals as configurable heuristics rather than science-backed optimal dates.

### 4.2 What needs work

- The generic criteria are repeated across 104 Year 1/2 lessons. They should be retained only where relevant and supplemented with skill-specific observable descriptors.
- The 16 generic Year 3+ lesson records also have generic checkpoints; these should be rewritten against the musical outcome, not copied from another path.
- The existing skill profiles need calibration by a qualified guitar educator. The criteria are well-structured drafts, not validated psychometric instruments.
- The system must distinguish pitch accuracy, rhythmic accuracy, sound/tone, coordination/smoothness, physical comfort, expressive interpretation, theoretical understanding and transfer. A single aggregate score could hide meaningful differences.
- Define evidence quality and the minimum number/context of demonstrations for each skill profile. A single successful clip does not prove durable mastery.
- For human-rated performance, add rubric descriptors and moderation guidance. Reliability needs to be checked before comparing assessors or learners.

Do not approve automated mastery decisions based on these draft profiles.

## 5. Pedagogical evidence review

The external review was conducted with Exa and Keenable; Firecrawl was used to search for research sources. TinyFish deep research could not run because the connected account reported insufficient credits. The OMGSkills catalogue was checked as a skill-discovery resource; it did not supply curriculum evidence. Evidence below is weighted by relevance: guitar-specific studies first, then broader instrumental/music education studies, then official course/exam syllabi as curriculum exemplars.

### 5.1 Guitar-specific research

- A comparative beginning-guitar study with 22 university students found higher final performance ratings in a hearing/modeling group than a notation-focused group, but it was small and instructional packages differed. This supports including listening/modeling, not removing notation. [Apro & Siebenaler (2016)](https://doi.org/10.5216/mh.v16i2.45342)
- A 2023 integrative review of three introductory guitar-teaching studies recommends ear-based learning, experienced audio-visual modeling, behavioural accuracy measures and experiential/social learning. It also acknowledges that the evidence pool is very small and heterogeneous. [Integrative Review of Introductory Guitar Teaching Research](https://doi.org/10.1093/mtp/miad006)
- A study of 115 music students (56 guitarists and 59 pianists) found audio-motor learning yielded fewer errors than first-sight reading; beginners were particularly harmed by lack of acoustic feedback. Repeated listening improved performance for beginner and advanced groups. This is unusually useful guitar-specific support for an integrated listen–play–listen cycle. It is not exclusively an adult beginner study. [The role of auditory feedback in the motor learning of music](https://pmc.ncbi.nlm.nih.gov/articles/PMC9671877/)
- A study of 26 advanced classical guitarists found a benefit for mental rehearsal combined with physical practice on memory outcomes; it does not establish that mental rehearsal alone is sufficient for beginners. [Mental practice and music memorization](https://journals.sagepub.com/doi/full/10.1177/0305735621995234)

### 5.2 Learning, practice and feedback research

- Platz et al.'s music-practice meta-analysis reported a corrected correlation of about .61 between accumulated task-relevant practice and musical achievement across 13 studies (N=788). This is a correlational association, not a guaranteed practice dose or causal result. [Platz et al. (2014)](https://doi.org/10.3389/fpsyg.2014.00646)
- A broader deliberate-practice meta-analysis estimated that deliberate practice explained about 21% of music-performance variance. This differs in definition and inclusion rules from other practice estimates; do not turn it into an “hours to mastery” formula. [Macnamara et al. (2014)](https://doi.org/10.1177/0956797614535810)
- A systematic review/meta-analysis of metacognition and self-regulated learning in music included 31 qualitative studies and 7 studies in its meta-analysis (N=2,593 overall), reporting a medium positive pooled effect for the analysed subset. Structured planning, strategy teaching, feedback and reflection were recurring mechanisms. Evidence is diverse by age and educational stage, not specifically an adult-guitar trial. [From Practice to Reflection (2025)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12734040/)
- A systematic review of feedback in music education examined 153 publications and identified weaknesses in definitions and methods. Feedback should be specific and linked to task goals, but the research does not establish one universal schedule. [PRISMA review of music feedback](https://doi.org/10.1177/03057356221109328)
- A 2026 systematic review of technology-mediated feedback retained 29 records across instruments and did not perform a pooled meta-analysis because the studies were too heterogeneous. Only a small subset explicitly tested later-session retention or transfer to different material. It warns against treating immediate technology-guided performance gains as durable learning. [Technology-mediated feedback review (2026)](https://pmc.ncbi.nlm.nih.gov/articles/PMC13710021/)

### 5.3 Spacing, interleaving and retrieval

Spacing and interleaving are different learning manipulations. A 2025 randomized sung-melody study found spaced schedules outperformed massed practice on delayed recall, but the sample/task is not guitar-specific. A small study of ten advanced clarinettists reported mixed results for interleaving, including null and rater-dependent comparisons. The broader systematic review emphasises task-dependent effects.

**Recommendation:** reintroduce important skills over time and in new repertoire, use retrieval before showing cues, and compare blocked practice with limited interleaving based on learner performance. Do not mandate randomisation everywhere or claim that interleaving always wins.

Sources: [Spaced learning and melodic memory](https://journals.sagepub.com/doi/10.1177/03057356251401906); [Carter & Grahn (2016)](https://doi.org/10.3389/fpsyg.2016.01251); [Spacing and interleaving systematic review](https://doi.org/10.1007/s10648-021-09613-w).

### 5.4 Curriculum exemplars and coverage

Official course and exam syllabi converge on a broad music-making approach: technique, listening/aural work, rhythm, notation/TAB, theory, repertoire, performance and reflection appear together rather than as entirely separate silos.

- Berklee's Guitar Fundamentals describes technique, fretboard knowledge, rhythmic control, reading, theory, improvisation and multiple contexts. It is a useful college-level content exemplar, not controlled evidence of adult learning outcomes. [Berklee Guitar Fundamentals](https://online.berklee.edu/courses/guitar-fundamentals)
- Berklee's Guitar for Beginners includes healthy playing habits, fretboard awareness, chords/strumming, improvisation, reading, basic ear training and practice routines. [Berklee Guitar for Beginners](https://online.berklee.edu/courses/guitar-for-beginners)
- A 2026–27 community-college Guitar I course specifies healthy technique, rhythmic accuracy, fingerpicking, notation/fretboard links, practice routine design, feedback and repertoire across styles. [MUS-125 Guitar I (2026–27)](https://msjc.edu/catalog/documents/cor/mus/MUS-125_eff2026-27.pdf)
- The RCM and ABRSM syllabi combine repertoire with technical and musicianship strands; they are examples of assessment architecture, not universal curriculum sequencing. [RCM Guitar syllabus](https://files.rcmusic.com/sites/default/files/S47_GuitarSyllabus_ONLINE_2018_F.pdf), [ABRSM Guitar Practical Grade Syllabus](https://www.abrsm.org/sites/default/files/2025-05/Guitar%20Practical%20Grade%20Syllabus_0.pdf). RCM lists later syllabus/errata resources, so the 2018 PDF should be checked against the current resource index. [RCM syllabus updates](https://www.rcmusic.com/learning/examinations/academic-resources-and-policies/syllabi-and-syllabi-errata)

### 5.5 Assessment and health

- A systematic review of solo performance assessment found assessment systems commonly evaluate technical, interpretive/expressive, pitch, rhythm and other musical features; detailed rubrics can make expectations and improvement paths clearer. Many studies focus on high school and university learners, and instruments are mixed. [Solo music performance assessment criteria (2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11496144/)
- A guitar-posture study of 25 experienced players found associations between comfort/posture and reported pain, but its small, male-dominant sample and observational design do not validate a single ideal posture. Keep guidance inclusive and adjustable, and treat persistent symptoms as outside the app's scope. [Correlations between body postures and musculoskeletal pain in guitar players (2022)](https://doi.org/10.1371/journal.pone.0262207)

## 6. Curriculum redesign recommendations

### P0 — Repair unfinished authoring and current-state documentation

1. Author the 16 incomplete Year 3+ lessons: Jazz & Harmony Weeks 9–12 and All-Round Musician Weeks 1–12. Each needs actual objectives, explanations, demonstrations/reference, focused exercise, musical application, task-specific criteria, common mistakes/corrections, accessible alternatives, retrieval prompts and delayed transfer.
2. Author the 88 generic Year 1/2 detailed lessons in controlled batches. Retain topic-specific week titles/checkpoints, but ensure detailed objectives and explanation demonstrate how to achieve them.
3. Reconcile stale curriculum documents. The current tracker, mapping register, progression report and authoring quality report contain different historical baselines (v1.0.2, v1.0.6, v1.0.7, 390 vs 391 links, etc.). Preserve historical reports, mark them as snapshots, and make one live tracker authoritative.
4. Complete an instructor review pass on the 152 lesson outcomes and the most questionable skill links. The code-level audit cannot certify musical correctness.

### P1 — Make pathways/prerequisites and progression evidence explicit

5. Define observable entry/exit criteria for new, returning, developing and experienced learners. Avoid equating Year labels with ability.
6. Add only defensible prerequisite edges; use review suggestions for helpful background material.
7. Build a per-skill progression matrix: introduction → guided practice → independent performance → delayed retrieval → transfer. Keep optional specialist routes distinct.
8. Confirm representation of staff reading, rhythm notation, chord charts, TAB and by-ear skills. Decide which are core versus pathway-specific rather than treating one notation system as universal.

### P1 — Validate assessment and teaching methods

9. Replace generic success-criteria wording where it is not task-specific; add human-readable performance rubric descriptors with examples at more than one level.
10. Pilot each assessment profile with real recordings/teacher observations, then test whether assessors agree and whether the delayed/transfer probes meaningfully distinguish a stable skill from a one-off success.
11. Keep technology/audio feedback supportive, with manual alternatives; assess whether learners can reproduce the task without the feedback display.
12. Use practical repertoire examples in each strand and ask learners to apply concepts to unfamiliar or self-chosen music.
13. Include healthy technique and physical comfort while avoiding medical claims, forced tempos or one-size-fits-all posture rules.

### P2 — Improve breadth and learner relevance

14. Verify sufficient exposure to ensemble/duet, sight-reading/notation, ear training, improvisation, composition, repertoire, rhythm and expressive performance across paths.
15. Include diverse musical traditions and repertoire, with contextual accuracy and respectful attribution.
16. Make song-based learning work through copyright-safe, learner-owned repertoire material.

## 7. Suggested completion gates

| Gate | Minimum acceptance evidence |
|---|---|
| Lesson fully authored | All 10 authoring-standard fields are task-specific and internally consistent |
| Skill mapping approved | Each link supported by an explicit taught/practised/assessed task and reviewed by a curriculum owner |
| Prerequisite approved | A documented pedagogical reason; tested skip/re-entry path; no history reset |
| Skill assessment approved | Defined evidence, retention, transfer, caveats, example rubric and instructor calibration |
| Musical review | Guitar educator verifies notation, fingering, harmony, rhythm, sound example and stylistic context |
| Curriculum release | Stable IDs and version compatibility verified; changelog and compatibility preserved |
| Learner validation | Representative learners complete tasks; evidence shows comprehension, transfer and perceived usefulness |

No percentage completion target should be set until the authoring/approval criteria are agreed and applied consistently.

## 8. What this audit did not verify

- It did not independently play or hear every lesson's musical example.
- It did not have a qualified guitar instructor sign off all technical, harmonic, stylistic and ergonomic details.
- It did not evaluate the rendered lesson UI or prove that exercises are usable on physical instruments/devices.
- It did not establish learner outcome effectiveness with GuitarLab users.
- It did not validate reliability or predictive validity of skill-assessment profiles.
- It did not verify licensing/copyright of each suggested reference or repertoire example.
- It did not perform usability/accessibility/device testing.

## 9. Research/tool coverage and limits

- **Exa:** completed a multi-source research run; reported 60 search operations and $0.50 cost. The run reached an iteration limit, so this is a substantial synthesis rather than an exhaustive literature review.
- **Keenable:** conducted five focused search angles and read selected sources; some publisher pages blocked extraction, so conclusions there rely on accessible abstracts/full text elsewhere.
- **Firecrawl:** searched for research-category sources; results were weaker than the direct paper/course sources, so not relied on for major conclusions.
- **TinyFish:** deep research could not run because the connected account reported insufficient credits.
- **OMGSkills:** used for agent-skill discovery; this catalogue does not substitute for music-education research.
- **GitHub:** read-only inspection of the current main curriculum sources and tracker documents.

## 10. Recommended next decision

Approve a **documentation-only reconciliation first**: refresh the canonical curriculum tracker with this baseline, add this report as the current audit record, and clearly mark older reports as historical snapshots. After that, the next separate approval should be a bounded lesson-authoring batch. The most valuable first batch is the 16 Year 3+ unfinished lessons, followed by Year 1/2 in manageable subject-area batches.

**Approval boundary:** this audit and documentation may proceed under the existing docs-only permission. No curriculum JSON, lesson text, code, schemas, learner data or deployment has been changed or is authorised by this report.
