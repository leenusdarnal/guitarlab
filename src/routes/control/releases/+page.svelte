<script lang="ts">
  import { resolve } from '$app/paths';
  import type { PageData, ActionData } from './$types';
  let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<svelte:head>
  <title>Curriculum releases — Control Panel — GuitarLab</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<section>
  <a class="back" href={resolve('/control')}>← Overview</a>
  <p class="eyebrow">CURRICULUM RELEASES</p>
  <h1>Prepare a release candidate</h1>
  <p class="intro">Collect the latest approved immutable lesson revisions, apply them to a copy of the canonical curriculum, and run the complete curriculum and practice-taxonomy validators.</p>
  <p class="boundary"><strong>Controlled Git hand-off.</strong> Candidate preparation validates and freezes the content. A Release Manager can create a draft GitHub PR after the server rechecks approvals and the current main-branch base. The PR is never merged or deployed automatically. After a human merge, a Release Manager can verify the merge commit against the exact candidate; this records verification only and does not deploy.</p>

  {#if form?.message}
    <p class:success={form && (('saved' in form && form.saved) || ('proposalCreated' in form && form.proposalCreated) || ('reconciled' in form && form.reconciled))} class="notice" role={form && (('saved' in form && form.saved) || ('proposalCreated' in form && form.proposalCreated) || ('reconciled' in form && form.reconciled)) ? 'status' : 'alert'}>{form.message}</p>
  {/if}

  <div class="prepare-panel">
    <h2>Validate approved revisions</h2>
    <p>Every included revision must still be the current revision of an approved draft. Each lesson ID must map to exactly one existing canonical lesson. The full 152-lesson curriculum and practice taxonomy are validated before a bundle is stored.</p>
    <form method="POST" action="?/prepare">
      <label>Release summary
        <textarea name="summary" rows="3" maxlength="2000" required placeholder="Describe the approved curriculum changes in this candidate"></textarea>
      </label>
      <button type="submit">Validate and prepare candidate</button>
    </form>
  </div>

  <section class="candidate-list" aria-labelledby="candidate-heading">
    <h2 id="candidate-heading">Prepared candidates</h2>
    {#if data.canPublish && !data.githubPublishingConfigured}
      <p class="empty">GitHub proposal creation is not configured. The optional GitHub App secrets must be set on the existing GuitarLab Worker before Release Managers can create draft PRs.</p>
    {/if}
    {#if data.candidates.length === 0}
      <p class="empty">No release candidates have been prepared yet.</p>
    {:else}
      {#each data.candidates as candidate (candidate.id)}
        <article class="candidate">
          <div>
            <strong>{candidate.candidateReleaseId}</strong>
            <small>Base {candidate.baseReleaseId} · {candidate.sourceRevisionIds.length} approved revision(s) · {new Date(candidate.createdAt).toLocaleString()}</small>
            <small>Prepared by {candidate.createdByEmail} · SHA-256 {candidate.contentSha256}</small>
            {#if candidate.publication}
              <small>GitHub hand-off: {candidate.publication.verification ? 'merged_verified' : candidate.publication.status}{#if candidate.publication.pullRequestNumber} · PR #{candidate.publication.pullRequestNumber}{/if}</small>
              {#if candidate.publication.verification}
                <small class="verified">Merged and verified · {candidate.publication.verification.mergeCommitSha} · {new Date(candidate.publication.verification.verifiedAt).toLocaleString()}</small>
              {/if}
              {#if candidate.publication.error}<small class="error">{candidate.publication.error}</small>{/if}
            {/if}
          </div>
          <div class="candidate-actions">
            <a href={resolve('/control/releases/[candidateId]', { candidateId: candidate.id })}>Download review bundle</a>
            {#if data.canPublish && data.githubPublishingConfigured && (!candidate.publication || candidate.publication.status === 'failed' || candidate.publication.status === 'preparing')}
              <form method="POST" action="?/publish">
                <input type="hidden" name="candidateId" value={candidate.id} />
                <button type="submit">{candidate.publication?.status === 'preparing' ? 'Resume GitHub proposal' : candidate.publication?.status === 'failed' ? 'Retry GitHub proposal' : 'Create draft GitHub PR'}</button>
              </form>
            {/if}
            {#if data.canPublish && data.githubPublishingConfigured && candidate.publication?.pullRequestNumber && !candidate.publication.verification}
              <form method="POST" action="?/reconcile">
                <input type="hidden" name="candidateId" value={candidate.id} />
                <button type="submit">Verify merged PR</button>
              </form>
            {/if}
            {#if candidate.publication?.pullRequestUrl}
              <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
              <a href={candidate.publication.pullRequestUrl} target="_blank" rel="noopener noreferrer">Open GitHub PR</a>
            {/if}
          </div>
        </article>
      {/each}
    {/if}
  </section>
</section>

<style>
  .back{display:inline-flex;min-height:44px;align-items:center;padding:6px 2px;color:var(--muted);font-size:13px;font-weight:700}.eyebrow{margin:18px 0 8px;color:var(--primary);font-size:11px;font-weight:850;letter-spacing:.14em}h1{margin:0;font-size:clamp(28px,4vw,38px);letter-spacing:-.04em}.intro{max-width:800px;color:var(--muted);line-height:1.7}.boundary{padding:14px 16px;border:1px solid var(--border);border-left:3px solid var(--primary);border-radius:10px;background:var(--surface);color:var(--muted);font-size:13px;line-height:1.6}.boundary strong{color:var(--text)}.prepare-panel{margin-top:24px;padding:22px;border:1px solid var(--border);border-radius:var(--radius-panel);background:var(--surface)}h2{margin:0;font-size:20px}.prepare-panel>p{color:var(--muted);font-size:13px;line-height:1.65}.prepare-panel form{display:grid;gap:14px;margin-top:18px}label{display:grid;gap:7px;font-size:13px;font-weight:750}textarea{width:100%;padding:11px 12px;border:1px solid var(--border);border-radius:9px;background:var(--bg);color:var(--text);font:inherit;font-size:13px;resize:vertical}button{justify-self:start;padding:11px 18px;border:0;border-radius:9px;background:var(--primary);color:var(--primary-ink);font-weight:800;cursor:pointer}.notice{padding:12px 14px;border-radius:9px;background:var(--surface);border:1px solid var(--border);font-size:13px;line-height:1.6}.success{border-color:var(--success);color:var(--success)}.candidate-list{display:grid;gap:10px;margin-top:30px}.candidate-list h2{margin-bottom:4px}.candidate{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 18px;border:1px solid var(--border);border-radius:12px;background:var(--surface)}.candidate strong,.candidate small{display:block;overflow-wrap:anywhere}.candidate small{margin-top:5px;color:var(--muted);font-size:11px}.candidate-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.candidate a{display:inline-flex;min-height:44px;align-items:center;flex:none;padding:8px 0;color:var(--primary);font-size:12px;font-weight:800}.candidate-actions form{margin:0}.candidate-actions button{padding:8px 11px;font-size:11px}.candidate .error{color:var(--danger)}.candidate .verified{color:var(--success)}.empty{padding:18px;border:1px dashed var(--border);border-radius:12px;color:var(--muted)}@media(max-width:640px){.candidate{align-items:flex-start;flex-direction:column}}
</style>
