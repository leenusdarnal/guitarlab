# GuitarLab whole-site UI/UX audit

**Audit date:** 2 January 2027  
**Repository:** `leenusdarnal/guitarlab`  
**Code baseline reviewed:** `84c8cd95b70946c219aee82956d66f8a28c3cd97`  
**Working branch:** `redesign/full-site-ui-ux`  
**Scope:** 28 Svelte screens across learner, curriculum, tools, account, instructor and Control; shared navigation/brand/icon components; canonical design and engineering quality authorities.

## Status summary

This is a source-and-design audit plus an initial high-fidelity direction canvas. It is **not yet a complete rendered UI/UX acceptance audit**. The connected browser has no running session, so screenshot comparison, DOM spacing capture, 200% browser zoom, end-to-end task walks and live screen review could not be performed. Physical-device and assistive-technology checks also remain outstanding.

## Authorities and constraints

- `docs/BRAND_IDENTITY.md` and `docs/DESIGN_DIRECTION.md` own the brand and Modern Music Studio visual/interaction direction.
- `docs/IMPLEMENTATION_GUIDELINES.md` owns product behaviour for lessons, practice and mastery.
- `docs/ENGINEERING_QUALITY_TRACKER.md` Section 3 owns UX/accessibility status; the legacy `docs/UI_UX_IMPLEMENTATION_TRACKER.md` is superseded.
- Published curriculum and stable lesson/skill IDs must remain unchanged by a visual redesign.
- Local IndexedDB remains the learner data authority. Optional authentication is account identity only, not cloud learner-data sync.
- Microphone access must be explicit and local-first; instructor/control surfaces remain role-gated.
- Practice completion, lesson completion and skill mastery are distinct.

## Screen inventory

28 Svelte screen/layout files inventoried:
- Learner: Today, Learn, lesson reader, Practice Studio, Progress/Skills, Songs/Repertoire, onboarding, account, sign in and Data & backups.
- Instrument tools: hub, Tuner, Metronome, Fretboard, Chords, Ear Training, Note Recognition and Theory Recall.
- Instructor: review queue and lesson review detail.
- Control: dashboard, curriculum library, draft detail, releases and user/role administration.
- Shared: root shell, Learn shell/error state, Control shell, Brand, Icon and MobileTabBar.

A route-to-feature/flow map is added at `.better-design/feature-map.json`.

## Direction selected

See `.better-design/brand.md` and the private MagicPath canvas:
https://www.magicpath.ai/files/489830432276365312

The canvas includes the proposed desktop learner home, 390px home layout, lesson reader, focused practice surface, instrument-tools hub, and role-separated instructor/control direction. It is a layout/prototype direction, not an implementation preview.

## Findings

### P1 — Learner-critical and accessibility

| ID | Grade | Evidence | Required fix / verification |
|---|---|---|---|
| A11Y-01 | BLOCKED | Tracker UX-02 remains blocked. No current keyboard/AT/real-browser acceptance evidence for this pass. | Test core flows with keyboard-only, visible focus, skip link, Escape/focus return, route focus, actual 200% browser zoom, VoiceOver and TalkBack. |
| A11Y-02 | BLOCKED | Tracker UX-03 remains blocked; the five-tab mobile bar is implemented but physical reach/safe area is not verified. | Test 320/360/390px, portrait/landscape, notch, browser chrome, 44–48px controls and one-handed reach on real iOS/Android devices. |
| UX-04 | PARTIAL | The next-lesson card leads Today on mobile; its primary action is now outcome-specific, remains a semantic lesson link, and has automated 44px target/keyboard-focus checks. | PR #338 tests the fresh-learner CTA label/destination, mobile target geometry and visible 3px keyboard focus. Keep planner and learner-state logic unchanged. Manual visual/learner acceptance remains outstanding. |
| UX-05 | PARTIAL | The active session has a labelled timer, 48px session controls and 44px tool hand-offs. In the no-active-session state, the primary Start practice form now precedes the reusable-routine editor; the editor is a keyboard-operable collapsed disclosure and opens automatically when an existing routine is edited. | PR #339 adds 390px assertions for task order, disclosure default state, 44px primary action and overflow. Continue with physical-device one-handed reach, real hidden/idle-session behaviour, wake-lock denial/auto-release on devices and learner task validation. |
| UX-06 | PARTIAL | Canonical tracker says instrument-tool ergonomics remain partial. | Verify fretboard/chord keyboard+touch/text equivalents, stable tuner state announcements, mic denial/recovery, metronome tempo controls and physical-device audio behaviour. |
| UX-09 | OPEN | No representative learner think-aloud results exist. | Run five real tasks with representative learners, record device/browser, completion, time, taps, confusion and barriers. |

### P2 — Consistency and maintainability

| ID | Grade | Evidence | Required fix / verification |
|---|---|---|---|
| DS-01 | PARTIAL | UX-07 remains partial; PR #231 improved body/lesson readability, but remaining route-level duplication and shared control patterns are still in the canonical tracker. | Consolidate semantic tokens and shared buttons, fields, panels, banners, alerts, empty/loading/error states incrementally. Audit both themes and every route. |
| IA-01 | SOURCE-DERIVED | Root shell and individual route shells coexist; 28 screen paths span learner, instructor and admin role contexts. | One coherent navigation contract: five primary mobile destinations; secondary learner/account actions in More; role-aware instructor/control workspaces. Deep links and breadcrumbs preserved. |
| PERF-01 | OPEN/PARTIAL | Tracker states layout-shift and Core Web Vitals baselines incomplete; no current visual capture. | Measure CLS/LCP/INP for Today, Learn, lesson, Practice and Tools before adding skeletons or optimizing. |
| CONTENT-01 | SOURCE-DERIVED | Better Design copy review flags Today’s explanatory intro as excess text and labels “quota” as insider jargon. | Remove redundant intro; prefer “daily practice target”/“suggested session time” only where needed, and clarify that it is flexible without using internal jargon. |

### Copy checks — Better Design

These checks read the supplied screen copy only; they do not inspect layout or behaviour.
- Today workspace: **revise**, 1 serious focus issue + 1 minor term. The subtitle/lesson explanation should be removed or attached to the content it describes; “quota” should be replaced with everyday language.
- Today phone: **revise**, 1 serious finding. Remove the explanatory sentence under the title and lead directly into the next lesson content/action.
- Lesson reader: pass with a minor 15-second explanation opportunity (50 words / estimated 23 seconds). Shorten the first explanatory block, retaining instructional and checkpoint content.
- Tools hub: pass with a minor 15-second explanation opportunity (42 words / estimated 20 seconds). Reduce introductory explanation and keep real tool names/actions prominent.

## Accessibility token sample check

UI Design / AI Sciences Lab accessibility checker score: **100 / 100**, 10 / 10 supplied checks passed.
- Dark text #F1F4F7 on #101318: 16.86:1 (AAA)
- Dark muted #AAB4C0 on #101318: 8.86:1 (AAA)
- Dark primary ink #06251B on #42D6A0: 8.82:1 (AAA)
- Light text #20252C on #F5F4F0: 14.01:1 (AAA)
- Light muted #566170 on #F5F4F0: 5.71:1 (AA)
- Light primary white on #176B4B: 6.48:1 (AA)
- Supplied sample targets 72×52, 140×48, 44×44 all pass comfortable target check; supplied body text 16px passes.

**Important:** this is a token/sample check, not a contrast audit of every computed colour or rendered page. No screenshot/DOM capture was available.

## Layout system proposal

| Width | Columns | Gutter | Inset | Content width |
|---|---:|---:|---:|---:|
| 390 | 4 | 16px | 16px | 358px |
| 768 | 8 | 20px | 24px | 720px |
| 1280 | 12 | 24px | 32px | 1216px |
| 1440 | 12 | 24px | 80px centred outer gutters | 1280px cap |

Main content cap 1280px; long lesson text 640–720px; 4px base spacing scale; 44–48px target heights. Preserve exact brand tokens from `src/app.css` and docs; do not replace with generated third-party palette.

## Browser and visual acceptance blockers

- No Browser.lol/ego session was active; the connected account reports 0 running sessions and cannot start its own user session.
- Not captured: desktop/mobile screenshots for all screens, real browser spacing geometry, state variants, 200% zoom, RTL, keyboard task completion, screen reader behaviour, responsive safe areas, real audio/microphone and physical one-handed use.
- Not completed: five learner think-aloud tasks and performance Web Vitals.
- MagicPath canvas is a concept direction only; no repository runtime component has been changed by that canvas.

## Next work order

1. Start a user-owned browser session and complete screenshots/DOM capture at 390, 768, 1280 and 1440 (plus 320 and 200% zoom).
2. Walk primary learner tasks: start 10-minute practice, resume lesson, find by topic, tune guitar, start 60 BPM metronome and back up data.
3. Walk role-gated instructor and Control tasks with allowed and denied permissions.
4. Complete source review of every route/component and check error/loading/empty/restricted states.
5. Implement one shared shell/token/control pass; then page-specific layout refinements while preserving every action and state.
6. Run source/static checks, accessibility suite, route browser suites, music-tool browser tests, curriculum validation, build and exact-head CI. Do not merge or deploy until all applicable CI and review gates pass.

## Evidence labels

- **SOURCE-DERIVED:** repository route/implementation or canonical tracker.
- **MEASURED-SAMPLE:** checker output for supplied design tokens and target-size samples only.
- **COPY-CHECK:** Better Design's text-only comprehension review.
- **NOT MEASURED:** visual and interaction checks that need a live browser or device.


## 2 January 2027 — Detailed refinement addendum

### UI Design plugin results
The brand-derived design system generator returned an emerald palette with a greener neutral scale and changed dark surface hues. That generated palette is **not adopted as a replacement** because `docs/DESIGN_DIRECTION.md` and `src/app.css` are the accepted GuitarLab brand authority. Its useful type/spacing/component suggestions were compared and reconciled with existing tokens instead.

Responsive grid computation: 4-column phone, 8-column tablet and 12-column laptop/desktop. Use a 1280px maximum work area. At 1440px, this yields 80px centred outer gutters. The earlier rough grid note's 48px margin at 1440px was ambiguous; the explicit content cap is now the controlling rule.

### Refined accessibility input check
UI Design checker: **100/100, 15/15 supplied checks passed**.
- Dark main text `#F1F4F7` on `#101318`: 16.86:1.
- Dark muted text `#AAB4C0` on `#171C24`: 8.14:1.
- Dark primary action ink `#06251B` on `#42D6A0`: 8.82:1.
- Dark UI border `#7D8997` on `#171C24`: 4.80:1.
- Light main text `#20252C` on `#F5F4F0`: 14.01:1.
- Light muted text `#566170` on `#F5F4F0`: 5.71:1.
- Light primary action white on `#176B4B`: 6.48:1.
- Light UI border `#66717C` on `#FFFFFF`: 4.98:1.
- Sampled mobile primary/navigation buttons, icon controls, practice transport, metronome control and tuner permission target all passed 44px comfort targets.
- Body text 16px passed.

These are supplied token and target samples only. Rendered computed styles, actual control hit boxes, assistive tech, keyboard, zoom and device behaviour remain unverified.

### Refined priorities
1. P1: rendered visual/interaction verification after user-started browser session.
2. P1: Today and Practice mobile task hierarchy; preserve local dashboard and active-session logic.
3. P1: Tuner/metronome/fretboard/chord touch and accessible status behaviour.
4. P1: role-gated instructor/Control workflows and permission-denied recovery.
5. P2: shared semantic button/field/panel/alert/empty/loading state patterns.
6. P2: instrument icon consistency and asset sizing, with no decorative icon dependency for meaning.
7. P2: route-level CSS reduction only where measurable duplication creates visual or maintenance drift.

### Implementation non-regressions
No route is deleted, no feature is hidden behind a sign-up, no course/lesson/skill IDs are changed, no mastery inference is added, and no learner records are moved off-device. No browser/device or learner research result is inferred from static design checks.

## Additional review standard

Better Design's current full-app review rules are recorded for the implementation pass. Each route must be read against the source and its CSS, receive its own comprehension check, rendered spacing inspection at desktop and phone widths, and a structure review. Include dialogs, sheets, empty/loading/error/restricted states as separate states even when they are not routes. Walk the primary tasks as a new learner, with keyboard only, and with invalid input/cancel/back recovery. A UI is not reviewed until every enumerated screen has either evidence or a specific not-run reason.

No such rendered inspections have been run in this session because there is no user-started browser session. The source review and token checks in this report remain distinct from visual findings.


## 2 January 2027 — Source-level interaction refinement

### Lesson finder: clear semantics and regression coverage
- **SOURCE-DERIVED defect:** the search-field Clear action called the same handler as Clear filters, unexpectedly resetting the selected learning path and lesson-duration filter.
- **Implementation correction:** the search-field action now clears only the query and resets the visible result window; the dedicated no-results Clear filters action continues to reset all three controls.
- **Regression coverage:** the curriculum browser acceptance script now sets a learning path and duration, clears the search query, and asserts that both independent filter values and their matching results remain. It then restores the query and continues the direct lesson-link assertion.
- **Data durability:** the catalogue's visible search label, metadata description and authored-lesson footer now derive the lesson total from route data instead of repeating the current literal count.
- **Status:** source edits and regression assertions are committed to the redesign branch. The regression has not yet run locally or in hosted CI; it must pass on the exact new PR head before this refinement can be marked verified. UX-01 remains PARTIAL pending full-catalogue/manual acceptance.



### Keyboard route and skip-link focus
- **SOURCE-DERIVED defect:** the root layout programmatically focuses the page's main landmark after SPA navigation and when the skip link is activated, but the shared stylesheet explicitly removed the main landmark's focus outline.
- **Implementation correction:** the main landmark now uses the active theme's 3px focus colour with an inset outline, making the programmatic focus target visible without changing navigation or content semantics.
- **Regression coverage:** the accessibility browser acceptance script now asserts that activating the skip link focuses the main landmark and that the focused landmark exposes a visible 3px outline. Existing subsequent keyboard-control focus checks remain in place.
- **Status:** source changes and automated assertions are committed. The hosted browser acceptance result on the current exact PR head remains the verification gate; physical device, actual 200% zoom and screen-reader acceptance remain blocked.



### Control Panel navigation refinement
- **SOURCE-DERIVED finding:** the Control Panel sidebar exposed three curriculum labels that all navigated to `/control/curriculum`; Overview also retained a hard-coded active state on every route.
- **Implementation correction:** the duplicate links are consolidated into one **Drafts & reviews** destination. Overview, Curriculum, Publishing and Users & roles now derive their active state and `aria-current="page"` from the current route.
- **Authorization boundary preserved:** Publishing and Users & roles remain conditionally rendered from the server-provided `release.validate` and `roles.manage` capabilities. This is navigation presentation only; route and action authorization remain server-enforced.
- **Regression coverage:** the Control Panel browser acceptance's source-contract checks now require a unique curriculum destination and route-aware active states for the protected sections. The test remains subject to hosted CI execution on the latest PR head.



### Today and Tools copy refinement
- **Today hierarchy:** removed the generic explanatory sentence beneath the page heading and changed the heading to `Your next step.` The next-lesson/practice content now carries the task-specific explanation.
- **Practice target language:** replaced `quota` with direct, non-judgemental guidance: `Use it as a guide. A shorter focused session still counts.`
- **Tools introduction:** shortened the description while retaining the explicit fact that microphone access is requested only when starting tuner or note-recognition.
- **Status:** copy-only changes; app content, practice targets, privacy behaviour and tool permission code are unchanged. Text review is not a substitute for rendered visual or learner acceptance.



## 2 January 2027 — Practice Studio refinement

- Added a visible “ACTIVE PRACTICE TIME” label and an explicitly named `timer` role. Timer updates remain `aria-live="off"` so a per-second counter does not flood assistive technology.
- Set Pause/Resume and Finish controls to a 48px minimum height; tuner and metronome hand-off links retain a 44px minimum.
- Extended the existing Practice Studio browser acceptance path to assert the timer's accessible name, the visible label, both session actions and both tool-link target sizes at 390px.
- Corrected six stale homepage-heading assertions in `scripts/browser-acceptance.mjs` to match the approved “Your next step.” copy. The previous exact-head CI failure was waiting for the superseded heading; the new head must complete the full required suite before this correction is considered verified.
- This remains source/automated work only. No rendered screenshot, actual device, assistive-technology or learner research acceptance is claimed.


## 2 January 2027 — Secondary workspace target-size refinement

Source review found several secondary navigation and disclosure controls below the approved 44px interaction target despite the shared global button sizing. The Tools hub now wraps destination labels and exposes eight measured 44px targets; Instructor review links and Control Panel back links, release links, role-history summaries and role-confirmation rows are aligned to the same target contract. The accessibility browser suite measures the Tools hub controls at each existing responsive width and in both themes. Authenticated Instructor/Control visual and task acceptance remains unrun because this pass has no authenticated browser/device session.


## 2 January 2027 — Repertoire and account-preview refinements

- Repertoire empty state now gives a neutral example song structure without pre-populating user data. A four-step, rights-safe practice routine explains how to work on a short passage using material the learner owns, created or is authorised to use.
- The rights note now explicitly states that Repertoire stores learner notes and external links only; it does not import, stream, store or display third-party audio, tabs, scores or lyrics.
- The accessibility browser acceptance checks for the practice routine and explicit capability boundary, while retaining the 16px+ readability assertion.
- Account profile preview now renders the validated URL currently being edited rather than always showing the saved provider image; its alternative text follows the edited display name. The auth/profile source-contract test guards both behaviours.
- These are source and automated-test refinements. Authenticated rendered account preview behaviour and physical/learner acceptance still require their applicable browser/device tests.


## 2 January 2027 — Workspace regression guardrails

The existing accessibility and Control Panel browser acceptance scripts now include source-contract assertions for Instructor and role-gated Control navigation/disclosure target sizes. These checks validate the 44px source declarations while the actual authenticated screen layouts, computed hitboxes, keyboard flows and role-specific learner/operator tasks remain manual/browser-session acceptance items.


## 2 January 2027 — UX-12 first-lesson and Practice Studio refinement

- Moved the six-item open-string pitch recall check out of the pre-teaching area and into the first lesson's Review section, after the authored lesson content and musical application.
- Relabelled the check as optional recall practice and made clear that a learner can skip it and still complete the lesson. The lesson-completion checkpoint and assessment evidence rules are unchanged.
- Increased the recall check's explanatory paragraphs and list copy to the lesson reader's 15px readability floor; answer labels and selects remain at least 14px, with compact item metadata retained.
- Rewrote the Practice Studio introduction as one plain-language sequence: choose one thing to practise, start the timer, note what you notice and choose one next step. Local-first storage language is retained.
- Added browser assertions for post-teaching placement, optional/non-blocking copy, assessment text sizing and Practice Studio introductory wording. This is source plus automated acceptance only; beginner learner validation and physical-device/assistive-technology checks remain outstanding.


## 2 January 2027 — UX-08 layout-shift and error-recovery follow-up

- The CI cold-cache local Wrangler/Chromium report on `f530f93777fc8715ee5f8dd2654f0babcb368543` measured Practice Studio CLS at 0.109 desktop (1365 × 900) and 0.265 mobile (390 × 844), while other sampled routes were below those values. These are initial-load lab readings, not field Core Web Vitals. The diagnostic increment records DOM selectors and previous/current rectangles for browser-attributed layout-shift sources, without recording page text.
- Onboarding's first profile read now has an explicit retry state. All preference fieldsets and the save action remain disabled after a failed read, preventing blank/default preferences from overwriting an existing local profile before it is successfully loaded.
- Settings → Data & backups now presents explicit alert feedback if storage-status or persistent-storage request helpers unexpectedly throw; the existing Check again action remains the recovery control.
- Added browser acceptance proving that a failed onboarding profile read blocks saving and that a successful retry restores editing. Extended route-report unit tests to preserve attribution data and distinguish unsupported layout-shift observation from a measured zero.
- Practice Studio's layout-shift root cause is not yet fixed: the attribution report must identify the shifting nodes before choosing between layout reservation, content sequencing or other targeted corrections. Manual device and field metrics remain outstanding.


## 2 January 2027 — Practice Studio CLS lifecycle diagnostics

- CI attributed the Practice Studio initial-load shift to `aside.principle`; its source rectangle changes from 852 × 157 (desktop) / 358 × 244 (mobile) to 0 × 0. The measured CLS remains 0.109 desktop and 0.265 mobile in local Wrangler/Chromium.
- Extended the report to capture whether each attributed element is connected, its computed `display` and `visibility`, plus the final Practice note's DOM presence, computed state and bounding rectangle. No visible text or learner data is collected.
- This is a diagnostic step, not yet a layout fix. The next pass will use the connected/display state to distinguish hydration detachment from a hidden element before altering markup or reserving space.

## 2 January 2027 — Practice Studio acceptance selector correction

The browser acceptance failure on `74e6e2cdbf174a98ea13a714a3fd802de1f9c54c` was caused by an overly restrictive adjacent-sibling selector. The Practice principle is a direct child of the page but follows the full session panel and practice-history section. Updated the test to locate `.practice-page > .principle` while retaining the panel-bottom/principle-top ordering assertion. Commit `daede3f14a199c4b5414bfd2fdc242f4e3cd58a4` is on PR #333; its exact-head CI is still pending. This is a test-selector correction, not a fix for the separately tracked CLS issue.


## 2 January 2027 — Route CLS evidence and Today loading refinement

- The exact-head CI route-transfer artifact from `d05e6e4082d15e651255fa7392eafb826557c38b` reports Practice CLS 0.000 at 1365×900 and 390×844, with no layout-shift entries; the Practice principle is present, connected, visible and non-zero-sized. This is a clean single lab sample, not proof that the historical Practice CLS regression is permanently resolved.
- The same artifact records Today CLS 0.018 desktop / 0.067 mobile. Its attributed source is the page footer moving from the short loading shell as local dashboard content resolves. The first lesson reader records CLS 0.012 desktop / 0.024 mobile, with checkpoint and lesson-layout movement.
- Today’s footer now stays visually hidden and `aria-hidden` during dashboard loading, then becomes visible when the dashboard finishes loading. The footer keeps its layout box, avoiding an early visible footer being displaced by the hydrated dashboard content. A browser acceptance assertion covers pending and completed visibility states.
- Commits: `46cf3b52f81513bad7ce1d83caef82f168ebd47a` and `82e7b6963e9fd33f71408cddd3a5410f51950da8`. These changes await exact-head CI and fresh route-transfer evidence. No visual/device acceptance is claimed.
- Next source investigation: reduce first-lesson checkpoint movement without hiding authored instructional content or adding arbitrary skeletons; rerun cold-cache route measurements after the Today fix.

- Follow-up lesson-reader source inspection confirmed the first-lesson shift mechanism: the `LESSON FORMAT` note was inserted only after the local learner-profile read, pushing the checkpoint and subsequent lesson layout down. The note now exists in its final DOM position from the initial render and remains visually/assistively hidden until the profile preference resolves. This reserves the note's actual box rather than adding an arbitrary page skeleton. The curriculum browser acceptance script checks the pending visibility contract and the final visible/accessibility state.
- Lesson source commit: `0c43b33333f0e16b703906c86344bb0c3e2f43b6`; test commit: `7b74ddef6fd2b5bee69bd61dad3e544511a6fa46`; tracker reconciliation: `ad24a0271b197bbc409ab8a5b5dc5021f5efba4e`. Exact-head CI and fresh route-transfer evidence are pending.


## 2 January 2027 — Exact-head route stability recheck

- Exact PR head `5a483708bd216866b3b17b68e7313a5722e4b27e` passed all required CI jobs in [run #53294574951](https://github.com/leenusdarnal/guitarlab/actions/runs/53294574951). The associated cold-cache route report [artifact #18464267199](https://github.com/leenusdarnal/guitarlab/actions/runs/53294574951/artifacts/18464267199) reports CLS 0.000 across all ten route/profile pairs: Today, Learn, first lesson reader, Practice Studio and Tools, at desktop 1365×900 and mobile 390×844.
- LCP lab samples ranged from 140–192ms on desktop and 116–276ms on mobile. These are CI-local Wrangler/Chromium lab numbers, not field Core Web Vitals or production performance claims.
- Practice Studio's mastery principle is connected, visible and non-zero-sized at the final capture in both profiles. The earlier measured Practice CLS 0.109 desktop / 0.265 mobile remains part of the regression history; the present result is a clean later run, not proof that all device/field cases are closed.
- The Today footer and lesson-format note now reserve their final layout space while their data loads. This exact-head route matrix indicates no layout shift on the five sampled routes after those changes.
- UX-08 stays PARTIAL pending repeated independent CI samples, tablet/wider/short-height viewports, production/field metrics, physical devices and the remaining loading/error/restricted state sweep.


## 2 January 2027 — Lesson reader interaction-target refinement

- Source inspection found the lesson reader's Resume, checkpoint-choice, completion and per-block completion controls still declared a 40px minimum, below the 44px target contract. These controls now declare 44px minimum height, preserving their labels, placement, checkpoint persistence and completion gating.
- The curriculum browser suite now measures the visible controls' actual DOM bounding-box height at 390px mobile and 1440px desktop; each must be at least 44px. This is an automated browser geometry assertion, not proof of one-handed physical-device reach or assistive-technology acceptance.
- Commits: source `0fae7deb151481507e00bdb8fe9e582b6cb239c9`, test `d4ab4478fb7143828b48fdaadb9356b386799ea0`, tracker `0fdbfeba3c904a744e909cb963ef07d34bd7775d`. Exact-head CI is pending.


## 2 January 2027 — Instrument-tool control target-size pass

- Source inspection found undersized controls in four instrument tools: tuner calibration selector 36px; metronome meter selector 42px; fretboard preference selectors 42px and preference actions 38px; chord-library form fields 42px. These are now 44px minimum, consistent with the accepted 44px interactive-control contract.
- The music-tools browser suite now measures the visible control bounding boxes, requiring at least 44px on both desktop and 390px mobile layouts for chord selectors, metronome selector, tuner calibration selector and fretboard controls.
- No fretboard cell geometry, audio behaviour, chord voicing, note mapping or permission flow was changed. Physical-device reach and real audio/microphone acceptance remain separate gates.
- Source commits: `7e70bac2d92810636e8b558d7b2d4f6f9635862f`, `727cb6b6e17fb27a50a79dcd8cde49faa63a63cf`, `6f74728db15703e6a7e7db354f6428400cb3f53f`, `fe8a3606442382f4589b6a84f0ee42abeefd413f`; test `9a6ec975dfb713c3ab7650e7a9673d30c1f53f84`; tracker `bda642e954006362f555de9dce0a4daa8c892525`. Exact-head CI remains pending.


## 2 January 2027 — Follow-up implementation and CI root-cause correction

- **Visual string order:** the first visual-learning pilot run failed because `getStandardTuningVisualRows()` sorted the numeric string identifiers in descending order, which placed string 6 / E2 at the top. The intended diagram and accessible description require string 1 / E4 through string 6 / E2 from top to bottom. Corrected the domain sort to ascending string number; the existing unit test asserts both pitch order and string numbers. This is a code correction, not a test-expectation change.
- **Note-recognition heading hierarchy:** the permission disclosure used an `h3` immediately after the page `h1`, while the following panel used `h2`. The hosted axe scan reported a moderate heading-order violation at `#microphone-access-title`. Changed the disclosure heading to `h2`.
- **Note-recognition readability:** the page intro, guidance list and privacy note used a fixed 12px font despite the product's 16px body-text contract. They now use the existing body-size and body-line-height tokens; no new typography tokens or font dependency were added.
- **Verification boundary:** the failing exact-head CI run #53298201702 is historical evidence for the sort defect. The subsequent corrections are committed on the same PR branch; replacement exact-head CI is not yet available. Do not mark these source changes automated-verified until the new head completes the full required workflow. Physical device, 200% zoom, screen-reader and learner research gates remain outstanding.

- **Regression coverage:** `scripts/accessibility-browser-acceptance.mjs` now measures the note-recognition lesson, microphone-permission and privacy guidance at 320px and asserts each uses at least 16px computed text. This supplements the axe heading-order scan; it passed in exact-head CI run #53299961353.


## 2 January 2027 — Instructor reading hierarchy refinement

- Source review found the instructor lesson-detail route styled nearly all substantive curriculum text (objectives, explanation, worked examples, lesson blocks, exercises, musical application, corrections, accessible alternatives and instructor notes) at 14px / 1.5. This was too small for sustained reading of lesson content and inconsistent with the app's 16px body-text token.
- Changed substantive instructional content to 16px / 1.75 while retaining compact metadata and the navigation link's supporting type scale.
- Added a regression assertion to `scripts/control-panel-roles-browser-acceptance.mjs` that rejects 14px / 1.5 instructional copy and requires the 16px / 1.75 body style.
- This is a source and regression improvement. The instructor route is role-gated; it still requires role-authenticated visual/task acceptance. No physical-device or assistive-technology sign-off is inferred.


## 3 January 2027 — Today primary-action refinement

- Fresh learners now see “Start your first lesson”; returning learners see “Continue this lesson”. This makes the primary action's outcome clearer without changing its lesson destination or dashboard state.
- Browser acceptance in PR #338 verifies the real anchor destination, 44px minimum phone hit target and keyboard-visible 3px focus at 390px.
- Today’s mobile ordering (next lesson before optional practice planner and progress disclosures) already had geometry coverage; the new assertion covers the primary action itself.
- Status remains PARTIAL until rendered visual review and learner validation are recorded. The source/test change does not imply physical-device, assistive-technology or usability acceptance.


## 3 January 2027 — Practice Studio task hierarchy

- Reordered the no-active-session view so the learner can configure and start a one-off practice session before reaching the advanced routine editor.
- Existing saved routines remain available before the start form, so selecting one still supplies the duration and focus without changing session creation semantics.
- The routine editor is now a native disclosure, collapsed on first view. Editing a saved routine opens it automatically; the existing routine CRUD and saved session snapshot behaviour are preserved.
- Browser acceptance in PR #339 checks the 390px order, default disclosure state, 44px Start practice target and horizontal overflow. Exact-head CI is pending.
- UX-05 remains PARTIAL pending physical-device reach, hidden/idle-session and wake-lock lifecycle verification, and learner validation.
