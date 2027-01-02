<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import Icon from '../../../lib/components/Icon.svelte';
  import ChordDiagram from '../../../lib/components/ChordDiagram.svelte';
  import {
    createChordTransitionObservation,
    getCleanChangeRate,
    OPEN_CHORDS
  } from '../../../lib/domain/music/chords';
  import { loadActiveLearnerProfile } from '../../../lib/storage/indexeddb';

  let selectedChordId = $state(OPEN_CHORDS[0].id);
  let handedness = $state<'right' | 'left'>('right');
  let cleanChanges = $state('0');
  let totalAttempts = $state('0');
  let elapsedSeconds = $state('0');
  let profileStatus = $state('');
  let fromChordId = $state('c-major');
  let toChordId = $state('g-major');
  let drillTarget = $state<'from' | 'to'>('from');
  let drillActive = $state(false);
  let drillStartedAt: number | null = null;
  let drillTimer: ReturnType<typeof setInterval> | null = null;

  const fromChord = $derived(
    OPEN_CHORDS.find((chord) => chord.id === fromChordId) ?? OPEN_CHORDS[0]
  );
  const toChord = $derived(
    OPEN_CHORDS.find((chord) => chord.id === toChordId) ?? OPEN_CHORDS[1]
  );
  const nextDrillChord = $derived(drillTarget === 'from' ? fromChord : toChord);

  const selectedChord = $derived(
    OPEN_CHORDS.find((chord) => chord.id === selectedChordId) ?? OPEN_CHORDS[0]
  );
  const cleanChangeObservation = $derived.by(() => {
    // Svelte coerces values from type="number" inputs to numbers. Normalize
    // before trimming so editing one field cannot break the derived view.
    const cleanChangesValue = String(cleanChanges ?? '').trim();
    const totalAttemptsValue = String(totalAttempts ?? '').trim();
    const elapsedSecondsValue = String(elapsedSeconds ?? '').trim();
    if (
      cleanChangesValue === '' ||
      totalAttemptsValue === '' ||
      elapsedSecondsValue === ''
    ) {
      return null;
    }
    try {
      return createChordTransitionObservation({
        cleanChanges: Number(cleanChangesValue),
        totalAttempts: Number(totalAttemptsValue),
        elapsedSeconds: Number(elapsedSecondsValue)
      });
    } catch {
      return null;
    }
  });
  const cleanChangeRate = $derived(
    cleanChangeObservation ? getCleanChangeRate(cleanChangeObservation) : null
  );

  onMount(() => {
    let active = true;
    void loadActiveLearnerProfile()
      .then((profile) => {
        if (!active) return;
        if (profile.preferences.handedness === 'left') {
          handedness = 'left';
        }
      })
      .catch(() => {
        if (active) {
          profileStatus =
            'Saved hand preference is unavailable. The chord library remains usable in right-handed view.';
        }
      });
    return () => {
      active = false;
    };
  });


  function startDrill() {
    if (fromChordId === toChordId) return;
    if (drillTimer !== null) clearInterval(drillTimer);
    cleanChanges = '0';
    totalAttempts = '0';
    elapsedSeconds = '0';
    drillTarget = 'from';
    selectedChordId = fromChordId;
    drillStartedAt = Date.now();
    drillActive = true;
    drillTimer = setInterval(() => {
      if (drillStartedAt !== null) {
        elapsedSeconds = String(Math.floor((Date.now() - drillStartedAt) / 1000));
      }
    }, 250);
  }

  function recordChange(clean: boolean) {
    if (!drillActive) return;
    totalAttempts = String(Number(totalAttempts) + 1);
    if (clean) cleanChanges = String(Number(cleanChanges) + 1);
    drillTarget = drillTarget === 'from' ? 'to' : 'from';
    selectedChordId = drillTarget === 'from' ? fromChordId : toChordId;
  }

  function finishDrill() {
    if (drillStartedAt !== null) {
      elapsedSeconds = String(Math.floor((Date.now() - drillStartedAt) / 1000));
    }
    if (drillTimer !== null) {
      clearInterval(drillTimer);
      drillTimer = null;
    }
    drillStartedAt = null;
    drillActive = false;
  }

  onDestroy(() => {
    if (drillTimer !== null) clearInterval(drillTimer);
  });

</script>

<svelte:head>
  <title>Chord library — GuitarLab</title>
  <meta
    name="description"
    content="Explore beginner-friendly open guitar chords and keep clean chord changes separate from elapsed practice time."
  />
</svelte:head>

<main id="main-content" tabindex="-1" class="chords-page">
  <a class="back-link tool-page-back-link" href={resolve('/tools')}><Icon name="arrow-left" size={14} /> Tools</a>

  <header class="page-heading tool-page-heading">
    <div class="tool-page-eyebrow">THE PRACTICE WORKBENCH · HARMONY</div>
    <h1>Chord library.</h1>
    <p>
      Explore foundational open-position shapes. Every string is labelled as open,
      muted or fretted, and the diagram follows the handedness saved to your
      learner profile.
    </p>
  </header>

  <section class="tool-page-panel" aria-labelledby="library-title">
    <div class="section-heading">
      <div>
        <div class="tool-page-eyebrow">OPEN CHORDS</div>
        <h2 id="library-title">Choose a shape.</h2>
      </div>
      <label class="field">
        <span>Chord</span>
        <select bind:value={selectedChordId} aria-label="Choose an open chord">
          {#each OPEN_CHORDS as chord (chord.id)}
            <option value={chord.id}>{chord.name} · {chord.quality}</option>
          {/each}
        </select>
      </label>
    </div>

    <div class="chord-summary">
      <div>
        <span class="tool-page-eyebrow">{selectedChord.quality.toUpperCase()}</span>
        <h3>{selectedChord.name}</h3>
      </div>
      <p>{selectedChord.description}</p>
    </div>

    <ChordDiagram chord={selectedChord} handedness={handedness} />

    <div class="diagram-legend" aria-label="Chord diagram legend">
      <span><i class="open-key">○</i> Open string</span>
      <span><i class="muted-key">×</i> Muted string</span>
      <span><i class="finger-key">1</i> Finger number</span>
      <span class="handedness">{handedness === 'left' ? 'Left-handed' : 'Right-handed'} view</span>
    </div>
    {#if profileStatus}
      <p class="profile-status" role="status">{profileStatus}</p>
    {/if}
  </section>

  <section class="tool-page-panel drill-panel" aria-labelledby="drill-title">
    <div class="tool-page-eyebrow">CHORD-CHANGE DRILL</div>
    <h2 id="drill-title">Move between two shapes.</h2>
    <p class="section-description">
      Choose two different chords, start the drill, and alternate between the
      displayed target shapes. Record a clean change or one that needs correction.
    </p>
    <div class="drill-choices">
      <label class="field">
        <span>First chord</span>
        <select bind:value={fromChordId} disabled={drillActive} aria-label="First drill chord">
          {#each OPEN_CHORDS as chord (chord.id)}
            <option value={chord.id}>{chord.name} · {chord.quality}</option>
          {/each}
        </select>
      </label>
      <label class="field">
        <span>Second chord</span>
        <select bind:value={toChordId} disabled={drillActive} aria-label="Second drill chord">
          {#each OPEN_CHORDS as chord (chord.id)}
            <option value={chord.id}>{chord.name} · {chord.quality}</option>
          {/each}
        </select>
      </label>
    </div>
    {#if fromChordId === toChordId}
      <p class="input-error" role="alert">Choose two different chords for a transition drill.</p>
    {/if}
    <div class="drill-target" aria-live="polite">
      <span>{drillActive ? 'NEXT CHORD TO PLAY' : 'READY WHEN YOU ARE'}</span>
      <strong>{drillActive ? nextDrillChord.name : `${fromChord.name} → ${toChord.name}`}</strong>
      <p>{drillActive ? nextDrillChord.description : 'The target alternates after each recorded attempt.'}</p>
    </div>
    <div class="drill-actions">
      {#if drillActive}
        <button type="button" class="secondary-button" onclick={() => recordChange(true)}>
          Record clean change
        </button>
        <button type="button" class="secondary-button" onclick={() => recordChange(false)}>
          Record correction needed
        </button>
        <button type="button" class="finish-button" onclick={finishDrill}>
          Finish drill
        </button>
      {:else}
        <button
          type="button"
          class="primary-button"
          onclick={startDrill}
          disabled={fromChordId === toChordId}
        >
          Start / reset drill
        </button>
      {/if}
    </div>
  </section>

  <section class="tool-page-panel observation-panel" aria-labelledby="observation-title">
    <div class="tool-page-eyebrow">PRACTICE EVIDENCE</div>
    <h2 id="observation-title">Chord-change observation.</h2>
    <p class="section-description">
      Record clean changes and elapsed time separately. GuitarLab does not
      turn speed into a proxy for accuracy.
    </p>
    <div class="observation-fields">
      <label class="field">
        <span>Clean changes</span>
        <input type="number" min="0" max="10000" step="1" bind:value={cleanChanges} disabled={drillActive} />
      </label>
      <label class="field">
        <span>Total attempts</span>
        <input type="number" min="0" max="10000" step="1" bind:value={totalAttempts} disabled={drillActive} />
      </label>
      <label class="field">
        <span>Elapsed seconds</span>
        <input type="number" min="0" max="86400" step="1" bind:value={elapsedSeconds} disabled={drillActive} />
      </label>
    </div>
    {#if cleanChangeObservation}
      <div class="observation-result" role="status" aria-live="polite">
        <div>
          <span>Clean changes</span>
          <strong>{cleanChangeRate === null ? 'No attempts' : `${cleanChangeRate}%`}</strong>
        </div>
        <div>
          <span>Elapsed time</span>
          <strong>{cleanChangeObservation.elapsedSeconds}s</strong>
        </div>
        <p>
          {cleanChangeObservation.cleanChanges} clean of
          {cleanChangeObservation.totalAttempts} attempts
        </p>
      </div>
    {:else}
      <p class="input-error" role="alert">
        Enter whole-number values from zero to the limits shown. Clean changes
        cannot exceed total attempts.
      </p>
    {/if}
  </section>

  <p class="tool-page-privacy-note">
    These observations remain on this page and are not saved as learner
    mastery or uploaded practice evidence.
  </p>
</main>

<style>
  .chords-page {
    width: min(100% - 32px, 960px);
    margin: 0 auto;
    padding: 30px 0 64px;
    color: var(--text);
  }
h1 {
    margin: 10px 0;
    font: 500 clamp(34px, 5vw, 54px) / 1.08 Georgia, serif;
    letter-spacing: -1.5px;
  }
  .tool-page-heading p,
  .section-description {
    color: var(--muted);
    font-size: 12px;
    line-height: 1.7;
  }
.section-heading {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 14px;
    margin-bottom: 20px;
  }
  h2 {
    margin: 6px 0 0;
    font: 500 22px / 1.2 Georgia, serif;
  }
  .field {
    display: grid;
    gap: 7px;
    min-width: 0;
    color: var(--muted);
    font-size: 10px;
    font-weight: 700;
  }
  .field input,
  .field select {
    width: 100%;
    min-height: 44px;
    padding: 8px 10px;
    border: 1px solid var(--border);
    border-radius: 9px;
    background: var(--surface-raised);
    color: var(--text);
    font-size: 12px;
  }
  .section-heading > .field {
    width: min(220px, 45%);
  }
  .chord-summary {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: 20px;
    padding: 16px;
    border: 1px solid var(--border);
    border-radius: 11px;
    background: var(--surface-raised);
  }
  .chord-summary h3 {
    margin: 7px 0 0;
    font: 500 34px / 1 Georgia, serif;
  }
  .chord-summary p {
    max-width: 520px;
    margin: 0;
    color: var(--muted);
    font-size: 11px;
    line-height: 1.7;
  }
  .diagram-legend {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px 18px;
    padding-top: 14px;
    border-top: 1px solid var(--border);
    color: var(--muted);
    font-size: 10px;
  }
  .diagram-legend i {
    margin-right: 3px;
    font-style: normal;
    font-weight: 850;
  }
  .open-key {
    color: var(--success);
  }
  .muted-key {
    color: var(--danger);
  }
  .finger-key {
    display: inline-grid;
    width: 17px;
    height: 17px;
    place-items: center;
    border-radius: 50%;
    background: var(--primary);
    color: var(--primary-ink);
  }
  .handedness {
    color: var(--text);
  }
  .profile-status {
    margin: 12px 0 0;
    color: var(--muted);
    font-size: 10px;
  }
  .drill-panel h2 {
    margin-bottom: 6px;
  }
  .drill-choices {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin: 18px 0;
  }
  .drill-target {
    display: grid;
    gap: 7px;
    padding: 16px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface-raised);
  }
  .drill-target > span {
    color: var(--muted);
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 1px;
  }
  .drill-target strong {
    font: 500 28px / 1 Georgia, serif;
  }
  .drill-target p {
    margin: 0;
    color: var(--muted);
    font-size: 10px;
    line-height: 1.5;
  }
  .drill-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 9px;
    margin-top: 14px;
  }
  .primary-button,
  .secondary-button,
  .drill-actions button { min-height: 48px; padding-inline: 13px; }
  .finish-button {
    min-height: 40px;
    padding: 9px 12px;
    border: 1px solid var(--border);
    border-radius: 9px;
    font-size: 10px;
    font-weight: 750;
    cursor: pointer;
  }
  .primary-button {
    border-color: var(--primary);
    background: var(--primary);
    color: var(--primary-ink);
  }
  .secondary-button,
  .finish-button {
    background: var(--surface-raised);
    color: var(--text);
  }
  .finish-button {
    min-height: 48px;
    color: var(--muted);
  }
  button:disabled,
  input:disabled,
  select:disabled {
    cursor: not-allowed;
    opacity: 0.65;
  }
  .observation-panel h2 {
    margin-bottom: 6px;
  }
  .section-description {
    max-width: 650px;
    margin: 0;
  }
  .observation-fields {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    margin: 18px 0;
  }
  .observation-result {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 20px;
    padding: 14px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface-raised);
  }
  .observation-result div {
    display: grid;
    gap: 5px;
  }
  .observation-result span {
    color: var(--muted);
    font-size: 10px;
  }
  .observation-result strong {
    font: 500 24px / 1 Georgia, serif;
  }
  .observation-result p {
    grid-column: 1 / -1;
    margin: 0;
    color: var(--muted);
    font-size: 10px;
  }
  .input-error {
    margin: 0;
    color: var(--danger);
    font-size: 11px;
  }
a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 2px;
  }
  @media (max-width: 640px) {
    .chords-page {
      padding-top: 22px;
    }
    .section-heading,
    .chord-summary {
      align-items: stretch;
      flex-direction: column;
    }
    .section-heading > .field {
      width: 100%;
    }
    .chord-summary {
      gap: 10px;
    }
    .observation-fields,
    .drill-choices {
      grid-template-columns: 1fr;
    }
    .drill-actions > button {
      flex: 1 1 100%;
    }
  }

  .tool-page-heading p,
  .section-description {
    font-size: var(--font-size-body);
    line-height: var(--line-height-body);
  }

  .profile-status,
  .observation-fields,
  .drill-actions button {
    font-size: var(--font-size-supporting);
    line-height: var(--line-height-body);
  }

  .field,
  .field label {
    font-size: var(--font-size-supporting);
  }

  .primary-button,
  .secondary-button,
  .finish-button,
  .drill-actions button {
    min-height: 44px;
    font-size: var(--font-size-supporting);
  }

  /* UI tool ergonomics pass — 22 Nov 2026 */

  .chord-summary p,
  .drill-target p,
  .observation-result p,
  .input-error {
    font-size: var(--font-size-supporting);
    line-height: var(--line-height-body);
  }

  .diagram-legend,
  .drill-target > span,
  .observation-result span {
    font-size: var(--font-size-metadata);
    line-height: 1.4;
  }
</style>
