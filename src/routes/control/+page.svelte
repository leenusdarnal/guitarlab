<script lang="ts">
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  const foundations = [
    {
      title: 'Protected workspace',
      description: 'Access is checked on the server for every Control Panel request.',
      state: 'Active'
    },
    {
      title: 'Canonical curriculum',
      description: 'Published lessons remain version-controlled under content/curriculum/.',
      state: 'Preserved'
    },
    {
      title: 'Editorial revisions',
      description: 'Local/CI editorial storage, lesson drafts, immutable revisions and restore workflows are now available.',
      state: 'Active'
    },
    {
      title: 'Qualified review',
      description: 'Instructor decisions will remain pinned to exact curriculum revisions.',
      state: 'Planned'
    },
    {
      title: 'Publishing',
      description: 'Approved releases will flow through Git and the existing CI/deployment pipeline.',
      state: 'Planned'
    },
    {
      title: 'Audit & permissions',
      description: 'The initial Super Admin gate is temporary bootstrap access, not the final role system.',
      state: 'Planned'
    }
  ];
</script>

<svelte:head>
  <title>Overview — Control Panel — GuitarLab</title>
  <meta name="description" content="GuitarLab curriculum administration workspace." />
</svelte:head>

<section>
  <p class="eyebrow">WORKSPACE OVERVIEW</p>
  <h1>Curriculum Control Panel</h1>
  <p class="intro">A protected editorial workspace for managing GuitarLab’s curriculum lifecycle without separating it from the GuitarLab application.</p>

  <div class="source-panel">
    <div>
      <span class="panel-label">PUBLISHED SOURCE OF TRUTH</span>
      <strong>{data.workspace.publishedSource}</strong>
      <p>{data.workspace.publishingMode}</p>
    </div>
    <span class="source-state">Canonical</span>
  </div>

  <div class="section-heading">
    <div>
      <p class="eyebrow">IMPLEMENTATION STATUS</p>
      <h2>Workspace foundations</h2>
    </div>
    <span class="phase-label">Phase 1 · Access &amp; shell</span>
  </div>

  <div class="foundation-grid">
    {#each foundations as item (item.title)}
      <article class="foundation-card">
        <div class="card-heading">
          <h3>{item.title}</h3>
          <span class:active={item.state === 'Active'}>{item.state}</span>
        </div>
        <p>{item.description}</p>
      </article>
    {/each}
  </div>

  <p class="security-note">
    This workspace is private and excluded from browser and service-worker caching. CMS storage is available only in local/CI environments; production storage is not provisioned or connected. The learner application continues to use the published curriculum source.
  </p>
</section>

<style>
  .eyebrow{margin:0 0 9px;color:var(--primary);font-size:11px;font-weight:850;letter-spacing:.15em}
  h1{margin:0;font-size:clamp(28px,4vw,40px);font-weight:850;letter-spacing:-.04em;line-height:1.15}
  .intro{max-width:720px;margin:14px 0 30px;color:var(--muted);font-size:16px;line-height:1.7}
  .source-panel{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:22px 24px;border:1px solid var(--border);border-radius:var(--radius-panel);background:var(--surface)}
  .panel-label{display:block;margin-bottom:8px;color:var(--muted);font-size:10px;font-weight:850;letter-spacing:.13em}
  .source-panel strong{font-size:18px}
  .source-panel p{margin:5px 0 0;color:var(--muted);font-size:13px}
  .source-state,.phase-label{flex:none;padding:6px 10px;border:1px solid var(--border);border-radius:999px;color:var(--primary);font-size:11px;font-weight:800}
  .section-heading{display:flex;align-items:end;justify-content:space-between;gap:16px;margin:38px 0 18px}
  h2{margin:0;font-size:23px;font-weight:800;letter-spacing:-.025em}
  .foundation-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
  .foundation-card{min-height:142px;padding:19px 20px;border:1px solid var(--border);border-radius:var(--radius-panel);background:var(--surface)}
  .card-heading{display:flex;align-items:center;justify-content:space-between;gap:10px}
  h3{margin:0;font-size:15px;font-weight:800}
  .card-heading span{flex:none;color:var(--muted);font-size:10px;font-weight:750}
  .card-heading span.active{color:var(--success)}
  .foundation-card p{margin:12px 0 0;color:var(--muted);font-size:13px;line-height:1.65}
  .security-note{margin:22px 0 0;padding:15px 17px;border-left:3px solid var(--primary);background:var(--surface);color:var(--muted);font-size:12px;line-height:1.7}
  @media(max-width:640px){.source-panel{align-items:flex-start;padding:18px}.source-panel strong{font-size:15px}.section-heading{align-items:flex-start;flex-direction:column}.foundation-grid{grid-template-columns:1fr}.foundation-card{min-height:0}}
</style>
