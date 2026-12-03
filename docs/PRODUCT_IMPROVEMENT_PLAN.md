# GuitarLab Product Improvement Plan

**Status:** Proposed — awaiting product-owner approval before implementation  
**Prepared:** 3 December 2026  
**Repository baseline:** `main` at `43399c1d85f0fe351fab36692b6858ebb971c4d1`  
**Scope:** Product direction, experience architecture, prioritisation and acceptance criteria  
**Execution boundary:** Audit and planning only. No application code, curriculum content, schema, data migration, deployment or production setting may be changed under this approval.

---

## 1. Approved product brief

GuitarLab is an **all-in-one guitar-learning workspace for every skill level**. It brings structured learning, adaptive practice, musical tools, repertoire and skill development into one connected experience.

The product should feel **expressive, energetic and unmistakably musical**. It should help a learner understand what to do next, play something meaningful, and see credible evidence of progress without creating pressure or distracting from the instrument.

The learning model is a deliberate hybrid:

1. **Structured curriculum** provides a coherent progression, learning objectives and prerequisites.
2. **Adaptive practice** responds to available skill evidence, review needs, learner preferences and realistic practice time.
3. **Personal goals and repertoire** connect learning to the music the learner wants to play.

### 1.1 Owner decisions

| Decision | Approved direction |
|---|---|
| Product goal | All-in-one guitar workspace |
| Audience | All skill levels, with distinct learning paths |
| Visual character | Bold, expressive and energetic |
| Learning model | Hybrid: curriculum + adaptive practice + personal goals |
| Current authority | Audit and roadmap only; no code until separately approved |

### 1.2 Product promise

> Learn with direction. Practise with purpose. Play the music you care about.

This is a product promise, not a claim that every planned capability is already implemented.

## 2. Product principles

1. **The guitar stays central.** Instrument tasks, listening, playing and musical outcomes receive more attention than decorative interface elements.
2. **One connected workspace.** Learn, Practice, Tools, Repertoire and Skills share context and lead naturally into one another.
3. **Distinct paths, shared foundation.** Beginners should not face advanced complexity; experienced players should not be forced through material they can already demonstrate.
4. **Curriculum is the backbone, not a cage.** Learners can follow a structured sequence while also pursuing songs, styles and personal goals.
5. **Recommendations are explainable.** Show why an activity is suggested and which evidence or goal informed it.
6. **Progress is evidence-led.** Lesson completion, time spent and streaks are not proof of mastery.
7. **Encouragement without pressure.** No punitive streaks, manipulative urgency, shame-based messaging or engagement loops.
8. **Local-first trust.** Learning data remains on the device unless a separately approved, transparent sync design is introduced.
9. **Accessibility is product quality.** Keyboard, screen-reader, touch, contrast, reduced-motion and responsive requirements apply to every route.
10. **Preserve what works.** Evolve the existing SvelteKit, Svelte 5, Tailwind CSS 4 and design-token foundations; do not introduce a second styling system or rewrite specialist instrument interfaces without evidence.

## 3. Audience and learning paths

The application should support these learner modes. They are experience paths, not rigid identity labels; a learner can move between them.

| Path | Starting experience | Progression emphasis |
|---|---|---|
| New guitarist | Instrument setup, posture, tuning, first notes and simple rhythm | Confidence, clean fundamentals and short achievable tasks |
| Returning guitarist | A short self-assessment and a review of remembered skills | Rebuild consistency without restarting unnecessarily |
| Developing player | Chords, rhythm, transitions, repertoire and fretboard fluency | Reliable musical application and connected skills |
| Experienced player | Goal-led entry, diagnostic checkpoints and specialist pathways | Technique, style, theory, repertoire and targeted gaps |

**Placement rule:** Do not claim a learner has mastered a skill from self-report alone. A diagnostic may suggest a starting point, but evidence and learner confirmation must remain visible. Skipping content must preserve the ability to revisit it.

## 4. Target information architecture

The current major product areas are retained, but their relationships should become more explicit.

| Workspace | Primary job | Connects to |
|---|---|---|
| Today | Orient the learner and offer a useful next action | Every workspace |
| Learn | Follow curriculum, lessons and learning paths | Practice, Skills, Tools |
| Practice | Build, run and review focused sessions | Learn, Skills, Repertoire, Tools |
| Repertoire | Organise songs and meaningful sections | Practice, Learn, Skills |
| Tools | Tune, hear, understand and inspect musical material | Learn, Practice, Repertoire |
| Skills | Understand demonstrated abilities and next development areas | Learn, Practice, Tools |
| Settings | Control preferences, privacy, data and account options | All workspaces |

This is a target architecture, not a request to rename routes or ship a new navigation system immediately. The detailed route map and current navigation audit must precede implementation.

### 4.1 Core learner journeys

**Journey A — Start or resume learning**
1. Open Today.
2. See the current goal and one recommended next action.
3. Understand why it is recommended.
4. Start a lesson or a short practice task.
5. Save progress locally and see the next useful step.

**Journey B — Practise a skill**
1. Choose a skill, review item or goal.
2. Build or select a routine appropriate to available time.
3. Run focused exercises with reachable controls.
4. Record what happened without overstating accuracy.
5. Review evidence and choose whether to repeat, adapt or move on.

**Journey C — Learn a song**
1. Create or open a repertoire project.
2. Break the song into learner-defined sections.
3. Link sections to relevant skills and learning material.
4. Practise a section or transition.
5. Review progress without requiring copyrighted lyrics, tabs or recordings to be stored or distributed.

**Journey D — Experienced-player entry**
1. Choose a goal or complete an optional diagnostic.
2. Review suggested starting points and their rationale.
3. Enter an appropriate curriculum or specialist pathway.
4. Practise targeted gaps while preserving the option to explore freely.

## 5. Product workstreams and proposed priorities

Priorities below are product sequencing recommendations. Detailed engineering task status remains in the Engineering Quality & Release Tracker; curriculum task status remains in the Curriculum Audit & Remediation Tracker.

### P0 — Establish trustworthy product foundations

- Complete a route-by-route product and interaction audit, including dialogs, empty states, errors and first-visit states.
- Reconcile the product design authority with the newly approved expressive direction.
- Reconcile stale audit baselines and existing open PRs before using them as current evidence.
- Close learner-critical accessibility, privacy and offline reliability gaps before broad visual changes.
- Document a shared map of features, user journeys, route ownership and dependencies.

**Exit criteria**
- Every route and reachable state is inventoried.
- Findings cite source locations or measured browser evidence and distinguish observed, derived and inferred claims.
- No unverified accessibility, performance or production claim is labelled as passed.
- Existing engineering release gates remain authoritative.

### P1 — Make the workspace coherent

- Clarify the Today page's single primary next action and the supporting reason.
- Add contextual links between lessons, practice, skills, tools and repertoire.
- Reduce duplicated explanations and competing calls to action.
- Make local save, offline, permission and recovery states easy to understand.
- Define a consistent page and panel pattern without flattening specialist instrument UI.

**Exit criteria**
- Each core journey has a clear entry, next action, saved state and recovery route.
- Navigation and page hierarchy remain usable at phone, tablet and desktop widths.
- Existing learner history and stable identifiers remain compatible.

### P1 — Deliver distinct learning paths

- Define first-visit and returning-learner entry.
- Design optional placement and diagnostic checkpoints.
- Map beginner, developing and experienced-player journeys onto the existing curriculum and specialist routes.
- Explain prerequisites, skip decisions and review recommendations.
- Complete curriculum remediation in the curriculum tracker, including task-specific lesson authoring, skill mapping review and human musical review.

**Exit criteria**
- A new learner can start without an account or invented history.
- A returning learner can resume without being forced to repeat demonstrated work.
- Placement is advisory until evidence and validation justify stronger claims.
- Curriculum content and skill mappings pass their existing quality gates.

### P1 — Evolve Practice Studio

- Specify reusable routines composed from exercises, review tasks and repertoire sections.
- Support custom duration and learner-selected goals.
- Explain adaptive recommendations and allow learners to accept, dismiss or change them.
- Define observable practice outcomes separately from skill mastery.
- Improve session review and repeat/adapt decisions.

**Exit criteria**
- A learner can create, save, run, resume and edit a routine.
- Recommendations identify their reason and source evidence.
- No routine or recommendation silently changes mastery state.
- Practice remains usable offline where the underlying feature supports it.

### P2 — Connect tools to musicianship

- Link tuner, metronome, fretboard, chord, ear-training and theory activities to relevant lessons and skills.
- Expand interval, rhythm, chord and fretboard learning through practical musical tasks.
- Preserve accessible text alternatives and manual operation where microphone or audio input is unavailable.
- Validate instrument-specific behaviour on real devices and supported browsers.

**Exit criteria**
- Tool activities have clear learning intent and useful next steps.
- Audio permission is requested at the point of use, with a manual fallback.
- Accuracy claims are supported by device/browser testing.

### P2 — Deepen Repertoire

- Specify song projects, learner-defined sections, transitions, notes and practice targets.
- Connect sections to relevant skills and lessons.
- Keep song metadata and user-created notes local by default.
- Establish copyright-safe boundaries for imported or shared material.

**Exit criteria**
- Learners can organise and practise their own repertoire without GuitarLab distributing unlicensed lyrics, tabs, recordings or arrangements.
- Song work can generate useful practice actions without asserting mastery.

### P2 — Apply the expressive visual system

- Reconcile the existing design direction and implementation guidelines with this product brief.
- Establish an expressive visual language using the existing semantic token system.
- Improve hierarchy, typography, instrument-focused visualisations, active states and purposeful motion.
- Keep dark and light themes coherent.
- Use bold accents selectively so lesson instructions and practice controls remain calm and readable.

**Exit criteria**
- Design tokens remain the source of truth; no parallel styling framework is introduced.
- Contrast, focus, reduced motion and touch-target requirements are verified.
- Visual changes are reviewed at 390px, 1440px and 1728px, including representative interaction states.
- Instrument diagrams remain more informative than decorative imagery.

### P3 — Mature and extend

- Consider optional cloud sync only as a separately approved product and security decision.
- Consider community, sharing or social features only after privacy, moderation, copyright and account requirements are specified.
- Avoid adding AI-dependent learning paths until consent, provenance, manual alternatives and failure recovery are designed.

**Exit criteria**
- A separate brief and threat/privacy review is approved before any new data flow or external service is implemented.

## 6. Visual direction

The previous design authority favoured a restrained Modern Music Studio and explicitly rejected a bold creator-platform direction. The product owner has now selected **bold, expressive and energetic**. This plan records the new decision; it does not silently rewrite the existing design authority or claim that the new system is implemented.

Recommended design characteristics:

- Strong editorial typography and clear page-level hierarchy.
- Confident, vivid accent colours anchored by accessible semantic tokens.
- Musical visualisations such as fretboard positions, rhythm, chord shapes and section progress.
- Distinctive but restrained illustration and motion.
- Neutral, readable content surfaces for long lessons and concentrated practice.
- A coherent dark and light experience.
- No decorative gradients, animation or colour that competes with the musical task.

Do not copy the identity of Spotify, YouTube Music or another music product. GuitarLab should own its visual language.

## 7. Data, architecture and trust constraints

- Keep SvelteKit, Svelte 5, TypeScript, Tailwind CSS 4 and the current Cloudflare deployment architecture unless an evidence-backed technical decision says otherwise.
- Preserve local IndexedDB learner state and export/restore behaviour.
- Do not introduce cloud learner-data routes, sync or third-party analytics as part of a visual/product refresh.
- Keep authentication optional for learning.
- Preserve stable lesson IDs, week IDs, skill IDs and learner-history compatibility.
- Do not migrate, reset, infer or fabricate learner progress.
- Keep practice observations, diagnostic suggestions and demonstrated skill evidence distinct.
- Do not use elapsed practice time, lesson completion or streaks as mastery evidence.
- Request microphone permissions only when needed; keep non-audio alternatives available.
- Treat imported and shared musical content as a copyright and privacy boundary.

## 8. Measurement framework

Use task outcomes and quality evidence rather than engagement pressure.

| Outcome | How to evaluate |
|---|---|
| Find an appropriate starting point | First-visit task completion and observed confusion points |
| Understand the next action | Learner can explain what to do and why it was suggested |
| Complete a practice session | Routine creation, start, pause, resume and review acceptance |
| Apply learning musically | Lesson-to-exercise or lesson-to-repertoire journey completion |
| Understand progress | Learner distinguishes completed activities from demonstrated skills |
| Use the product on mobile | Touch, keyboard, layout and task completion at supported widths |
| Trust local-first behaviour | Offline/reload/export/restore acceptance and clear data-state copy |
| Maintain accessibility | Automated checks plus manual keyboard, screen-reader, zoom and reduced-motion review |

Do not introduce numerical targets until a baseline is measured. Record sample size, environment, task and method alongside any future metric.

## 9. Delivery and governance

1. **Planning approval:** approve this brief and its priority order.
2. **Audit completion:** publish a measured route/state review and reconcile open engineering work.
3. **Design specification:** prepare the new visual system and representative page prototypes; review before implementation.
4. **Journey specification:** define acceptance flows for Today, Learn, Practice and Repertoire.
5. **Implementation approval:** authorise one bounded workstream at a time.
6. **Delivery:** use small PRs with automated checks and explicit manual acceptance.
7. **Release:** do not claim production completion until the exact deployed SHA and required release evidence are recorded.

No implementation is authorised by this document alone. The current user approval is limited to audit and roadmap preparation.

## 10. Existing sources of truth and reconciliation

| Concern | Canonical source |
|---|---|
| Product direction and workstream sequence | This document, once approved |
| Product milestones | [ROADMAP.md](ROADMAP.md) |
| Engineering, accessibility, privacy, performance and release status | [ENGINEERING_QUALITY_TRACKER.md](ENGINEERING_QUALITY_TRACKER.md) |
| Curriculum authoring, mappings, assessment and musical review | [CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md) |
| Architecture and data boundaries | [ARCHITECTURE.md](ARCHITECTURE.md) and related accepted decisions |
| Existing visual specification pending reconciliation | [DESIGN_DIRECTION.md](DESIGN_DIRECTION.md) and [IMPLEMENTATION_GUIDELINES.md](IMPLEMENTATION_GUIDELINES.md) |
| Manual acceptance procedures | [MANUAL_ACCEPTANCE.md](MANUAL_ACCEPTANCE.md) |

Do not copy task-level engineering or curriculum checklists into this plan. Update their canonical trackers when implementation is later authorised.

### 10.1 Baseline freshness warning

The 3 December 2026 read-only refresh confirms `main` at `43399c1d85f0fe351fab36692b6858ebb971c4d1`. The Engineering Quality & Release Tracker has now been updated on this documentation branch to use that audit baseline and to distinguish current `main` from the latest confirmed production deployment SHA. Historical CI/deployment evidence remains historical; it is not treated as validation or deployment of current `main`.

### 10.2 Existing open pull requests checked

Open-PR snapshot refreshed on 3 December 2026. Eight PRs were open: three named product/accessibility/documentation PRs and five dependency-update PRs. This is a point-in-time snapshot; recheck state, branch head and checks before taking action.

| PR | Scope | Observed state on 3 December 2026 |
|---|---|---|
| [#242](https://github.com/leenusdarnal/guitarlab/pull/242) | This product improvement plan | Draft and open; Node 26 compatibility passed; application/curriculum validation was still running at inspection |
| [#241](https://github.com/leenusdarnal/guitarlab/pull/241) | Skip-link focus visibility fix | Open; all three required checks passed on inspected head |
| [#240](https://github.com/leenusdarnal/guitarlab/pull/240) | Tailwind completion evidence reconciliation | Open; application/curriculum and Node 26 jobs were cancelled on inspected run |
| [#235](https://github.com/leenusdarnal/guitarlab/pull/235) | Cloudflare adapter dependency update | Open; application/curriculum validation and Node 26 compatibility checks failed on inspected run |
| Five other dependency-update PRs | Dependency maintenance | Open in the snapshot; individual status/checks must be rechecked before action |

The failed PR #235 checks are recorded as failures, not as a diagnosed root cause; log/annotation review is still needed before proposing a fix. No PR is approved for merge by this plan.
## 11. Audit work still required before implementation approval

The following checks have not been represented as completed in this plan:

- Full route-by-route rendered inspection, including every reachable dialog, empty state and error state.
- Captured spacing/layout measurements at 390px, 1440px and 1728px for all routes and representative states.
- Manual keyboard-only and screen-reader checks across core journeys.
- 200% zoom and reduced-motion checks.
- Physical-device audio-tool acceptance.
- Current performance baseline with reproducible device, browser, build and network conditions.
- Current offline, reload, export/restore and recovery acceptance on physical devices.
- Instructor review and remaining curriculum mapping/progression decisions.

A source-code inspection or automated CI result does not substitute for these checks.

## 12. Approval record

**Proposed product direction:** approved by the user in conversation on 3 December 2026.  
**Implementation authorisation:** not granted.  
**Next approval required:** approve or amend this plan and explicitly authorise a named implementation workstream.  
**No code or production changes are authorised before that approval.**
