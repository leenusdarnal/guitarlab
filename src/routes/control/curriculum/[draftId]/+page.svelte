<script lang="ts">
  import { resolve } from '$app/paths';
  import type { PageData, ActionData } from './$types';
  let { data, form }: { data: PageData; form: ActionData } = $props();
  let content = $state(JSON.stringify(data.draft.currentRevision?.content ?? {}, null, 2));
  $effect(() => { if (data.draft.currentRevision) content = JSON.stringify(data.draft.currentRevision.content, null, 2); });
</script>
<svelte:head><title>{data.draft.title} — Curriculum Editor — GuitarLab</title></svelte:head>
<section>
  <a class="back" href={resolve('/control/curriculum')}>← Draft library</a>
  <p class="eyebrow">CURRICULUM EDITOR · {data.draft.status.toUpperCase()}</p>
  <h1>{data.draft.title}</h1>
  <p class="intro">Editing creates a new immutable snapshot. Earlier revisions remain unchanged and can be restored as a new revision.</p>
  {#if form?.message}<p class:success={form && 'saved' in form && form.saved} class="notice" role="status">{form.message}</p>{/if}
  {#if form && 'issues' in form && form.issues}<ul class="error" role="alert">{#each form.issues as issue (issue)}<li>{issue}</li>{/each}</ul>{/if}
  <div class="editor-panel">
    <div class="editor-heading"><div><h2>Lesson JSON</h2><small>Current revision #{data.draft.currentRevision?.revisionNumber ?? '—'} · SHA-256 {data.draft.currentRevision?.contentSha256.slice(0, 12) ?? '—'}…</small></div><span class="status">Draft only</span></div>
    <form method="POST" action="?/save">
      <input type="hidden" name="expectedParentRevisionId" value={data.draft.currentRevisionId} />
      <label>Change summary<input name="changeSummary" maxlength="2000" required placeholder="Describe this revision" /></label>
      <label>Lesson content<textarea name="content" rows="28" bind:value={content} spellcheck="false" required></textarea></label>
      <button type="submit">Save new revision</button>
    </form>
  </div>
  <section class="history" aria-labelledby="history-heading">
    <h2 id="history-heading">Revision history</h2>
    <p>Snapshots are immutable. Restore creates a new revision based on the selected historical content.</p>
    {#each data.revisions as revision (revision.id)}
      <article class="revision">
        <div><strong>Revision {revision.revisionNumber}</strong><small>{new Date(revision.createdAt).toLocaleString()} · {revision.authorEmailSnapshot}</small><p>{revision.changeSummary}</p><code>{revision.contentSha256}</code></div>
        {#if revision.id !== data.draft.currentRevisionId}
          <form method="POST" action="?/restore"><input type="hidden" name="sourceRevisionId" value={revision.id} /><button class="secondary" type="submit">Restore as new revision</button></form>
        {:else}<span class="current">Current</span>{/if}
      </article>
    {/each}
  </section>
</section>
<style>
  .back{color:var(--muted);font-size:13px;font-weight:700}.eyebrow{margin:18px 0 8px;color:var(--primary);font-size:11px;font-weight:850;letter-spacing:.14em}h1{margin:0;font-size:clamp(28px,4vw,38px);letter-spacing:-.04em}.intro,.history>p{max-width:760px;color:var(--muted);font-size:13px;line-height:1.7}.notice{padding:12px 14px;border-left:3px solid var(--primary);background:var(--surface);font-size:13px}.notice.success{border-color:var(--success)}.error{color:var(--danger);font-size:12px}.editor-panel{margin-top:22px;padding:20px;border:1px solid var(--border);border-radius:var(--radius-panel);background:var(--surface)}.editor-heading{display:flex;justify-content:space-between;gap:12px;align-items:center}.editor-heading h2,.history h2{margin:0;font-size:21px}.editor-heading small{display:block;margin-top:5px;color:var(--muted);font-size:11px}.status,.current{color:var(--muted);font-size:11px;font-weight:750}.editor-panel form{display:grid;gap:14px;margin-top:18px}.editor-panel label{display:grid;gap:7px;font-size:13px;font-weight:750}.editor-panel input,.editor-panel textarea{width:100%;padding:11px 12px;border:1px solid var(--border);border-radius:9px;background:var(--bg);color:var(--text);font:inherit;font-size:13px}.editor-panel textarea{font-family:ui-monospace,SFMono-Regular,monospace;font-size:12px;line-height:1.55;resize:vertical}.editor-panel button,.secondary{justify-self:start;padding:10px 16px;border:0;border-radius:9px;background:var(--primary);color:var(--primary-ink);font-weight:800;cursor:pointer}.history{margin-top:32px}.revision{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:10px;padding:15px;border:1px solid var(--border);border-radius:12px;background:var(--surface)}.revision strong,.revision small{display:block}.revision small{margin-top:5px;color:var(--muted);font-size:11px}.revision p{margin:8px 0;color:var(--text);font-size:12px}.revision code{color:var(--muted);font-size:10px;overflow-wrap:anywhere}.secondary{white-space:nowrap;background:var(--surface-raised);color:var(--text);border:1px solid var(--border)}@media(max-width:640px){.revision{align-items:flex-start;flex-direction:column}.secondary{white-space:normal}}
</style>
