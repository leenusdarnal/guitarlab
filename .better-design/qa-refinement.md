# GuitarLab UI/UX refinement specification

**Date:** 2 January 2027  
**Authority:** `docs/DESIGN_DIRECTION.md`, `docs/BRAND_IDENTITY.md`, `src/app.css`, `docs/ENGINEERING_QUALITY_TRACKER.md` Section 3.

## Responsive grid

| Viewport | Columns | Gutter | Inset | Usable width | Single-column width |
|---|---:|---:|---:|---:|---:|
| 390px phone | 4 | 16px | 16px | 358px | 77.5px |
| 768px tablet | 8 | 20px | 24px | 720px | 72.5px |
| 1280px laptop | 12 | 24px | 32px | 1216px | 79.33px |
| 1440px desktop | 12 | 24px | centred 1280px cap | 1280px | 84.67px |

At desktop 1440px, the 1280px content area is centred, leaving 80px outer gutters. This is the governing layout rule; do not combine it with the inconsistent 48px note in earlier draft material.

### CSS grid foundation

```css
:root {
  --gl-space-1: 4px;
  --gl-space-2: 8px;
  --gl-space-3: 12px;
  --gl-space-4: 16px;
  --gl-space-5: 24px;
  --gl-space-6: 32px;
  --gl-space-7: 40px;
  --gl-space-8: 48px;
  --gl-space-9: 64px;
}

.gl-page {
  width: min(100% - 32px, 1280px);
  margin-inline: auto;
}

.gl-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

@media (min-width: 768px) {
  .gl-page { width: min(100% - 48px, 1280px); }
  .gl-grid { grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 20px; }
}

@media (min-width: 1280px) {
  .gl-page { width: min(100% - 64px, 1280px); }
  .gl-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; }
}

.gl-span-12 { grid-column: 1 / -1; }
@media (min-width: 768px) {
  .gl-span-6 { grid-column: span 6; }
  .gl-span-4 { grid-column: span 4; }
}
@media (min-width: 1280px) {
  .gl-span-6 { grid-column: span 6; }
  .gl-span-4 { grid-column: span 4; }
  .gl-span-8 { grid-column: span 8; }
  .gl-span-3 { grid-column: span 3; }
}
```

## Page-specific composition

- **Today:** one focal region: next lesson. One primary Start/Continue link. Practice-plan choices are secondary and adjacent. On phone, next lesson comes first; no explanatory subtitle under the page title.
- **Learn:** filter/search above results, never separated from the list; persistent selected filters and stable order; a clear no-results recovery.
- **Lesson reader:** 640–720px reading measure; desktop outline and content, collapsed outline on phone; actual lesson instruction, instrument example, checkpoint and explicit progress state.
- **Practice Studio:** active practice surface first; timer reads active-session elapsed time; Pause/Resume/Finish stays reachable; correction, notes and analytics remain secondary.
- **Tools:** dedicated layouts for tuner, metronome, fretboard and chords, each with task-specific interaction and text alternative; avoid reusing a generic content card for tool operation.
- **Progress:** separate practice activity, lesson completion and skill evidence. Do not imply mastery from duration or completion.
- **Onboarding / account / data:** visible labels, privacy/local-storage explanation adjacent to choices, recoverable errors and confirmation for irreversible reset.
- **Instructor / Control:** distinct role-aware shell, queue/detail relation, explicit revisions and permissions; deny unauthorized operations with useful recovery text.

## Component contracts

| Component | Sizes | States and behaviour |
|---|---|---|
| Primary action | 44–48px height, 44px min hit target, 10px radius | default, hover, active, focus-visible, disabled, loading; one primary action per view |
| Secondary action | 44px height | quiet surface and visible border; never visually compete with primary |
| Form field | 44px min height, 16px text, 6px radius | visible label, help/error association, focus, disabled, invalid, autofill |
| Navigation item | ≥44px height; phone tab target ≥44×44 | selected state uses label/weight/indicator plus aria-current; all item area clickable |
| Surface/panel | 16–24px internal spacing, 14px radius | use for meaningful groups only; no nested panels for decoration |
| Status/alert | 16px body, icon + text | role=status for async update, role=alert for blocking error; keep action beside affected item |
| Dialog/popover | labelled title, 16px body | Escape closes non-destructive overlays; focus returns to trigger; proper modal focus management |
| Practice transport | 48–56px targets | labelled Pause/Resume/Finish, keyboard support, explicit state; no rapid announcements |
| Tuner readout | 16px minimum, large stable note | do not announce frequency stream; announce stable note/state changes only |

## Accessibility checks

UI Design tool checked the supplied sample inputs: 15/15 passed, score 100/100. Contrast ratios: dark main text 16.86:1; dark muted 8.14:1; dark primary-action ink 8.82:1; dark control border 4.80:1; light main text 14.01:1; light muted 5.71:1; light action 6.48:1; light UI border 4.98:1. All sampled controls met 44px comfortable target height; body sample is 16px.

This is a sample-input result, not rendered page compliance. Still required: keyboard-only, VoiceOver, TalkBack, 200% zoom, dark/light computed styles, real device hitbox and safe-area tests, motion reduction and error/empty/restricted states.

## Product-specific states

- Microphone: explain why it is needed just before request; allow Not now; recover cleanly from denial; never imply upload when processing stays local.
- Local storage: explain current device storage, backup and restore limits clearly. Sign-in is optional.
- Practice: distinguish elapsed clock time and actively tracked practice time; browser visibility and idle suspension must not overstate practice evidence.
- Curriculum: lesson opened, lesson completed and skill demonstrated are distinct states. Keep stable lesson/skill IDs.
- Review/control: draft, approved, published and permission states must remain explicit; no implication that an automated design check approves curriculum content.

## QA matrix

Capture at 320, 360, 390, 768, 1280 and 1440 widths; include desktop 1280×720 and 200% zoom. Test dark/light and reduced motion. For each route capture populated, empty, loading, error, offline and restricted states where applicable. Test the five core tasks from the canonical tracker with representative learners. Record device/browser, commit SHA and exact evidence; do not promote a source review or token check to manual verification.
