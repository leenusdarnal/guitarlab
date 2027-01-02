# GuitarLab Visual Learning System

**Status:** Proposed architecture and design specification; implementation not yet started  
**Date:** 2 January 2027  
**Applies to:** SvelteKit / Svelte 5 / TypeScript application and the published curriculum  
**Tracking:** [UI/UX umbrella issue #334](https://github.com/leenusdarnal/guitarlab/issues/334)  
**Design concept:** [MagicPath visual-learning lesson direction](https://www.magicpath.ai/files/489830432276365312)

## 1. Product decision

GuitarLab should add visual learning as an **in-context teaching and practice layer**, not as a separate gallery, video catalogue or replacement curriculum.

The learner should be able to:

1. See one clearly identified concept.
2. Understand what the visual is asking them to notice.
3. Explore one useful interaction.
4. Recall the concept with cues reduced or hidden.
5. Apply it by playing or listening.
6. Review accurate evidence and choose a next action.

A visual is justified when it improves understanding, recall, transfer, feedback or task confidence. Decorative media, unnecessary animation and dense diagrams are not learning outcomes.

## 2. Evidence synthesis and limits

### 2.1 Guitar-specific findings

- The Fretlight guitar-learning experiments reported improvements for some learning measures when visual guidance was integrated with the instrument, including a retention benefit in a follow-up experiment. The work is promising but should not be generalised to every visual format or learner. [Frontiers, 2014](https://doi.org/10.3389/fpsyg.2014.00471).
- The 20-participant *guitARhero* study reported fewer errors with fret highlighting than video instructions in its tested AR conditions. This supports relevant, spatially aligned guidance, not a claim that AR is required for GuitarLab. [IEEE Transactions on Visualization and Computer Graphics, 2023](https://www.computer.org/csdl/journal/tg/2023/11/10268399/1QQ9ofPVbIA).
- A small web pilot on chord visualisation reported user preference for a linear chord timeline over a circular representation; it did not establish a learning advantage. [Pauwels et al., 2018](http://annaxambo.me/pub/Pauwels_et_al_2018_Exploring_real-time_visualisations.pdf).

### 2.2 Rhythm and audio feedback

- In a 57-participant drumming experiment, a virtual conductor helped anticipation and synchronisation through tempo changes compared with simpler visual cues. This is evidence about performance while cues are present, not delayed learning. [Colley et al., 2018](https://doi.org/10.1016/j.actpsy.2018.09.014).
- A 24-participant rhythm-imitation study found that real-time visual feedback improved imitation of loudness patterns but did not improve timing imitation. Therefore, timing feedback must be evaluated separately from loudness feedback. [Sadakata et al., 2008](https://doi.org/10.1080/09298210802322401).

### 2.3 Learning analytics and chart design

- A meta-analysis of 32 intervention studies on monitoring tools reported a moderate academic-achievement effect (d = 0.42), but interventions varied and were not specific to guitar learning. Treat this as support for useful monitoring, not proof that a progress dashboard improves musicianship. [Educational Psychology Review, 2023](https://doi.org/10.1007/s10648-023-09718-4).
- Position on a shared scale generally supports more accurate quantitative comparison than less direct encodings. Use simple, clearly labelled comparisons rather than decorative gauges or composite scores. [Heer and Bostock, 2010](https://hci.stanford.edu/publications/2010/crowd-perception/heer-chi2010.pdf).

### 2.4 Cognitive load and accessibility

- A meta-analysis of spatial/temporal contiguity found a positive learning effect when related instructional information was placed together (58 comparisons; g = 0.63). Place labels and explanations beside the part of the diagram they describe. [Ginns, 2006](https://doi.org/10.1007/s10648-018-9435-9).
- Accessible chart research shows that standard HTML tables can provide more dependable access to chart data for screen-reader users, while charts still need summaries and context. Every non-trivial chart therefore needs a semantic text/table equivalent. [ACM accessible data visualisation research](https://doi.org/10.1145/3557899).

**Evidence boundary:** the research supports targeted visual guidance and accessible data representation. It does not establish that adding more images, animation, AR or charts automatically improves guitar skill. GuitarLab must evaluate its own learner outcomes.

## 3. Existing architecture to reuse

The repository already contains meaningful music-domain logic. Do not recreate it in a visualisation package.

| Existing source | Reusable capability |
|---|---|
| `src/lib/domain/music/fretboard.ts` | Standard tuning, MIDI/note conversion, fretboard layout, positions, handedness-aware fret columns and inlay positions |
| `src/lib/domain/music/chords.ts` | Strict six-string chord schema, open/muted/fretted states, finger positions and clean-change observations |
| `src/lib/domain/music/harmony.ts` | Major-scale pitch classes, triads, inversions, CAGED positions and pitch-class-to-fretboard mapping |
| `src/routes/tools/fretboard/+page.svelte` | Existing keyboard-navigable fretboard interactions, note finding, hints, reveal, handedness and note playback |
| `src/routes/tools/chords/+page.svelte` | Existing SVG chord diagram, string descriptions, handedness, chord selection and transition drill |
| `src/lib/audio/` | Existing browser audio utilities; retain one audio timing authority |
| `src/lib/storage/indexeddb` | Existing local-first learner data boundary |

The current tool routes already contain visual implementations, but some rendering is embedded in route components. The main opportunity is to extract reusable renderers and use them in lessons without duplicating domain calculations. The current `lesson.schema.json` permits extra properties on lesson blocks, but the lesson reader currently renders only the block title/type and string or string-array `content`; it does not render a visual payload. The server curriculum validator also checks required lesson fields and worked-example basics without enforcing a typed visual-block union. Therefore, permissive JSON acceptance is not sufficient: add explicit kind-specific validation and a renderer branch before authoring visual payloads.

No charting dependency is currently declared in `package.json`. Do not add one until a specific data-chart requirement, bundle-size comparison and accessibility review justify it.

## 4. Visual component architecture

Add a typed, versioned visual-block contract to the existing curriculum validation/rendering path. Exact field names and placement must be confirmed against the current lesson schema before code is written.

### Core renderer

- `LessonVisual`: dispatches validated visual-block kinds to their renderer.
- `VisualExplanation`: visible instruction and the specific observation the learner should make.
- `VisualTextAlternative`: concise text alternative; complex data also receives a semantic table or list.
- `VisualTask`: optional exploration, recall or playing task; never auto-completes a lesson.

### Guitar-domain renderers

- `FretboardDiagram`: string/fret labels, notes, intervals, scale degrees, root/target highlights and handedness.
- `ChordDiagram`: open/muted/fretted strings, finger numbers, barre indicators, tuning and voicing.
- `RhythmGrid`: meter, beats, subdivisions, rests, accents, strumming direction and optional playhead.
- `HarmonyMap`: scale/triad/chord-tone relationships, linked to canonical harmony functions.
- `NoteTimeline`: a short sequence of notes or events with readable labels.
- `PitchTrace`: target pitch and measured deviation only when the audio signal and calibration are reliable.
- `ProgressChart`: evidence or activity trends with date range, units, sample size and an actionable explanation.

Do not put arbitrary HTML, executable scripts, remote embeds or unvalidated SVG into published curriculum data.

## 5. Authoring and validation rules

Every visual block must:

- Have a stable content identifier and supported schema version.
- Declare one learning purpose and one primary focus.
- Reference canonical domain data where applicable; do not duplicate note, chord or scale truth in content.
- Include learner-facing labels and a concise text explanation.
- Define safe bounds for strings, frets, tempo, meter, event counts and label lengths.
- Provide a complete static state and reduced-motion behaviour.
- Avoid dependence on hover, colour alone, sound alone or animation alone.
- Fail validation with a useful content-path error if a required field or reference is invalid.
- Preserve existing lesson, skill and curriculum release identifiers.

Curriculum validation should reject unsupported visual kinds and malformed payloads before a release can be published. Browser tests should cover one representative authored block of each supported kind.

## 6. Interaction and visual design

### Fretboard

- Default to the smallest fret range needed for the current task.
- Label string number and note name; distinguish target, root, interval and selected states using both colour and text/shape.
- Preserve the existing high-E-at-top data ordering and explicit handedness handling.
- Support keyboard grid navigation and touch selection.
- Offer progressive reveal: target string, then fret region, then exact position.
- Provide a recall mode that removes answer highlights.

### Chords

- Put string names and open/muted/fretted states directly beside the diagram.
- Show finger numbers at contact points and state the starting fret for movable shapes.
- Offer audio playback only after explicit user action.
- For transitions, show current and next chord; reveal the next shape only when the learner is ready.
- Keep clean changes, attempts and elapsed time separate.

### Rhythm

- Use a left-to-right beat grid with numbered beats, bar boundaries, subdivisions and rests.
- Provide count-in, slow playback, pause and loop.
- Keep the visual cue aligned to the audio clock; do not advance a playhead with an unrelated interval timer.
- During a take, show a restrained cue. After the take, present error analysis rather than cluttering the live playing view.
- Distinguish timing accuracy from loudness/velocity feedback.

### Progress and evidence

- Show a clear date range, unit, task and number of attempts.
- Compare like-for-like attempts (exercise, tempo, cue mode and relevant conditions).
- Show missing data as “not measured”, not zero.
- For timing, show median absolute error and early/late breakdown; a signed mean can hide opposite-direction errors.
- For chord transitions, show clean changes / total attempts and tempo where known.
- Link a trend to its underlying records and one specific next action.
- Do not create a single mastery score from time spent, lessons opened, streaks or unvalidated proxy metrics.

## 7. Audio and timing

Use the Web Audio clock for scheduled sound. Where the audio stack permits, map visual updates to audio output timing using `AudioContext.getOutputTimestamp()` and a consistent performance-time mapping. Do not manipulate the DOM directly from audio scheduler callbacks.

Output timestamps do not calibrate microphone capture or onset detection. Measure end-to-end latency on supported devices and audio routes. Mark unreliable takes unscored rather than incorrectly labelling a learner early or late.

References: [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · [AudioContext.getOutputTimestamp()](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/getOutputTimestamp).

## 8. Accessibility and performance contract

- Target WCAG 2.2 AA; this document is not a conformance claim.
- Every meaningful visual has a visible text explanation; complex charts have a structured table/list equivalent.
- Interactive SVG has accessible names, logical focus order, visible focus, keyboard operation and non-pointer alternatives.
- Use colour plus labels, symbols, line patterns or shape differences.
- No hover-only information or drag-only controls.
- Keep touch targets at the product's 44–48px comfort intent.
- Respect `prefers-reduced-motion`; provide static and step-through states and user-controlled playback.
- Do not announce every beat to screen readers. Announce requested summaries, completed tasks and meaningful status changes.
- Support 200% zoom and responsive reflow. A bounded fretboard may scroll within its own labelled region, with keyboard access and a useful text alternative.
- Prefer inline SVG and semantic HTML over raster images, canvas-only diagrams, WebGL or video for the P0 scope.
- Lazy-load optional heavy renderers; measure LCP, CLS, route transfer and interaction responsiveness against existing baselines.
- Preserve local-first IndexedDB. No analytics upload, learner-data sync, account requirement or microphone request is introduced by visual blocks.
- Use original or appropriately licensed visual/media assets. Do not introduce unlicensed tablature, scores, lyrics or recordings.

References: [WCAG 2.2](https://www.w3.org/TR/wcag22/) · [Chart.js accessibility](https://www.chartjs.org/docs/latest/general/accessibility.html) · [ECharts ARIA](https://echarts.apache.org/handbook/en/best-practices/aria/).

## 9. Evaluation plan

Measure learning, not interaction volume.

| Outcome | Example measure |
|---|---|
| Immediate understanding | Correct identification after guided visual |
| Unaided recall | Correct response after hints/diagram are hidden |
| Retention | Same skill rechecked after a delay |
| Transfer | Correct use on an unfamiliar chord, fretboard position or rhythm |
| Playing accuracy | Clean chord changes / attempts at stated tempo |
| Timing | Median absolute onset error and early/late distribution |
| Usability | Completion, confusion, retries and perceived effort |
| Accessibility | Keyboard completion, screen-reader access, zoom/reflow and reduced-motion success |
| Performance | Bundle delta, LCP, CLS and interaction latency |

Compare visual-assisted and text/diagram baselines with similar practice time and material. Report sample size and limitations. A preference rating, faster cued attempt or longer session is not sufficient proof of learning.

Do not upload learner telemetry. Evaluation can use local test fixtures and consented, documented learner sessions under the existing manual-acceptance protocol.

## 10. Delivery sequence

### P0 — reusable fundamentals

1. Confirm lesson schema, renderer entry point and validator extension.
2. Extract reusable fretboard and chord diagram renderers from existing route implementations without changing domain semantics.
3. Implement a typed lesson visual registry and safe static/text fallback.
4. Implement a rhythm grid with static beat labels first; add audio playhead only after timing verification.
5. Add Year 1 visual blocks to lessons whose existing authored objectives require them.
6. Add schema, domain, keyboard, accessibility and browser regression tests.

### P1 — guided practice and theory

- Scale/interval/harmony maps using existing `harmony.ts`.
- Chord transition preview and recall mode.
- Audio-synchronised rhythm and tuner/ear-training feedback.
- Evidence charts with source-record drill-down and clear sample context.

### P2 — rich media and adaptive presentation

- Rights-cleared technique images or short clips only where a diagram is insufficient.
- Optional visual density and learner-controlled guidance.
- Camera/3D/AR only after user research identifies a specific unmet need.

## 11. Acceptance gates

- No duplicate fretboard/chord/harmony calculation logic.
- No change to stable curriculum or skill identifiers.
- All visual blocks validate and render in both themes.
- Text alternatives and table equivalents are tested.
- Keyboard-only, screen-reader, 200% zoom, narrow viewport and reduced-motion paths pass applicable browser checks.
- Audio timing is measured; unsupported or unreliable states are explicit.
- Practice activity, assessment evidence and demonstrated skill mastery remain separate.
- No privacy, offline, auth, production or deployment boundary changes.
- Exact-head CI passes the complete required verification matrix before merge.

## 12. References

- Fretlight guitar learning study (2014): https://doi.org/10.3389/fpsyg.2014.00471
- *guitARhero* (2023): https://www.computer.org/csdl/journal/tg/2023/11/10268399/1QQ9ofPVbIA
- Pauwels et al. chord visualisation pilot (2018): http://annaxambo.me/pub/Pauwels_et_al_2018_Exploring_real-time_visualisations.pdf
- Colley et al. virtual conductor study (2018): https://doi.org/10.1016/j.actpsy.2018.09.014
- Sadakata et al. visual feedback for rhythm imitation (2008): https://doi.org/10.1080/09298210802322401
- Learning monitoring tools meta-analysis (2023): https://doi.org/10.1007/s10648-023-09718-4
- Heer and Bostock, graphical perception (2010): https://hci.stanford.edu/publications/2010/crowd-perception/heer-chi2010.pdf
- Spatial contiguity meta-analysis: https://doi.org/10.1007/s10648-018-9435-9
- Web Audio API: https://www.w3.org/TR/webaudio-1.0/
- WCAG 2.2: https://www.w3.org/TR/wcag22/
- Chart.js accessibility: https://www.chartjs.org/docs/latest/general/accessibility.html
- Apache ECharts ARIA: https://echarts.apache.org/handbook/en/best-practices/aria/
