<script lang="ts">
  import { page } from '$app/state';
  import { resolve } from '$app/paths';
  import type { LayoutProps } from './$types';

  let { data, children }: LayoutProps = $props();
  const currentPath = $derived(page.url.pathname);
  const isOverview = $derived(currentPath === '/control');
  const isCurriculumWorkspace = $derived(currentPath.startsWith('/control/curriculum'));
  const isPublishing = $derived(currentPath.startsWith('/control/releases'));
  const isUserManagement = $derived(currentPath.startsWith('/control/users'));
</script>

<svelte:head>
  <title>Control Panel — GuitarLab</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="control-shell">
  <aside class="control-sidebar" aria-label="Control Panel navigation">
    <a class="brand" href={resolve('/control')} aria-label="GuitarLab Control Panel home">
      <span class="brand-mark" aria-hidden="true">G</span>
      <span>
        <strong>GuitarLab</strong>
        <small>CONTROL PANEL</small>
      </span>
    </a>

    <nav aria-label="Control Panel sections">
      <a class:active={isOverview} aria-current={isOverview ? 'page' : undefined} href={resolve('/control')}>Overview</a>
      <span class="nav-group-label">CURRICULUM</span>
      <a class:active={isCurriculumWorkspace} aria-current={isCurriculumWorkspace ? 'page' : undefined} href={resolve('/control/curriculum')}>Drafts &amp; reviews</a>
      {#if data.capabilities.includes('release.validate')}
        <span class="nav-group-label">RELEASES</span>
        <a class:active={isPublishing} aria-current={isPublishing ? 'page' : undefined} href={resolve('/control/releases')}>Publishing</a>
      {/if}
      {#if data.capabilities.includes('roles.manage')}
        <span class="nav-group-label">ADMINISTRATION</span>
        <a class:active={isUserManagement} aria-current={isUserManagement ? 'page' : undefined} href={resolve('/control/users')}>Users &amp; roles</a>
      {/if}
      <span class="nav-disabled">Audit log <small>Planned</small></span>
    </nav>

    <div class="sidebar-footer">
      <span class="admin-indicator" aria-hidden="true"></span>
      <span><strong>{data.administrator.name}</strong><small>{data.isSuperAdmin ? 'Super Admin' : data.roles.join(', ')}</small></span>
    </div>
  </aside>

  <div class="control-main">
    <header class="topbar">
      <div>
        <span class="topbar-label">ADMINISTRATIVE WORKSPACE</span>
        <strong>Curriculum Control Panel</strong>
      </div>
      <a href={resolve('/')} class="return-link">← Return to GuitarLab</a>
    </header>

    <main id="main-content" tabindex="-1">
      {@render children()}
    </main>
  </div>
</div>

<style>
  .control-shell{min-height:100vh;display:grid;grid-template-columns:260px minmax(0,1fr);background:var(--bg);color:var(--text)}
  .control-sidebar{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;padding:26px 18px 18px;border-right:1px solid var(--border);background:var(--surface)}
  .brand{display:flex;align-items:center;gap:12px;padding:4px 8px 30px}
  .brand-mark{display:grid;place-items:center;width:38px;height:38px;border-radius:11px;background:var(--primary);color:var(--primary-ink);font-size:21px;font-weight:900}
  .brand strong,.brand small,.sidebar-footer strong,.sidebar-footer small{display:block}
  .brand strong{font-size:15px;line-height:1.3}
  .brand small,.topbar-label{color:var(--muted);font-size:10px;font-weight:800;letter-spacing:.13em}
  nav{display:grid;gap:5px}
  nav a,.nav-disabled{display:flex;align-items:center;justify-content:space-between;min-height:44px;padding:10px 12px;border-radius:9px;color:var(--muted);font-size:14px;font-weight:650}
  nav a:hover{background:var(--surface-raised);color:var(--text)}
  nav a.active{background:color-mix(in srgb,var(--primary) 14%,var(--surface));color:var(--primary)}
  .nav-group-label{margin:18px 10px 4px;color:var(--text-subtle);font-size:10px;font-weight:850;letter-spacing:.14em}
  .nav-disabled{color:var(--text-subtle);cursor:default}
  .nav-disabled small{font-size:10px;font-weight:600}
  .sidebar-footer{display:flex;align-items:center;gap:10px;margin-top:auto;padding:16px 8px 4px;border-top:1px solid var(--border)}
  .admin-indicator{width:9px;height:9px;border-radius:50%;background:var(--success);box-shadow:0 0 0 4px color-mix(in srgb,var(--success) 14%,transparent)}
  .sidebar-footer strong{font-size:12px}
  .sidebar-footer small{margin-top:2px;color:var(--muted);font-size:11px}
  .control-main{min-width:0}
  .topbar{min-height:76px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px clamp(20px,4vw,48px);border-bottom:1px solid var(--border);background:var(--surface)}
  .topbar-label{display:block;margin-bottom:3px}
  .topbar strong{font-size:15px}
  .return-link{color:var(--muted);font-size:13px;font-weight:700}
  .return-link:hover{color:var(--primary)}
  main{max-width:1280px;margin:0 auto;padding:clamp(24px,4vw,48px)}
  @media(max-width:760px){.control-shell{grid-template-columns:1fr}.control-sidebar{position:static;height:auto;padding:16px;border-right:0;border-bottom:1px solid var(--border)}.brand{padding:0 4px 16px}.control-sidebar nav{display:flex;overflow-x:auto;gap:6px;padding-bottom:4px}.control-sidebar nav a,.nav-disabled{flex:none;min-height:44px;padding:10px 10px;font-size:12px}.nav-group-label{display:none}.nav-disabled small{display:none}.sidebar-footer{display:none}.topbar{min-height:64px;padding:12px 16px}.topbar strong{font-size:13px}.return-link{font-size:12px}main{padding:24px 16px}}
  @media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style>
