<script lang="ts">
  import { resolve } from '$app/paths';
  import type { PageData, ActionData } from './$types';
  let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<svelte:head><title>Users & Roles — Control Panel — GuitarLab</title></svelte:head>

<section>
  <a class="back" href={resolve('/control')}>← Overview</a>
  <p class="eyebrow">ACCESS ADMINISTRATION</p>
  <h1>Users & Roles</h1>
  <p class="intro">Manage verified GuitarLab accounts and their curriculum workspace roles. Every grant and revocation requires a reason and creates an immutable audit event.</p>
  <p class="security-note">Super Admin access is derived only from the verified-email environment allowlist. It cannot be granted or revoked here.</p>

  {#if form?.message}
    <p class="error" role="alert">{form.message}</p>
  {/if}

  <form class="search" method="GET">
    <label for="user-search">Search verified users</label>
    <div><input id="user-search" name="q" maxlength="100" value={data.query} placeholder="Name or email" /><button type="submit">Search</button></div>
  </form>

  <div class="directory">
    {#if data.users.length === 0}
      <p class="empty">No verified users matched this search.</p>
    {:else}
      {#each data.users as user (user.userId)}
        <article class="user-card">
          <header>
            <div>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
              <small>{user.userId}</small>
            </div>
            <span class:bootstrap={user.isSuperAdmin} class="source">{user.roleSource}</span>
          </header>

          <div class="roles">
            <strong>Effective roles</strong>
            {#if user.isSuperAdmin}
              <span class="role super">Super Admin · configuration</span>
            {/if}
            {#if user.roles.length > 0}
              {#each user.roles as role (role)}
                <span class="role">{role.replaceAll('_', ' ')}</span>
              {/each}
            {:else if !user.isSuperAdmin}
              <span class="none">No active CMS role</span>
            {/if}
          </div>

          {#if data.grantableRoles.length > 0 && !user.isSuperAdmin}
            <form class="role-change" method="POST" action="?/change">
              <input type="hidden" name="targetUserId" value={user.userId} />
              <input type="hidden" name="requestId" value={data.requestId} />
              <label>Role
                <select name="role" required>
                  {#each data.grantableRoles as role (role)}
                    <option value={role}>{role.replaceAll('_', ' ')}</option>
                  {/each}
                </select>
              </label>
              <label>Action
                <select name="action" required>
                  <option value="grant">Grant</option>
                  <option value="revoke">Revoke</option>
                </select>
              </label>
              <label class="reason">Reason (required)
                <input name="reason" maxlength="2000" required placeholder="Explain why this access change is needed" />
              </label>
              <p class="change-preview">This applies the selected role action to {user.email}; the reason and acting administrator are recorded in immutable history.</p>
              <label class="confirm"><input type="checkbox" name="confirm" value="yes" required /> I confirm this role change</label>
              <button type="submit">Apply role change</button>
            </form>
          {:else if user.isSuperAdmin}
            <p class="readonly">This account's Super Admin authority is controlled by environment configuration.</p>
          {/if}

          <details>
            <summary>Recent role history ({user.history.length})</summary>
            {#if user.history.length === 0}
              <p class="none">No role events recorded.</p>
            {:else}
              <ol class="history">
                {#each user.history as event (event.sequence)}
                  <li>
                    <div><strong>{event.action} · {event.role.replaceAll('_', ' ')}</strong><small>{new Date(event.createdAt * 1000).toLocaleString()} · {event.actorEmail ?? 'Unknown actor'}</small></div>
                    <p>{event.reason ?? 'No reason recorded'}</p>
                  </li>
                {/each}
              </ol>
            {/if}
          </details>
        </article>
      {/each}
    {/if}
  </div>

  {#if data.nextCursor}
    <form class="next-page" method="GET" action={resolve('/control/users')}>
      <input type="hidden" name="q" value={data.query} />
      <input type="hidden" name="cursor" value={data.nextCursor} />
      <button class="next" type="submit">Next page →</button>
    </form>
  {/if}
</section>

<style>
  .back{display:inline-flex;min-height:44px;align-items:center;padding:6px 2px;color:var(--muted);font-size:13px;font-weight:700}.eyebrow{margin:18px 0 8px;color:var(--primary);font-size:11px;font-weight:850;letter-spacing:.14em}h1{margin:0;font-size:clamp(28px,4vw,38px);letter-spacing:-.04em}.intro{max-width:760px;color:var(--muted);line-height:1.7}.security-note{padding:12px 14px;border-left:3px solid var(--primary);background:var(--surface);color:var(--muted);font-size:12px;line-height:1.6}.search{display:grid;gap:8px;margin:24px 0}.search label,.role-change label{font-size:12px;font-weight:800}.search>div{display:flex;gap:9px}.search input,.role-change input,.role-change select{width:100%;min-width:0;padding:10px 12px;border:1px solid var(--border);border-radius:9px;background:var(--surface);color:var(--text);font:inherit;font-size:13px}.search button,.role-change button{padding:10px 16px;border:0;border-radius:9px;background:var(--primary);color:var(--primary-ink);font-weight:800;cursor:pointer}.directory{display:grid;gap:14px}.user-card{padding:18px;border:1px solid var(--border);border-radius:var(--radius-panel);background:var(--surface)}.user-card header{display:flex;justify-content:space-between;align-items:flex-start;gap:14px}.user-card h2{margin:0;font-size:18px}.user-card header p{margin:5px 0;color:var(--muted);font-size:13px}.user-card header small{color:var(--muted);font-size:10px}.source{padding:5px 8px;border-radius:99px;background:var(--surface-raised);color:var(--muted);font-size:10px;font-weight:750}.source.bootstrap{background:var(--primary-soft);color:var(--primary)}.roles{display:flex;align-items:center;flex-wrap:wrap;gap:7px;margin:16px 0}.roles>strong{margin-right:4px;font-size:11px}.role{padding:5px 8px;border:1px solid var(--border);border-radius:99px;font-size:10px;text-transform:capitalize}.role.super{border-color:var(--primary);color:var(--primary)}.none{color:var(--muted);font-size:12px}.role-change{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0;padding:14px;border:1px solid var(--border);border-radius:11px}.role-change label{display:grid;gap:6px}.role-change .reason,.role-change .change-preview,.role-change .confirm{grid-column:1/-1}.change-preview{margin:0;color:var(--muted);font-size:11px;line-height:1.5}.role-change .confirm{display:flex;min-height:44px;align-items:center;gap:8px;padding-block:8px;font-size:11px}.role-change .confirm input{width:auto}.role-change button{justify-self:start;grid-column:1/-1}details{margin-top:12px;border-top:1px solid var(--border);padding-top:12px}summary{display:flex;min-height:44px;align-items:center;padding:8px 2px;cursor:pointer;color:var(--muted);font-size:12px;font-weight:750}.history{display:grid;gap:12px;margin:12px 0 0;padding-left:20px}.history li{padding-left:4px}.history strong,.history small{display:block}.history strong{font-size:12px;text-transform:capitalize}.history small{margin-top:4px;color:var(--muted);font-size:10px}.history p{margin:5px 0 0;color:var(--muted);font-size:11px;line-height:1.5}.readonly{color:var(--muted);font-size:11px}.empty{padding:18px;border:1px dashed var(--border);border-radius:12px;color:var(--muted)}.error{padding:10px 12px;border-left:3px solid var(--danger);background:var(--surface);color:var(--danger);font-size:12px}.next-page{display:inline-block;margin-top:20px}.next{display:inline-block;border:0;padding:0;background:none;color:var(--primary);font:inherit;font-weight:800;font-size:13px;cursor:pointer}@media(max-width:640px){.role-change{grid-template-columns:1fr}.role-change .reason,.role-change button{grid-column:auto}.user-card header{flex-direction:column}}
</style>
