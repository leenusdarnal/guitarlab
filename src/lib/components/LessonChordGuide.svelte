<script lang="ts">
  import ChordDiagram from './ChordDiagram.svelte';
  import { getLessonOpenChords } from '../domain/music/visual-learning';
  import type { GuitarHandedness } from '../domain/music/fretboard';

  let {
    lessonId,
    handedness = 'right'
  }: {
    lessonId: string;
    handedness?: GuitarHandedness;
  } = $props();

  const chords = $derived(getLessonOpenChords(lessonId));
  let showChordNames = $state(true);
</script>

{#if chords.length > 0}
  <section class="lesson-chord-guide" aria-labelledby="lesson-chord-guide-title">
    <div class="guide-heading">
      <span class="guide-eyebrow">VISUAL GUIDE · OPEN CHORDS</span>
      <h3 id="lesson-chord-guide-title">See the shape. Check each string.</h3>
      <p>Read each box {handedness === 'left' ? 'from the high e string on the left to the low E string on the right.' : 'from the low E string on the left to the high e string on the right.'} Dots show where to fret; the number inside each dot identifies the finger.</p>
    </div>

    <div class="recall-controls">
      <p>Study the shapes, then hide the chord names and try to recall each one before revealing the answers.</p>
      <button
        type="button"
        class="chord-recall-toggle"
        aria-pressed={showChordNames}
        onclick={() => (showChordNames = !showChordNames)}
      >
        {showChordNames ? 'Hide chord names' : 'Reveal chord names'}
      </button>
    </div>

    <div class="lesson-chord-grid">
      {#each chords as chord (chord.id)}
        <article class="lesson-chord-card" data-chord-id={chord.id}>
          <div class="lesson-chord-card-heading">
            <span>{showChordNames ? chord.quality.toUpperCase() : 'CHORD RECALL'}</span>
            <h4>{showChordNames ? chord.name : 'Name this chord'}</h4>
          </div>
          <p>{showChordNames
            ? chord.description
            : 'Use the string positions and finger numbers to identify the shape before revealing the answer.'}</p>
          <ChordDiagram chord={chord} handedness={handedness} revealChordName={showChordNames} />
        </article>
      {/each}
    </div>

    <div class="chord-guide-legend">
      <p><strong>○</strong> open string · <strong>×</strong> do not play · <strong>dot + number</strong> fret and finger</p>
      <p>Pick each intended string separately before strumming. This optional recall guide is practice only; it does not change lesson completion or skill mastery.</p>
    </div>
  </section>
{/if}

<style>
  .lesson-chord-guide {
    display: grid;
    gap: 16px;
    margin: 22px 0;
    padding: clamp(16px, 3vw, 22px);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .guide-heading { display: grid; gap: 7px; }
  .guide-eyebrow { color: var(--muted); font-size: var(--font-size-metadata); font-weight: 800; letter-spacing: 1px; }
  .guide-heading h3 { margin: 0; font: 500 var(--font-size-panel-title) / var(--line-height-heading) Georgia, serif; }
  .guide-heading p,
  .recall-controls p,
  .lesson-chord-card > p,
  .chord-guide-legend p {
    margin: 0;
    color: var(--muted);
    font-size: var(--font-size-supporting);
    line-height: var(--line-height-body);
  }
  .recall-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }
  .recall-controls p { flex: 1 1 260px; }
  .chord-recall-toggle {
    min-height: 44px;
    padding: 8px 14px;
    border: 1px solid var(--control-border);
    border-radius: var(--radius-control);
    background: var(--surface-raised);
    color: var(--text);
    font: inherit;
    font-size: var(--font-size-supporting);
    font-weight: 700;
    cursor: pointer;
  }
  .chord-recall-toggle:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
  .lesson-chord-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
    gap: 12px;
  }
  .lesson-chord-card {
    min-width: 0;
    display: grid;
    align-content: start;
    gap: 8px;
    padding: 14px 10px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface-raised);
  }
  .lesson-chord-card-heading { display: grid; gap: 3px; }
  .lesson-chord-card-heading span { color: var(--muted); font-size: var(--font-size-metadata); font-weight: 800; letter-spacing: .8px; }
  .lesson-chord-card h4 { margin: 0; font: 500 24px / 1.2 Georgia, serif; color: var(--text); }
  .chord-guide-legend { display: grid; gap: 6px; padding-top: 12px; border-top: 1px solid var(--border); }
  .chord-guide-legend strong { color: var(--text); }
  @media (max-width: 540px) {
    .lesson-chord-guide { padding: 14px; }
    .lesson-chord-card { padding: 12px 8px; }
  }
</style>
