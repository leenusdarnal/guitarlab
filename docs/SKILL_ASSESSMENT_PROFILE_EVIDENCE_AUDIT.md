# Skill assessment profile evidence audit

**Review date:** 10 December 2026  
**Audit source baseline:** `07421ce3dfe33c493ae6550298f9da9afa44089b` (PR #311 merge; historical structural audit)  
**Profile source:** `content/curriculum/skill-assessment-profiles.json` (blob `a7f6ab49e9908d0850de50b277689154ac053a10`)  
**Skill catalogue:** `content/curriculum/skill-catalog.json` (current release `curriculum-v1.0.19`, catalogue `1.0.1`)  
**Disposition:** Evidence audit only. No profile is approved or changed.

## Executive findings

The source contains 35 draft assessment profiles for 35 unique stable skill IDs, matching the 35-entry skill catalogue one-to-one. Every profile has an assessment mode, three criteria, two or three evidence types, a distinct delayed-retention probe, a distinct transfer probe, a human-review flag and a caution. All 35 declare `automatedDecisionStatus: "not_approved"`; no universal cut score, numeric mastery threshold or automated pass/fail decision is approved.

This is strong structural completeness, not proof that the tasks validly measure their named constructs, that evidence can be scored consistently, or that retention and transfer probes are calibrated. All profiles remain draft.

## Source-derived coverage

| Check | Result |
|---|---:|
| Profiles | 35 |
| Unique profile skill IDs | 35 |
| Catalogue skill IDs | 35 |
| Profiles with exactly three criteria | 35 |
| Profiles with two or three evidence types | 35 |
| Profiles with a retention probe | 35 |
| Profiles with a transfer probe | 35 |
| Profiles with a caution | 35 |
| `humanReviewRequired: true` | 31 |
| `humanReviewRequired: false` | 4 |
| `automatedDecisionStatus: not_approved` | 35 |

The four profiles with `humanReviewRequired: false` are `ear.intervals`, `fretboard.natural-notes`, `fretboard.octaves` and `fretboard.string-map`. Their automated decision status is nevertheless not approved. The flag difference is a governance clarification request, not evidence that these profiles are approved for unattended decisions.

## Focused construct-fit review candidates

These are questions for a qualified guitar instructor and curriculum owner. They are not findings that a profile is invalid, and no source change is proposed.

| Profile(s) | Evidence question for reviewer | Why it merits review |
|---|---|---|
| `ear.intervals`, `ear.pitch` | Does each prompt specify a reference pitch, interval set, direction and response mode clearly enough to distinguish relative hearing from absolute-pitch naming? | The catalogue constructs are adjacent; the profile cautions correctly prohibit inferring absolute pitch. Confirm task specifications preserve that boundary. |
| `ear.melody-transcription` | Should pitch sequence and rhythmic contour be scored as separate dimensions, or is rhythm explicitly in scope for this skill? | One criterion combines pitch capture with rhythmic contour, while the catalogue definition centres on working out melody notes. |
| `ear.rhythm`, `rhythm.subdivision`, `rhythm.pulse` | Are recognition/counting, reproduction, pulse stability and timing precision independently observable and reported? | The profiles span related but separable listening, rhythmic execution and timekeeping constructs. Their cautions already identify risks of treating one as proof of another. |
| `harmony.seventh-chords`, `harmony.triads`, `harmony.voice-leading` | Do the tasks sample the stated chord qualities, inversions, voicings and harmonic functions rather than one memorised grip or progression? | Each profile spans more than one operation (recognition, construction, performance or explanation); task sampling needs to match the intended breadth. |
| `instrument.posture`, `instrument.fretting` | Are comfort, mobility, instrument setup and hand anatomy accommodated without turning pain tolerance or a single video into a performance threshold? | These are embodied skills with explicit ergonomic cautions; reviewer guidance must support accessible alternatives and stop-on-discomfort practice. |
| `performance.recording` | Is the assessed construct recording-and-review practice rather than musical quality, recording-device ownership or production expertise? | The profile itself cautions against conflating tool operation with musical performance. |
| `rhythm.muting` | Are unwanted-noise control and intentional percussive muting scored separately when both occur in a task? | The profile cautions that these are related but distinct outcomes. |
| `technique.bends`, `rhythm.pulse`, `instrument.tuning` | What validation is required before pitch/timing measurements can be used, and what human evidence remains authoritative? | Measurement evidence is explicitly conditional (`*_if_validated`); no validated thresholds or automated decisions are specified. |
| `technique.string-crossing`, `technique.alternate-picking` | Does the evidence assess the named technique without inferring hand motion from audio alone or penalising a valid alternative when strict technique is not the task? | The cautions correctly limit inference from audio and distinguish task-specific technique from general musical quality. |

The review should also sample the remaining profiles for task difficulty, specified key/register/string range, tempo, permitted prompts, repertoire familiarity, scoring consistency and more than one acceptable musical solution where appropriate.

## Review protocol and required dispositions

For each of the 35 profiles, reviewers should record:

1. **Construct alignment:** which catalogue definition is measured, and which adjacent skills are explicitly out of scope.
2. **Criterion independence:** whether each criterion can be observed and discussed separately; avoid a single composite judgement hiding a failure in one dimension.
3. **Evidence sufficiency:** whether the listed evidence types can demonstrate each criterion, including an accessible non-video or non-recording route where appropriate.
4. **Retention:** what delay and prompt conditions are appropriate; a suggested interval is not a validated universal schedule.
5. **Transfer:** whether the changed key, register, string set, progression, context or task remains comparable in difficulty.
6. **Scoring and accessibility:** task-specific descriptors, acceptable variation, instrument/setup differences and any measurement validation required.
7. **Decision boundary:** confirm that human review and repeated evidence remain required; do not infer mastery from lesson completion, one recording or one attempt.

Required disposition fields: **Accept as draft**, **Revise task/criteria**, **Revise evidence**, **Revise retention/transfer probe**, or **Escalate catalogue definition**. Each disposition needs reviewer identity/role, date, source evidence and rationale. Curriculum-owner approval is required before any profile status or canonical skill definition changes.

## Guardrails

- All 35 profile statuses remain `draft`.
- All 35 automated decision statuses remain `not_approved`.
- Do not introduce numeric cut scores, automatic pass/fail, mastery thresholds or learner gates through this audit.
- Do not change skill IDs, lesson mappings, prerequisite arrays, route readiness, learner records or published release data.
- Any approved canonical profile change must be made in source JSON, validated against the catalogue and lesson contracts, and published through a new additive immutable curriculum release with generated migration/snapshot/journal and preservation tests.
- This audit does not replace the separate 172 Year 3 mapping dispositions or 48 prerequisite decisions; those remain pending instructor/curriculum-owner review.

## Completion boundary

The evidence inventory is complete as a source-derived structural audit. **The pedagogical review is not complete.** No profile is signed off by this document, and the 35 profiles must remain draft until qualified review and curriculum-owner approval are recorded.
