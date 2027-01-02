<script lang="ts">
  import type { ChordDefinition, ChordString } from '../domain/music/chords';
  import type { GuitarHandedness } from '../domain/music/fretboard';
  import { SvelteMap } from 'svelte/reactivity';

  let {
    chord,
    handedness = 'right',
    revealChordName = true
  }: {
    chord: ChordDefinition;
    handedness?: GuitarHandedness;
    revealChordName?: boolean;
  } = $props();

  const displayStrings = $derived(
    handedness === 'left' ? [...chord.strings].reverse() : [...chord.strings]
  );
  const chordBarres = $derived.by(() => {
    const groups = new SvelteMap<string, { fret: number; finger: number; indexes: number[] }>();
    displayStrings.forEach((string, index) => {
      if (string.state !== 'fretted') return;
      const key = `${string.fret}:${string.finger}`;
      const group = groups.get(key) ?? {
        fret: string.fret,
        finger: string.finger,
        indexes: []
      };
      group.indexes.push(index);
      groups.set(key, group);
    });
    return [...groups.values()].filter(
      (barre) =>
        barre.indexes.length > 1 &&
        Math.max(...barre.indexes) - Math.min(...barre.indexes) + 1 === barre.indexes.length
    );
  });

  function stringDescription(string: ChordString): string {
    if (string.state === 'muted') return 'muted';
    if (string.state === 'open') return 'open';
    return `fret ${string.fret}, finger ${string.finger}`;
  }

  function stringName(stringNumber: number): string {
    return ['e', 'B', 'G', 'D', 'A', 'E'][stringNumber - 1];
  }

  function isBarrePosition(string: ChordString): boolean {
    if (string.state !== 'fretted') return false;
    const index = displayStrings.findIndex(
      (candidate) => candidate.stringNumber === string.stringNumber
    );
    return chordBarres.some(
      (barre) =>
        barre.fret === string.fret &&
        barre.finger === string.finger &&
        index >= Math.min(...barre.indexes) &&
        index <= Math.max(...barre.indexes)
    );
  }

  const description = $derived(
    `${revealChordName ? `${chord.name} chord` : 'Open-position chord shape'}, ${handedness}-handed chord box. ${displayStrings
      .map((string) => `string ${string.stringNumber}: ${stringDescription(string)}`)
      .join('; ')}.`
  );
</script>

<div class="chord-diagram" role="img" aria-label={description}>
  <svg class="chord-box" viewBox="0 0 240 230" aria-hidden="true" focusable="false">
    {#each displayStrings as string, index (string.stringNumber)}
      <line class="chord-svg-string" x1={44 + index * 32} x2={44 + index * 32} y1="36" y2="180" />
      <text class="chord-svg-string-name" x={44 + index * 32} y="215">{stringName(string.stringNumber)}</text>
      {#if string.state === 'muted'}
        <text class="chord-svg-status muted" x={44 + index * 32} y="22">×</text>
      {:else if string.state === 'open'}
        <text class="chord-svg-status open" x={44 + index * 32} y="22">○</text>
      {:else if string.state === 'fretted' && !isBarrePosition(string)}
        <circle class="chord-svg-finger" cx={44 + index * 32} cy={36 + (string.fret - 0.5) * 36} r="11" />
        <text class="chord-svg-finger-number" x={44 + index * 32} y={40 + (string.fret - 0.5) * 36}>{string.finger}</text>
      {/if}
    {/each}
    {#each Array.from({ length: 5 }, (_, index) => index) as fretLine (fretLine)}
      <line
        class:chord-nut={fretLine === 0}
        class="chord-svg-fret"
        x1="28"
        x2="220"
        y1={36 + fretLine * 36}
        y2={36 + fretLine * 36}
      />
      {#if fretLine > 0}
        <text class="chord-svg-fret-number" x="15" y={40 + (fretLine - 0.5) * 36}>{fretLine}</text>
      {/if}
    {/each}
    {#each chordBarres as barre (`${barre.fret}-${barre.finger}`)}
      <line
        class="chord-svg-barre"
        x1={44 + Math.min(...barre.indexes) * 32}
        x2={44 + Math.max(...barre.indexes) * 32}
        y1={36 + (barre.fret - 0.5) * 36}
        y2={36 + (barre.fret - 0.5) * 36}
      />
      <text
        class="chord-svg-finger-number"
        x={44 + Math.min(...barre.indexes) * 32}
        y={40 + (barre.fret - 0.5) * 36}
      >{barre.finger}</text>
    {/each}
  </svg>
</div>

<style>
  .chord-diagram {
    width: min(100%, 360px);
    margin: 10px auto 8px;
    padding: 12px 10px 8px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface-raised);
  }
  .chord-box { display: block; width: 100%; height: auto; overflow: visible; }
  .chord-svg-string { stroke: var(--text); stroke-width: 1.7; }
  .chord-svg-fret { stroke: var(--border-strong); stroke-width: 1.5; }
  .chord-svg-fret.chord-nut { stroke: var(--text); stroke-width: 5; }
  .chord-svg-fret-number { fill: var(--muted); font-size: 10px; text-anchor: middle; }
  .chord-svg-string-name { fill: var(--muted); font-size: 12px; font-weight: 800; text-anchor: middle; }
  .chord-svg-status { font-size: 21px; font-weight: 800; text-anchor: middle; }
  .chord-svg-status.open { fill: var(--success); }
  .chord-svg-status.muted { fill: var(--danger); }
  .chord-svg-finger { fill: var(--primary); stroke: var(--surface); stroke-width: 1.5; }
  .chord-svg-finger-number { fill: var(--primary-ink); font-size: 11px; font-weight: 850; text-anchor: middle; }
  .chord-svg-barre { stroke: var(--primary); stroke-width: 20; stroke-linecap: round; }
</style>
