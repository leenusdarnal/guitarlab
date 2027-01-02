<script lang="ts">
  import { getStandardTuningVisualRows, QUARTER_NOTE_BEATS } from '../domain/music/visual-learning';

  const strings = getStandardTuningVisualRows();
  let showPitchNames = $state(true);
</script>

<section class="visual-learning" aria-labelledby="visual-learning-title">
  <div class="visual-header">
    <span class="eyebrow">VISUAL GUIDE · STANDARD TUNING</span>
    <h3 id="visual-learning-title">Six strings, six open notes</h3>
    <p>Read from the thickest string at the bottom to the thinnest string at the top. String 1 is the high E; string 6 is the low E.</p>
  </div>

  <div class="visual-controls">
    <p>Study the notes, then hide the labels and try to recall each pitch before revealing the answers.</p>
    <button
      type="button"
      class="pitch-toggle"
      aria-label="Toggle pitch names"
      aria-pressed={showPitchNames}
      onclick={() => (showPitchNames = !showPitchNames)}
    >
      {showPitchNames ? 'Hide pitch names' : 'Reveal pitch names'}
    </button>
  </div>

  <div
    class="string-map"
    role="img"
    aria-label={showPitchNames
      ? 'Standard guitar tuning, from top to bottom: string 1 E4, string 2 B3, string 3 G3, string 4 D3, string 5 A2, string 6 E2.'
      : 'Standard guitar tuning with pitch labels hidden for active recall. String numbers remain visible from 1 to 6.'}
  >
    {#each strings as string (string.stringNumber)}
      <div class="string-row">
        <span class="string-number">S{string.stringNumber}</span>
        <span class="string-line" aria-hidden="true"></span>
        <strong>{showPitchNames ? string.pitch : '?'}</strong>
        <span class="string-direction">{string.stringNumber === 1 ? 'Thinnest' : string.stringNumber === 6 ? 'Thickest' : ''}</span>
      </div>
    {/each}
  </div>

  <p class="visual-caption">String numbers run 1–6 from thinnest to thickest. Pitch names are often recited from string 6 to string 1: E–A–D–G–B–E.</p>

  <div class="rhythm-guide" aria-labelledby="rhythm-title">
    <span class="eyebrow">QUARTER-NOTE PULSE</span>
    <h4 id="rhythm-title">Four even beats on each string</h4>
    <ol class="beat-grid">
      {#each QUARTER_NOTE_BEATS as beat (beat)}
        <li>
          <span class="beat-dot" aria-hidden="true"></span>
          <strong>{beat}</strong>
          <span>one beat</span>
        </li>
      {/each}
    </ol>
    <p>Count 1–2–3–4 and play one open-string note on each count. Then move to the next string.</p>
  </div>
</section>

<style>
  .visual-learning{display:grid;gap:18px;margin:18px 0;padding:clamp(16px,3vw,24px);border:1px solid var(--border);border-radius:14px;background:var(--surface);color:var(--text)}
  .visual-header h3,.rhythm-guide h4{font:500 21px/1.25 Georgia,serif;margin:7px 0}
  .visual-header p,.visual-caption,.rhythm-guide p{max-width:65ch;margin:0;color:var(--muted);font-size:var(--font-size-body);line-height:var(--line-height-body)}
  .eyebrow{font-size:var(--font-size-metadata);font-weight:800;letter-spacing:1px;color:var(--muted)}
  .visual-controls{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
  .visual-controls p{flex:1 1 260px;margin:0;color:var(--muted);font-size:var(--font-size-supporting);line-height:var(--line-height-body)}
  .pitch-toggle{min-height:44px;padding:8px 14px;border:1px solid var(--control-border);border-radius:var(--radius-control);background:var(--surface-raised);color:var(--text);font:inherit;font-size:var(--font-size-supporting);font-weight:700;cursor:pointer}
  .pitch-toggle:hover{border-color:var(--primary)}
  .pitch-toggle:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
  .string-map{display:grid;gap:8px;padding:14px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface-raised)}
  .string-row{display:grid;grid-template-columns:42px minmax(50px,1fr) 48px minmax(64px,auto);gap:10px;align-items:center;min-height:34px}
  .string-number{font-size:var(--font-size-supporting);font-weight:750;color:var(--muted)}
  .string-line{height:2px;background:var(--border-strong);border-radius:99px}
  .string-row:nth-child(1) .string-line{height:1px}
  .string-row:nth-child(6) .string-line{height:4px}
  .string-row strong{font-variant-numeric:tabular-nums;font-size:var(--font-size-body);color:var(--primary)}
  .string-direction{font-size:var(--font-size-metadata);color:var(--muted);text-align:right}
  .rhythm-guide{display:grid;gap:10px;padding-top:6px}
  .beat-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;list-style:none;padding:0;margin:0}
  .beat-grid li{display:grid;justify-items:center;gap:5px;padding:12px 6px;border:1px solid var(--border);border-radius:10px;background:var(--surface-raised);text-align:center}
  .beat-grid strong{font-size:var(--font-size-body);font-variant-numeric:tabular-nums}
  .beat-grid li>span:last-child{font-size:var(--font-size-metadata);color:var(--muted)}
  .beat-dot{width:14px;height:14px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 4px color-mix(in srgb,var(--primary) 15%,transparent)}
  @media(max-width:480px){.string-row{grid-template-columns:34px minmax(28px,1fr) 42px minmax(54px,auto);gap:7px}.string-map{padding-inline:9px}.beat-grid{gap:6px}}
  @media(prefers-reduced-motion:reduce){.visual-learning *{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
</style>
