# Instructor Curriculum Review Program

## Purpose

GuitarLab requires qualified human review of the complete authored curriculum before the curriculum is represented as instructor-verified. Automated validation and instructor approval are separate evidence and must never be conflated.

The instructor dashboard is the operational workspace for this programme. It must cover every lesson in the canonical curriculum catalogue, not only the newest pull request.

## Scope

The current canonical catalogue contains six routes and 152 lessons:

| Route | Lessons |
| --- | ---: |
| Year 1 | 52 |
| Year 2 | 52 |
| Rock & Blues | 12 |
| Fingerstyle Acoustic | 12 |
| Jazz & Harmony | 12 |
| All-Round Musician | 12 |
| **Total** | **152** |

The dashboard must derive route and lesson inventory from `src/lib/server/curriculum/catalog.ts`; it must not maintain a second hard-coded catalogue.

## Review dimensions

Every lesson receives an individual review against the following dimensions:

1. **Musical accuracy** — notes, intervals, chord spelling, chord quality, voicings, fretboard positions, tuning assumptions, rhythm, notation, TAB, voice leading and terminology.
2. **Pedagogical quality** — clear objectives, accurate explanations, appropriate sequencing, scaffolding, practice guidance and progression from prior knowledge.
3. **Exercise quality** — exercises match the lesson objective, are feasible on the stated instrument/setup, include useful feedback/corrections and progress appropriately.
4. **Skill alignment** — lesson-to-skill mappings are supported by the actual teaching and assessment evidence; no unsupported tags.
5. **Assessment validity** — success criteria are observable and fair. Draft assessment profiles and unapproved automated grading must remain explicitly draft/unapproved.
6. **Accessibility and inclusion** — readable instructions, accessible alternatives, inclusive language, reasonable physical adaptations and no reliance on colour or audio alone where avoidable.
7. **References and rights** — cited resources are relevant, available, accurately described and appropriately licensed; original examples are distinguished from quoted material.
8. **Cross-curriculum coherence** — terminology, tuning, notation conventions, prerequisite references, review topics and difficulty progression remain consistent across routes.

A review record must support an overall decision plus dimension-level findings and actionable comments. A dimension may be marked pass, needs changes, or not applicable, with a rationale where required.

## Review states

Use explicit states and never infer approval from the absence of findings:

- **Not reviewed** — no qualified instructor has submitted a review for this lesson revision.
- **In review** — a qualified instructor has started but not completed the review.
- **Changes requested** — one or more findings require author action.
- **Approved** — a qualified instructor explicitly approved the exact lesson revision.
- **Rejected** — a qualified instructor explicitly rejected the exact lesson revision.
- **Stale** — the reviewed lesson revision changed after the decision; a new review is required.

Automated checks are displayed independently as pass, fail, or not run. A passing CI run is not an instructor approval.

## Revision and audit requirements

- Every review is bound to the exact curriculum release and a stable lesson content fingerprint (or equivalent immutable revision identifier).
- A content change invalidates the approval for the changed lesson. Unchanged lessons may retain their approval only when their content fingerprints remain identical.
- Record reviewer identity, verified instructor authorization, timestamp, decision, rubric version, reviewed revision, comments and change requests.
- Preserve review history; do not overwrite prior decisions.
- Only authorized instructors may create or change review records.
- Authorization is denied by default. A normal authenticated learner must never gain instructor access merely by signing in.
- Review APIs and pages must be private, non-cacheable and protected on the server.
- Do not expose instructor allowlists, secrets or private review records to client bundles or unauthorised users.

## Dashboard requirements

The dashboard must provide:

- Curriculum-wide coverage summary across all six routes and 152 lessons.
- Filters by year/route, review state, reviewer, and outstanding findings.
- A queue showing every lesson, its current revision, automated-check state and instructor-review state.
- A lesson detail view with the authored content, exercises, references, skill mappings and structured rubric.
- Clear distinction between content review, automated validation and learner acceptance.
- Review history and stale-approval indicators.
- Keyboard-accessible controls, semantic headings, visible focus, responsive layout and accessible status text.
- The existing GuitarLab Modern Music Studio design direction; no new visual framework or competing theme.

## PR #244 treatment

PR #244 (`curriculum: complete Year 3 specialist lesson authoring`) is the first candidate batch, not the entire review scope. Its 16 new/updated specialist lessons should enter the queue alongside the other 136 lessons. Its curriculum changes remain unmerged until:

1. Required CI and migration-fingerprint checks pass.
2. Browser/learner acceptance is complete.
3. A qualified guitar instructor reviews the affected lessons and records approval against the exact revision.

The dashboard must not auto-approve PR #244 or treat the PR's technical checks as musical sign-off.

## Delivery sequence

1. **Inventory and secure entry point:** derive all 152 lessons from the canonical catalogue; add a server-enforced instructor authorization gate that denies access by default.
2. **Read-only review workspace:** curriculum-wide queue, filters, lesson detail and rubric, with automated validation shown separately from human review.
3. **Persistent review records:** design and test storage, reviewer identity, immutable revision binding, history and stale-review invalidation before enabling decisions.
4. **Review actions:** allow authorized instructors to submit dimension findings, comments, change requests and explicit decisions.
5. **Release gate:** report curriculum review coverage and block claims of instructor verification until the required review scope is complete.

No production configuration, secrets, remote database, production deployment or remote migration may be changed as part of the initial read-only dashboard stage.

## Acceptance criteria

- [ ] The queue includes exactly the lessons returned by the canonical catalogue (currently 152 across six routes).
- [ ] No second hard-coded route or lesson inventory is introduced.
- [ ] Unreviewed lessons are shown as **Not reviewed**, never implicitly approved.
- [ ] Access is denied when no instructor authorization is configured.
- [ ] Unauthenticated, unverified, and non-allowlisted users cannot access instructor pages or data.
- [ ] Private responses use a no-store cache policy.
- [ ] Automated validation and human review are displayed as independent statuses.
- [ ] Review decisions are bound to exact lesson revisions and become stale after relevant content changes.
- [ ] Review history is append-only and includes reviewer identity and timestamps.
- [ ] PR #244 is represented as a 16-lesson candidate within the full 152-lesson review scope.
- [ ] Keyboard, screen-reader, responsive and browser acceptance tests cover the dashboard.
- [ ] No production deployment or remote migration is performed without separate authorization.
