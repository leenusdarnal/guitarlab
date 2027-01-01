# GuitarLab design brief — Modern Music Studio

**Status:** Proposed full-site restyle, constrained by the accepted product design authority.
**Source of truth:** `docs/BRAND_IDENTITY.md`, `docs/DESIGN_DIRECTION.md`, `docs/IMPLEMENTATION_GUIDELINES.md`.
**Repository baseline reviewed:** `84c8cd95b70946c219aee82956d66f8a28c3cd97` (main, 2 January 2027).

## Direction

A focused instrument-learning studio, not a generic LMS, media catalogue, DAW, social network or AI chat wrapper. The visual signature comes from the guitar's physical geometry and practice notation: six-string/fretboard diagrams, note and chord names, a clear metronome pulse, and lesson checkpoints. These elements appear only where they carry the learner's actual task or curriculum content; no decorative fake data or generic analytics.

## Five product-specific design decisions

- **Object — six-string instrument map and practice notation.** The guitar's strings/frets, chord shapes, rhythm pulse and the lesson's actual checkpoint are meaningful learning objects. Use them as working visual content in instrument tools and lesson examples. Do not force a fretboard onto settings, account, repertoire or administration screens; the task's real list or form is the right content there.
- **Ground — graphite studio and warm paper.** Retain the approved dark `#101318` canvas and warm-paper `#F5F4F0` light theme, with raised graphite `#171C24` / white surfaces. This is the current brand authority, not an unapproved recolour. Avoid adding competing background palettes.
- **Colour — emerald action, teal support, brass detail only.** Use `#42D6A0` as dark-theme primary action (with `#06251B` ink), `#176B4B` as the light theme primary (with white ink), and `#58CDB1` / `#176B68` sparingly for support. Champagne gold `#E0BD78` is decorative instrument detailing only; never use it for warnings or routine buttons. Error/warning/success keep their semantic tokens.
- **Type — Inter/system sans for interface and readable instruction.** Retain the established Inter/system stack from `src/app.css`; do not introduce a remote font or an unrelated display face that conflicts with existing assets and loading policy. Use tabular numerals for BPM, elapsed time, dates and other changing/comparable figures. Body copy remains at least 16px; the lesson reading measure stays about 640–720px with line-height generous enough for practice instructions.
- **Line — one quiet, consistent construction.** Use 1px semantic borders, 10–14px control/panel radii already specified, 44–48px interactive controls and a 4px base spacing scale. Reserve the highest contrast border and focus ring for active/focus states; do not wrap every paragraph in a card.
- **Arrangement — role-aware workspace on desktop, five reachable destinations on mobile.** Desktop keeps a restrained learner navigation rail and a broad work canvas capped at 1280px. Mobile keeps Today, Learn, Practice, Tools and Progress as its five persistent destinations; secondary Songs, learner profile and data/backups remain in secondary navigation. Instructor and Control surfaces get distinct role-aware sections, never learner tabs or exposed admin actions.

## Layout and interaction rules

1. Lead every route with its job and one obvious primary action. Put the action beside the item it changes.
2. Keep Today focused on the current lesson and the real practice plan. Do not add ungrounded streaks, scores, leaderboards, or stat tiles.
3. Lessons use a clear outline, small actionable sections, an immediate instrument example and a checkpoint. Lesson completion, practice activity and demonstrated skill mastery remain separate facts.
4. Practice Studio prioritises the active playing task, with tuner/metronome shortcuts, state recovery, accurate active-time accounting and a discreet way to end a session.
5. Instrument tools favour large high-frequency touch targets, clear labels, visible running/stopped state, readable text alternatives and explicit microphone permission.
6. Account, onboarding and backups state clearly what remains on-device; no forced sign-in and no cloud sync implication.
7. Instructor and Control routes state their permission scope and release/CMS limits honestly. A production-backed capability must not be suggested where production storage is not connected.
8. All form fields remain visibly labelled; focus is high contrast; keyboard operation, Escape behaviour, reduced motion, 200% zoom, safe areas and mobile landscape must be tested.
9. Long labels and instructional copy wrap naturally. Do not truncate identifiers, dates, counts, lesson names or information the learner must compare. Empty, loading, error and restricted states provide a recovery action.
10. Avoid shadows, gradients and animation unless they establish meaningful hierarchy, feedback or orientation.

## Responsive grid

| Viewport | Grid | Gutter | Side inset | Content cap |
|---|---:|---:|---:|---:|
| 390px phone | 4 columns | 16px | 16px | fluid |
| 768px tablet | 8 columns | 20px | 24px | fluid |
| 1280px laptop | 12 columns | 24px | 32px | 1280px |
| 1440px desktop | 12 columns | 24px | 48px | 1280px |

Use 4, 8, 12, 16, 24, 32, 48 and 64px spacing. Main text lines should sit in a 45–75 character measure.

## Explicit exclusions

No curriculum rewrite or stable-ID changes, no learner-data migration, no cloud sync, no replacement of SvelteKit/Svelte 5, no third-party design-system rebrand, and no redesign that makes instructor/admin functionality available to a learner role.
