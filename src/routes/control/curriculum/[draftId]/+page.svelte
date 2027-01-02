<script lang="ts">
  import { resolve } from '$app/paths';
  import type { PageData, ActionData } from './$types';
  let { data, form }: { data: PageData; form: ActionData } = $props();
  let content = $derived(JSON.stringify(data.draft.currentRevision?.content ?? {}, null, 2));
  let compareFrom = $derived(data.comparison?.from.id ?? data.revisions[data.revisions.length - 1]?.id ?? data.draft.currentRevisionId);
  let compareTo = $derived(data.comparison?.to.id ?? data.draft.currentRevisionId);
</script>
<svelte:head><title>{data.draft.title} — Curriculum Editor — GuitarLab</title></svelte:head>
<section>
  <a class="back" href={resolve('/control/curriculum')}>← Draft library</a>
  <p class="eyebrow">CURRICULUM EDITOR · {data.draft.status.toUpperCase()}</p>
  <h1>{data.draft.title}</h1>
  <p class="intro">{data.canEdit ? 'Editing creates a new immutable snapshot. Earlier revisions remain unchanged and can be restored as a new revision.' : data.isReviewer ? 'You are viewing the exact immutable revision assigned to your verified instructor account.' : 'Your current role provides read-only access to this draft and its revision history.'}</p>
  {#if form?.message}<p class:success={form && 'saved' in form && form.saved} class="notice" role="status">{form.message}</p>{/if}
  {#if data.canEdit && data.draft.status === 'draft'}
  <div class="editor-panel">
    <div class="editor-heading"><div><h2>Lesson JSON</h2><small>Current revision #{data.draft.currentRevision?.revisionNumber ?? '—'} · SHA-256 {data.draft.currentRevision?.contentSha256.slice(0, 12) ?? '—'}…</small></div><span class="status">Draft only</span></div>
    <form method="POST" action="?/save">
      <input type="hidden" name="expectedParentRevisionId" value={data.draft.currentRevisionId} />
      <label>Change summary<input name="changeSummary" maxlength="2000" required placeholder="Describe this revision" /></label>
      <label>Lesson content<textarea name="content" rows="28" bind:value={content} spellcheck="false" required></textarea></label>
      <button type="submit">Save new revision</button>
    </form>
  </div>
  <section class="workflow-panel" aria-labelledby="workflow-heading">
    <h2 id="workflow-heading">Submit for review</h2>
    <p>Submitting locks this draft revision against further edits. Reviewers will be assigned to this exact immutable revision in the next workflow stage.</p>
    <form method="POST" action="?/submitForReview">
      <input type="hidden" name="expectedRevisionId" value={data.draft.currentRevisionId} />
      <button type="submit">Submit current revision for review</button>
    </form>
  </section>
  {:else if data.canEdit && data.draft.status === 'in_review'}
    <section class="workflow-panel" aria-labelledby="workflow-heading">
      <h2 id="workflow-heading">Revision under review</h2>
      <p>This revision is locked while review is in progress. Withdrawing returns the draft to editable status and records an immutable workflow event.</p>
      {#if data.canAssign}
        <form method="POST" action="?/assignReviewer">
          <input type="hidden" name="expectedRevisionId" value={data.draft.currentRevisionId} />
          <label>Verified reviewer user ID<input name="reviewerUserId" required maxlength="128" placeholder="Copy the user ID from Users & Roles" /></label>
          <label>Assignment reason<input name="reason" required maxlength="2000" placeholder="Why this reviewer is appropriate" /></label>
          <p>Only verified accounts with the Instructor Reviewer role and instructor allowlist access can be assigned. Find account IDs in <a href={resolve('/control/users')}>Users & Roles</a>.</p>
          <button type="submit">Assign reviewer to this revision</button>
        </form>
      {/if}
      <form method="POST" action="?/withdrawFromReview">
        <input type="hidden" name="expectedRevisionId" value={data.draft.currentRevisionId} />
        <label>Withdrawal reason (optional)<input name="reason" maxlength="2000" placeholder="Why is this revision being withdrawn?" /></label>
        <button class="secondary" type="submit">Withdraw from review</button>
      </form>
    </section>
    <section class="read-only-content" aria-labelledby="read-only-heading">
      <h2 id="read-only-heading">Submitted revision content</h2>
      <pre>{content}</pre>
    </section>
  {:else}
    {#if data.isReviewer}
      <section class="workflow-panel" aria-labelledby="decision-heading">
        <h2 id="decision-heading">Review decision</h2>
        <p>Your decision applies only to the immutable revision assigned to your account. Approval closes review; requesting changes returns the draft to editing; rejection archives the draft.</p>
        <form method="POST" action="?/decideReview">
          <input type="hidden" name="revisionId" value={data.assignedRevisionId} />
          <button type="submit" name="decision" value="approved">Approve revision</button>
        </form>
        <form method="POST" action="?/decideReview">
          <input type="hidden" name="revisionId" value={data.assignedRevisionId} />
          <label>Reason for requesting changes<input name="reason" required maxlength="2000" placeholder="Explain the changes needed" /></label>
          <button class="secondary" type="submit" name="decision" value="changes_requested">Request changes</button>
        </form>
        <form method="POST" action="?/decideReview">
          <input type="hidden" name="revisionId" value={data.assignedRevisionId} />
          <label>Rejection reason<input name="reason" required maxlength="2000" placeholder="Explain why this revision is rejected" /></label>
          <button class="secondary" type="submit" name="decision" value="rejected">Reject revision</button>
        </form>
      </section>
    {/if}
    <section class="read-only-content" aria-labelledby="read-only-heading">
      <h2 id="read-only-heading">{data.isReviewer ? 'Assigned revision content' : 'Read-only lesson content'}</h2>
      <pre>{content}</pre>
    </section>
  {/if}
  {#if !data.isReviewer}
  <section class="comparison" aria-labelledby="comparison-heading">
    <h2 id="comparison-heading">Compare revisions</h2>
    <p>Choose two exact immutable snapshots. Object fields are compared by path; arrays are compared as complete values.</p>
    <form method="GET" class="comparison-controls">
      <label>From revision
        <select name="compareFrom">
          {#each data.revisions as revision (revision.id)}
            <option value={revision.id} selected={revision.id === compareFrom}>Revision {revision.revisionNumber}</option>
          {/each}
        </select>
      </label>
      <label>To revision
        <select name="compareTo">
          {#each data.revisions as revision (revision.id)}
            <option value={revision.id} selected={revision.id === compareTo}>Revision {revision.revisionNumber}</option>
          {/each}
        </select>
      </label>
      <button type="submit">Compare selected revisions</button>
    </form>
    {#if data.comparison}
      <p class="comparison-meta">Revision {data.comparison.from.revisionNumber} → revision {data.comparison.to.revisionNumber}</p>
      {#if data.comparison.changes.length === 0}
        <p class="empty-diff">These revisions contain identical lesson content.</p>
      {:else}
        <p class="diff-count">{data.comparison.changes.length} changed path(s){data.comparison.truncated ? ' — showing the first 200 changes' : ''}</p>
        {#each data.comparison.changes as change (change.path + ':' + change.kind)}
          <article class="diff-row">
            <div class="diff-path"><code>{change.path}</code><span class:added={change.kind === 'added'} class:removed={change.kind === 'removed'}>{change.kind}</span></div>
            <div class="diff-values">
              <div><small>Before</small><pre>{change.before}</pre></div>
              <div><small>After</small><pre>{change.after}</pre></div>
            </div>
          </article>
        {/each}
      {/if}
    {:else}
      <p class="empty-diff">{data.revisions.length < 2 ? 'Create at least two revisions to compare their contents.' : 'Select two different revisions to see their differences.'}</p>
    {/if}
  </section>
  {/if}
  <section class="history" aria-labelledby="history-heading">
    <h2 id="history-heading">Revision history</h2>
    <p>Snapshots are immutable. Restore creates a new revision based on the selected historical content.</p>
    {#each data.revisions as revision (revision.id)}
      <article class="revision">
        <div><strong>Revision {revision.revisionNumber}</strong><small>{new Date(revision.createdAt).toLocaleString()} · {revision.authorEmailSnapshot}</small><p>{revision.changeSummary}</p><code>{revision.contentSha256}</code></div>
        {#if data.canEdit && revision.id !== data.draft.currentRevisionId}
          <form method="POST" action="?/restore"><input type="hidden" name="sourceRevisionId" value={revision.id} /><button class="secondary" type="submit">Restore as new revision</button></form>
        {:else}<span class="current">{data.isReviewer ? 'Assigned' : revision.id === data.draft.currentRevisionId ? 'Current' : 'Read-only'}</span>{/if}
      </article>
    {/each}
  </section>
</section>
<style>
  .back{display:inline-flex;min-height:44px;align-items:center;padding:6px 2px;color:var(--muted);font-size:13px;font-weight:700}.eyebrow{margin:18px 0 8px;color:var(--primary);font-size:11px;font-weight:850;letter-spacing:.14em}h1{margin:0;font-size:clamp(28px,4vw,38px);letter-spacing:-.04em}.intro,.history>p,.comparison>p{max-width:760px;color:var(--muted);font-size:13px;line-height:1.7}.notice{padding:12px 14px;border-left:3px solid var(--primary);background:var(--surface);font-size:13px}.notice.success{border-color:var(--success)}.read-only-content{margin-top:22px;padding:20px;border:1px solid var(--border);border-radius:var(--radius-panel);background:var(--surface)}.read-only-content h2{margin:0 0 14px;font-size:20px}.read-only-content pre{max-height:70vh;overflow:auto;margin:0;padding:14px;border-radius:10px;background:var(--bg);font:12px/1.6 ui-monospace,SFMono-Regular,monospace;white-space:pre-wrap;overflow-wrap:anywhere}.workflow-panel{margin-top:18px;padding:18px 20px;border:1px solid var(--border);border-radius:var(--radius-panel);background:var(--surface)}.workflow-panel h2{margin:0;font-size:19px}.workflow-panel p{max-width:760px;color:var(--muted);font-size:13px;line-height:1.65}.workflow-panel form{display:grid;gap:12px;margin-top:14px}.workflow-panel label{display:grid;gap:7px;font-size:13px;font-weight:750}.workflow-panel input{width:100%;padding:11px 12px;border:1px solid var(--border);border-radius:9px;background:var(--bg);color:var(--text);font:inherit;font-size:13px}.workflow-panel button{justify-self:start;padding:10px 16px;border:0;border-radius:9px;background:var(--primary);color:var(--primary-ink);font-weight:800;cursor:pointer}.editor-panel{margin-top:22px;padding:20px;border:1px solid var(--border);border-radius:var(--radius-panel);background:var(--surface)}.editor-heading{display:flex;justify-content:space-between;gap:12px;align-items:center}.editor-heading h2,.history h2,.comparison h2{margin:0;font-size:21px}.editor-heading small{display:block;margin-top:5px;color:var(--muted);font-size:11px}.status,.current{color:var(--muted);font-size:11px;font-weight:750}.editor-panel form{display:grid;gap:14px;margin-top:18px}.editor-panel label,.comparison-controls label{display:grid;gap:7px;font-size:13px;font-weight:750}.editor-panel input,.editor-panel textarea,.comparison-controls select{width:100%;padding:11px 12px;border:1px solid var(--border);border-radius:9px;background:var(--bg);color:var(--text);font:inherit;font-size:13px}.editor-panel textarea{font-family:ui-monospace,SFMono-Regular,monospace;font-size:12px;line-height:1.55;resize:vertical}.editor-panel button,.comparison-controls button,.secondary{justify-self:start;padding:10px 16px;border:0;border-radius:9px;background:var(--primary);color:var(--primary-ink);font-weight:800;cursor:pointer}.comparison{margin-top:32px}.comparison-controls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:end;margin-top:16px;padding:16px;border:1px solid var(--border);border-radius:12px;background:var(--surface)}.comparison-controls button{grid-column:1/-1}.comparison-meta,.diff-count{margin:16px 0 8px;color:var(--muted);font-size:12px;font-weight:750}.empty-diff{padding:14px;border:1px solid var(--border);border-radius:10px;color:var(--muted);font-size:13px}.diff-row{margin-top:10px;padding:13px;border:1px solid var(--border);border-radius:11px;background:var(--surface)}.diff-path{display:flex;justify-content:space-between;align-items:center;gap:12px}.diff-path code{font-size:12px;overflow-wrap:anywhere}.diff-path span{color:var(--muted);font-size:10px;font-weight:800;text-transform:uppercase}.diff-path span.added{color:var(--success)}.diff-path span.removed{color:var(--danger)}.diff-values{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px}.diff-values small{color:var(--muted);font-size:10px;font-weight:800;text-transform:uppercase}.diff-values pre{max-height:180px;overflow:auto;margin:5px 0 0;padding:9px;border-radius:8px;background:var(--bg);font-size:11px;white-space:pre-wrap;overflow-wrap:anywhere}.history{margin-top:32px}.revision{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:10px;padding:15px;border:1px solid var(--border);border-radius:12px;background:var(--surface)}.revision strong,.revision small{display:block}.revision small{margin-top:5px;color:var(--muted);font-size:11px}.revision p{margin:8px 0;color:var(--text);font-size:12px}.revision code{color:var(--muted);font-size:10px;overflow-wrap:anywhere}.secondary{white-space:nowrap;background:var(--surface-raised);color:var(--text);border:1px solid var(--border)}@media(max-width:640px){.revision{align-items:flex-start;flex-direction:column}.secondary{white-space:normal}.comparison-controls,.diff-values{grid-template-columns:1fr}}
</style>
