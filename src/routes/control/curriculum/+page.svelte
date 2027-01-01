<script lang="ts">
  import { resolve } from '$app/paths';
  import type { PageData, ActionData } from './$types';
  let { data, form }: { data: PageData; form: ActionData } = $props();
</script>
<svelte:head><title>Curriculum drafts — Control Panel — GuitarLab</title></svelte:head>
<section>
  <a class="back" href={resolve('/control')}>← Overview</a>
  <p class="eyebrow">CURRICULUM WORKSPACE</p>
  <h1>Draft library</h1>
  <p class="intro">Create and maintain private lesson drafts. Every save creates an immutable revision; published learner content remains unchanged.</p>
  <p class="storage-note">Storage: {data.storageMode}. Production CMS storage is not connected.</p>
  {#if data.reviewAssignments.length > 0}
    <section class="review-assignments" aria-labelledby="review-assignments-heading">
      <h2 id="review-assignments-heading">Revisions assigned to you</h2>
      <p>Review access is limited to the exact immutable revision assigned to your verified instructor account.</p>
      {#each data.reviewAssignments as assignment (assignment.revisionId)}
        <div class="draft">
          <span><strong>{assignment.draftTitle}</strong><small>Revision {assignment.revisionNumber} · {assignment.changeSummary} · Assigned {new Date(assignment.assignedAt).toLocaleString()}</small></span>
          <form method="GET" action={resolve('/control/curriculum/[draftId]', { draftId: assignment.draftId })}>
            <input type="hidden" name="revisionId" value={assignment.revisionId} />
            <button class="status" type="submit">Assigned review</button>
          </form>
        </div>
      {/each}
    </section>
  {/if}
  <div class="draft-list">
    {#if data.drafts.length === 0 && !(data.viewMode === 'reviewer' && data.reviewAssignments.length > 0)}
      <p class="empty">{data.viewMode === 'reviewer' ? 'No revisions are currently assigned to you.' : 'No drafts are available in this workspace.'}</p>
    {:else}
      {#each data.drafts as draft (draft.id)}
        <a class="draft" href={resolve('/control/curriculum/[draftId]', { draftId: draft.id })}>
          <span><strong>{draft.title}</strong><small>Updated {new Date(draft.updatedAt).toLocaleString()} · Revision {draft.currentRevision?.revisionNumber ?? '—'}</small></span>
          <span class="status">{draft.status}</span>
        </a>
      {/each}
    {/if}
  </div>
  {#if data.canCreate}
  <div class="create-panel">
    <h2>Create lesson draft</h2>
    <p>Paste a complete lesson JSON object. Required lesson fields and structural minimums are checked before the first revision is stored.</p>
    {#if form?.message}<p class="error" role="alert">{form.message}</p>{/if}
    <form method="POST" action="?/create">
      <label>Draft title<input name="title" maxlength="200" required placeholder="e.g. Open-string rhythm foundations" /></label>
      <label>Change summary<input name="changeSummary" maxlength="2000" required value="Initial lesson draft" /></label>
      <label>Lesson JSON<textarea name="content" rows="18" spellcheck="false" required placeholder="Paste a complete lesson JSON object"></textarea></label>
      <button type="submit">Create draft</button>
    </form>
  </div>
  {:else}
    <p class="read-only-note">Your current role provides read-only access to this curriculum workspace.</p>
  {/if}
</section>
<style>
  .back{display:inline-flex;min-height:44px;align-items:center;padding:6px 2px;color:var(--muted);font-size:13px;font-weight:700}.eyebrow{margin:18px 0 8px;color:var(--primary);font-size:11px;font-weight:850;letter-spacing:.14em}h1{margin:0;font-size:clamp(28px,4vw,38px);letter-spacing:-.04em}.intro{max-width:760px;color:var(--muted);line-height:1.7}.storage-note{padding:12px 14px;border-left:3px solid var(--primary);background:var(--surface);color:var(--muted);font-size:12px}.review-assignments{display:grid;gap:9px;margin:24px 0}.review-assignments h2{margin:0;font-size:19px}.review-assignments form{margin:0}.review-assignments button.status{border:0;background:none;padding:0;color:var(--primary);font:inherit;font-size:11px;font-weight:750;cursor:pointer}.review-assignments>p{margin:0 0 4px;color:var(--muted);font-size:12px;line-height:1.6}.read-only-note{margin-top:26px;padding:14px;border:1px solid var(--border);border-radius:10px;color:var(--muted);font-size:13px}.draft-list{display:grid;gap:9px;margin:22px 0}.draft{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:16px 18px;border:1px solid var(--border);border-radius:var(--radius-panel);background:var(--surface)}.draft strong,.draft small{display:block}.draft small{margin-top:5px;color:var(--muted);font-size:11px}.status{font-size:11px;color:var(--muted);text-transform:capitalize}.empty{padding:18px;border:1px dashed var(--border);border-radius:12px;color:var(--muted)}.create-panel{margin-top:30px;padding:22px;border:1px solid var(--border);border-radius:var(--radius-panel);background:var(--surface)}h2{margin:0;font-size:21px}.create-panel>p{color:var(--muted);font-size:13px;line-height:1.6}form{display:grid;gap:15px;margin-top:18px}label{display:grid;gap:7px;font-size:13px;font-weight:750}input,textarea{width:100%;padding:11px 12px;border:1px solid var(--border);border-radius:9px;background:var(--bg);color:var(--text);font:inherit;font-size:13px}textarea{font-family:ui-monospace,SFMono-Regular,monospace;font-size:12px;line-height:1.55;resize:vertical}button{justify-self:start;padding:11px 18px;border:0;border-radius:9px;background:var(--primary);color:var(--primary-ink);font-weight:800;cursor:pointer}.error{color:var(--danger);font-size:12px;line-height:1.6}
</style>
