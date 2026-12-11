# GuitarLab learner experience audit and reference-pattern transfer

**Audit date:** 11 December 2026  
**Canonical product under review:** [GuitarLab learner app](https://guitarlab.leenusdarnal.workers.dev/)  
**Reference supplied for comparison:** [Guitar Lab public learning site](https://guitar-lab.app/en/?utm_source=chatgpt.com)  
**Canonical source baseline at follow-up:** `main` at `5408b1af6670a0582aad69fa3067dd726bb1636a` (PR #325 merge); exact-merge-SHA GuitarLab CI [#48831748111](https://github.com/leenusdarnal/guitarlab/actions/runs/48831748111) passed all three required jobs. Guarded production deployment [#48774242927](https://github.com/leenusdarnal/guitarlab/actions/runs/48774242927) deployed this exact SHA successfully and retained artifact `guitarlab-production-deployment-0dee321992e45906c65224c281c2b2ba8bb39080` (ID `16518450191`). Live browser QA verified homepage desktop/mobile rendering, CTA contrast 6.48:1 light / 8.82:1 dark, no mobile overflow and four requested routes.  
**Record type:** combined UX / responsive / copy audit and reference-pattern transfer. Recommendations are not implementation or qualified curriculum approval.

## 1. Audit scope

The canonical app was inspected as the live learner product at the Workers URL above. The guest journey was accessible without sign-in. The public reference site was inspected as a source of teaching, progression and practice-explanation patterns only.

The audit covered:
- Today dashboard and primary lesson entry.
- Lesson finder, Week 1 lesson and lesson-section navigation.
- Practice Studio and its suggested-practice / routine surfaces.
- Tools index and seven linked music tools.
- Skills, Repertoire, learner profile, data/backups and sign-in entry.
- Reference homepage, five-level learning-path presentation, first E-major arpeggio guide and backing-track guide.

No account was created, no sign-in submitted, no profile or learner data changed, no form submitted, no media played and no download or purchase started.

## 2. Routes and responsive observations

The following canonical routes rendered with HTTP 200 in the fresh production browser check:

| Area | Routes |
|---|---|
| Learner home and learning | `/`, `/learn`, `/learn/y1-w01-lesson` |
| Practice | `/practice` |
| Tools | `/tools`, `/tools/fretboard`, `/tools/chords`, `/tools/theory-recall`, `/tools/ear-training`, `/tools/note-recognition`, `/tools/metronome`, `/tools/tuner` |
| Progress and learner data | `/skills`, `/repertoire`, `/onboarding`, `/settings/data`, `/login` |

The original review checked desktop at approximately 1536px and responsive mobile at 390 × 844. The user subsequently supplied two phone screenshots and clarified their modes: screenshot one is the responsive mobile layout; screenshot two was captured in Brave's desktop-site mode and is the structural reference for the desktop workspace (left sidebar, workspace top bar, content canvas). Because it was captured on a phone with desktop-site mode enabled, it is not evidence of a true 1365px/1536px desktop viewport or a full desktop acceptance run. No horizontal page overflow was observed on the homepage, Learn, Week 1, Practice Studio or Tools at the original mobile width. The lesson's horizontal section tabs can be clipped/scrollable without an obvious indication that more sections are available. That needs a discoverability and keyboard/touch check; page-level no-overflow does not mean every inner control is fully usable.

The app's main navigation currently differs by viewport:
- Desktop: Today, Curriculum, Practice, Tools, Skills, Songs.
- Mobile: Today, Learn, Practice, Tools, Progress; Songs, Learning path, profile, backup, sign-in and appearance controls are in More.

This makes the same learning and skill destinations sound like different product areas.

## 3. Strengths to preserve

1. **Guest-first entry.** The learner app can be used without authentication; sign-in is explicitly optional. This matches the low-friction beginner entry the reference promotes, without importing its separate paid-download funnel.
2. **A calm, actionable home.** “One step at a time” introduces a default Week 1 “Meet your guitar” lesson and a visible practice route. The app already places a useful next action ahead of complex analytics.
3. **A substantial, searchable learning inventory.** The lesson finder exposes 152 records across Year 1, Year 2 and specialist routes, with search and filters. This is more detailed than the reference site's simple five-level marketing overview.
4. **Evidence-aware lesson structure.** Week 1 has an observable checkpoint (tune and name the six strings), a 50 BPM reference, a staged learning sequence, local recall records and explicit language that lesson completion is not skill mastery.
5. **Local-first privacy.** Learner profile, progress and practice records are described as staying on the device, with backup controls. Preserve this trust model.
6. **A coherent existing design authority.** Keep the accepted Modern Music Studio direction and its semantic tokens. The audit does not justify a new palette, brand or wholesale redesign.

## 4. Confirmed and likely UX risks

### P1 — Homepage primary lesson CTA is unreadable

On the canonical Workers homepage, the primary lesson action's text and background were both observed as `rgb(23, 107, 75)`. Equal foreground and background colours produce 1:1 contrast in that state, so the button appears blank to sighted users even though its accessible text remains present. The link destination is the Week 1 lesson.

**Implemented source fix (PR #320):** the root cause was a higher-specificity `.target-footer a` selector overriding `.target-action`'s semantic foreground. The generic footer-link rule now excludes `.target-action`, preserving the existing `--primary` / `--primary-ink` pairing and lesson destination. Exact PR-head CI [#48752921751](https://github.com/leenusdarnal/guitarlab/actions/runs/48752921751) passed all three jobs. The added browser regression measures computed contrast and requires at least 4.5:1 in light and dark themes at 320px and 1440px. **Production and live recheck completed:** guarded deployment succeeded for exact main SHA `0dee321992e45906c65224c281c2b2ba8bb39080`; live CTA contrast measured 6.48:1 light and 8.82:1 dark, and `/learn`, `/practice`, `/tools/tuner` and `/settings/data` rendered successfully. The clean browser session had no saved progress (0/52 lessons complete), so the CTA label was “Start learning”; the “Continue lesson” state was not forced. **Still pending:** focus/hover/active/disabled state review, keyboard-only operation, screen-reader, 200% zoom and physical-device acceptance. This is not a claim of full WCAG conformance.

### P2 — Navigation labels vary between desktop and mobile

“Curriculum” becomes “Learn”, “Skills” becomes “Progress”, and “Learning path” appears as another label in the mobile More menu. A learner should not have to infer whether these are different destinations.

**Fix:** define one plain-language label per destination and use it at every viewport. Keep the small-screen main navigation focused on the most frequent learner actions. Give lesson-section overflow an obvious visual affordance and a keyboard/touch equivalent.

### P2 — The first-lesson recall check may look like a test before teaching

Week 1 presents a six-item open-string pitch recall check before the instructional sections. It may be useful as retrieval or a baseline, but its purpose is not self-evident to someone who is brand new.

**Fix:** either explain that it is an optional, non-blocking self-check with no penalty, or validate its placement with beginner learners before moving it. Do not turn it into a placement gate or infer mastery from it.

### P2 — Some actions and practice language need more explicit wording

The Week 1 copy check flagged the generic action “Continue”. Practice Studio repeatedly uses “session”; Better Design's text-only check flagged that word as insider language and estimated about 24 seconds to explain the page from 38 words and three actions. That timing is a heuristic, not observed user research.

**Fix:** name the outcome (“Start the lesson”, “Continue to Guided demonstration”, “Start practice”) and keep the Practice Studio introduction to one task: choose a duration, choose one focus, begin. Keep reusable routines and detailed assessment coverage secondary or progressively disclosed.

## 5. Transferable patterns from the reference site

The reference public site contributes useful learning presentation, but it is not the canonical app. Its homepage is a desktop-app marketing page with Mac/Windows download and licence messaging. Its five-level map is an overview, while the canonical web app already has its own 152-lesson Year/Week and specialist-route structure.

### A. Five levels as orientation, not a replacement curriculum

The reference uses:
1. Absolute beginner — open strings, steady beat, first finger placements.
2. Beginner — eighth notes, open chords, arpeggios.
3. Intermediate — pentatonic scales, slides, offbeat rhythms.
4. Upper intermediate — syncopation, barre chords, bends.
5. Advanced — triplets, string crossing, irregular meters.

**Transfer:** consider a compact learner-facing level map that helps someone understand the path and choose an appropriate starting point. Before implementation, the curriculum owner must map labels to existing Year/Week lessons and specialist routes. Do not assume those five bands align one-to-one with the four Year 1 phases, years or specialist options; do not replace lesson IDs or create a parallel course.

### B. A visible “choose → play → progress” learning loop

The reference explains a practice session through a simple sequence: choose an exercise, see/hear the target, try it with note/fretboard cues, then understand what to practise next. The homepage preview is largely a sequence of app screenshots; it should be borrowed for storytelling, not treated as proof of an interactive control in the canonical web app.

**Transfer:** use the canonical product's existing instructional model—hear/observe, understand, isolate one small skill, practise slowly, notice/adjust, combine with a known skill, apply musically, retrieve and reflect. For Week 1, build around the authored string-identification/tuning target and open-string pulse. A small fretboard/string visual and clear reference cue can make the target easier to understand without substituting a different exercise.

### C. A concrete beginner worked-example recipe

The reference's E-major arpeggio guide follows a useful sequence: place fingers, read the tab, explain that 0 means an open string, play six notes in order, practise at 50 BPM, increase only after three steady passes, and isolate a difficult turnaround or correct buzzing before repeating.

**Transfer:** author practice guidance with one observable target, a comfortable starting tempo, a clear repeat condition, a small troubleshooting cue and an explicit reason to increase difficulty. Use the E-major guide as an example of instructional clarity—not as a replacement for the canonical Week 1 curriculum.

### D. Short-passage practice for repertoire

The reference backing-track guide teaches the learner to choose a short bar range, listen/count, play their part, loop the passage, shorten it when unstable and raise tempo gradually. The canonical Repertoire route currently stores the learner's own song notes, sections, links and practice targets; it does not expose the reference's full multitrack playback or Guitar Pro import in this audit.

**Transfer:** use the short-passage method as a rights-safe practice template, with user-owned or permitted material. Improve the Repertoire empty state with an original/public-domain sample structure. Do not claim audio import, score import, playback or licence functionality that the canonical web app does not provide.

## 6. Recommended implementation order

1. **UX-10 — Fix the CTA contrast first (P1).** Correct the token pairing and add a regression assertion. Then do measured contrast, focus, keyboard, screen-reader and zoom acceptance.
2. **UX-11 — Harmonise navigation (P2).** Use consistent destination names and make mobile lesson-section navigation discoverable.
3. **UX-12 — Improve the first lesson and Practice Studio (P2).** Clarify the recall check, action labels and practice entry; use progressive disclosure and the existing hear/try/check/repeat/apply/reflect lesson model.
4. **UX-13 — Map learning levels to the current curriculum (P2).** Obtain curriculum-owner mapping before adding a five-level orientation layer.
5. **UX-14 — Improve Repertoire's starter path (P2).** Add a rights-safe sample project and practical short-passage guidance without promising unsupported playback/import features.

The existing execution-order sequence keeps the P1 UX-10 fix first. UX-11–UX-14 are separately queued P2 follow-ups; they must not be bundled into the focused contrast fix or used to skip the current P1 curriculum/release stages.

## 7. Better Design and Product Design review notes

- **Better Design — review rules:** applied whole-app coverage guidance and kept visual judgement separate from code-rule results. The audit did not run the full per-file source review, full DOM spacing measurement at 1440/1728/390 or every accessibility rule.
- **Better Design — copy checks:** Today dashboard passed the 15-second/screenshot/focus checks with one minor “session” term; Learn finder passed; Week 1 lesson had one minor ambiguous “Continue” action; Practice Studio had the “session” term and a 24-second heuristic explanation finding.
- **Better Design — visual direction:** no catalogue replacement was recommended for an existing screen. Preserve Modern Music Studio and its semantic token system.
- **Product Design:** combined audit of learner entry, curriculum discovery, first lesson, practice and repertoire, with the public site used as optional comparison context.

## 8. Evidence limits

This is a production browser and content review, not a complete WCAG audit or controlled usability study. The copy checks read text only. The review did not complete keyboard-only navigation, screen-reader testing, 200% zoom, high-contrast mode, physical iOS/Android device acceptance, audio/microphone behaviour, or a measured contrast inventory for every theme and state. The identical CTA foreground/background colour is a directly observed defect; all other accessibility conclusions remain risks or follow-up checks, not certifications.

No UI code, curriculum content, lesson IDs, skill IDs, assessment profiles, prerequisites, learner data, production configuration or deployment was changed for this audit.


## 9. Post-deployment production verification — 11 December 2026

Guarded deployment workflow [#48774242927](https://github.com/leenusdarnal/guitarlab/actions/runs/48774242927) completed successfully for exact `main` SHA `0dee321992e45906c65224c281c2b2ba8bb39080`. It verified the exact-main CI gate, built and validated the production Worker, applied pending production auth DB migrations, deployed the Worker, passed route/security-header smoke tests and preserved artifact `guitarlab-production-deployment-0dee321992e45906c65224c281c2b2ba8bb39080` (artifact ID `16518450191`, retained and unexpired at verification).

Live browser QA against the canonical Workers domain on 11 December 2026:
- Homepage rendered at desktop 1512×770 and mobile 390×844; no horizontal overflow was observed at the mobile viewport.
- Primary lesson CTA computed contrast was **6.48:1** in Light and **8.82:1** in Dark, exceeding the 4.5:1 normal-text WCAG AA threshold in the tested state.
- `/learn`, `/practice`, `/tools/tuner` and `/settings/data` each rendered their main content without a visible application-error phrase.
- The clean session had 0/52 lessons complete and displayed “Start learning”; no learner progress or settings were modified to manufacture a “Continue lesson” state.

This was a live browser smoke/contrast check, not a complete accessibility audit, backend/console monitoring exercise or physical-device test. Keyboard-only navigation, screen-reader output, 200% zoom, detailed focus/hover/active/disabled states and physical iOS/Android acceptance remain unverified. No WCAG conformance certification is claimed.


## 10. User-supplied viewport-mode clarification — 11 December 2026

The two screenshots supplied by the user are distinct acceptance references:
- **Responsive mobile:** the first screenshot shows the mobile header, Account/More controls, stacked content and fixed five-item bottom navigation. Preserve this compact pattern.
- **Desktop-site mode:** the second screenshot was taken on a phone with Brave's “desktop site” mode enabled. The user explicitly identifies it as the intended desktop workspace appearance. Use it as the structural reference for the desktop left sidebar, workspace/top context bar, account/theme controls and main content canvas. Do not treat the phone screenshot's pixel dimensions as a real desktop viewport measurement; capture and validate at actual desktop widths separately.

UX-11 therefore means harmonising destination naming across the desktop sidebar and mobile bottom/More navigation while preserving their distinct information architecture. In particular, align `Curriculum` with `Learn` and `Skills` with `Progress` without changing route destinations. For the lesson section navigator, add an explicit mobile overflow cue and ensure the horizontal scroll region is keyboard-focusable and operable. No desktop sidebar replacement, forced mobile layout on desktop, or curriculum/learner-data change is intended.

## 10. UX-11 implementation follow-up — 11 December 2026

PR [#325](https://github.com/leenusdarnal/guitarlab/pull/325) implemented the navigation consistency and lesson-section discoverability recommendations:
- Desktop sidebar destinations now use `Learn` and `Progress`, matching mobile labels.
- Lesson-section navigation now has a small-screen swipe/scroll hint, accessible description, keyboard-focusable region and visible focus outline.
- Existing route destinations, desktop sidebar/workspace/content structure, compact mobile navigation, curriculum IDs and assessment/mastery semantics were preserved.
- Exact PR-head CI passed on `0d517c51049aeb1ab12eb93e7e889a8df3d49890`; PR merged at `5408b1af6670a0582aad69fa3067dd726bb1636a`; exact-merge-SHA main CI [#48831748111](https://github.com/leenusdarnal/guitarlab/actions/runs/48831748111) passed all three required jobs.

**Acceptance limit:** automated CI does not replace the requested manual 320px/390px and true desktop-width review, keyboard-only operation, focus visibility and screen-reader naming. UX-11 remains partial until those manual checks are recorded.
