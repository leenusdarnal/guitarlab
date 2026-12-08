<script lang="ts">
  import { resolve } from '$app/paths';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  let search = $state('');
  let selectedRoute = $state('all');
  let deletingHistory = $state(false);
  let deletionMessage = $state('');

  const filteredLessons = $derived.by(() => {
    const query = search.trim().toLocaleLowerCase();
    return data.lessons.filter((lesson) => {
      if (selectedRoute !== 'all' && lesson.routeId !== selectedRoute) return false;
      if (!query) return true;
      return [lesson.title, lesson.focus, lesson.routeTitle, lesson.tier, lesson.id]
        .join(' ').toLocaleLowerCase().includes(query);
    });
  });

  const routeProgress = $derived(data.routes.map((route) => ({
    ...route,
    reviewed: 0,
    remaining: route.totalLessons
  })));

  async function deleteOwnHistory() {
    const confirmed = window.confirm(
      'Permanently delete all instructor review history submitted by your account? This cannot be undone. Other reviewers’ history will not be affected.'
    );
    if (!confirmed) return;

    deletingHistory = true;
    deletionMessage = '';
    try {
      const response = await fetch(resolve('/api/instructor/reviews/history'), {
        method: 'DELETE'
      });
      const payload = await response.json() as {
        deletion?: { deletedEventCount: number };
        error?: string;
      };
      if (!response.ok) throw new Error(payload.error ?? 'Deletion could not be completed.');
      deletionMessage = `Deleted ${payload.deletion?.deletedEventCount ?? 0} review record(s) from your account. A minimal deletion receipt was retained.`;
    } catch (error) {
      deletionMessage = error instanceof Error ? error.message : 'Deletion could not be completed.';
    } finally {
      deletingHistory = false;
    }
  }
</script>

<svelte:head>
  <title>Instructor review — GuitarLab</title>
  <meta name="description" content="Review the complete GuitarLab curriculum, lesson by lesson." />
</svelte:head>

<main id="main-content" tabindex="-1" class="mx-auto max-w-[1180px] px-[clamp(16px,4vw,50px)] pb-20 pt-8 text-content">
  <header class="mb-8">
    <p class="mb-2 text-xs font-bold tracking-[.16em] text-[var(--muted)]">GUITARLAB · INSTRUCTOR WORKSPACE</p>
    <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">Curriculum review</h1>
    <p class="mt-3 max-w-3xl text-base leading-7 text-[var(--muted)]">
      Review every lesson across the complete curriculum. This workspace is read-only in this release; no instructor decisions have been recorded yet.
    </p>
    <p class="mt-2 text-sm text-[var(--muted)]">Signed in as {data.reviewer.name}</p>
  </header>

  <section aria-label="Curriculum review summary" class="mb-8 grid gap-3 sm:grid-cols-3">
    <article class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <p class="text-sm text-[var(--muted)]">Lessons in scope</p>
      <p class="mt-1 text-3xl font-bold tabular-nums">{data.stats.totalLessons}</p>
      <p class="mt-1 text-xs text-[var(--muted)]">{data.stats.routes} learning routes</p>
    </article>
    <article class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <p class="text-sm text-[var(--muted)]">Instructor approved</p>
      <p class="mt-1 text-3xl font-bold tabular-nums">0</p>
      <p class="mt-1 text-xs text-[var(--muted)]">No persisted reviews yet</p>
    </article>
    <article class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <p class="text-sm text-[var(--muted)]">Awaiting review</p>
      <p class="mt-1 text-3xl font-bold tabular-nums">{data.stats.totalLessons}</p>
      <p class="mt-1 text-xs text-[var(--muted)]">All lessons begin unreviewed</p>
    </article>
  </section>

  <section class="mb-8" aria-labelledby="route-coverage-heading">
    <div class="mb-3 flex flex-wrap items-end justify-between gap-2">
      <div>
        <p class="text-xs font-bold tracking-[.14em] text-[var(--muted)]">FULL CURRICULUM</p>
        <h2 id="route-coverage-heading" class="mt-1 text-xl font-bold">Review coverage by route</h2>
      </div>
      <span class="text-sm text-[var(--muted)]">0 of {data.stats.totalLessons} approved</span>
    </div>
    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {#each routeProgress as route (route.id)}
        <article class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div class="flex items-start justify-between gap-3">
            <h3 class="font-semibold">{route.title}</h3>
            <span class="shrink-0 text-sm tabular-nums text-[var(--muted)]">{route.remaining} lessons</span>
          </div>
          <div class="mt-3 h-2 overflow-hidden rounded-full bg-[var(--surface-raised)]" role="img" aria-label="0 percent reviewed">
            <div class="h-full w-0 rounded-full bg-[var(--primary)]"></div>
          </div>
          <p class="mt-2 text-xs text-[var(--muted)]">Not reviewed · {route.tier}</p>
        </article>
      {/each}
    </div>
  </section>

  <section aria-labelledby="review-queue-heading">
    <div class="mb-4">
      <p class="text-xs font-bold tracking-[.14em] text-[var(--muted)]">REVIEW QUEUE</p>
      <h2 id="review-queue-heading" class="mt-1 text-xl font-bold">All lessons</h2>
      <p class="mt-1 text-sm text-[var(--muted)]">Every lesson in the canonical catalogue is listed. No lesson is treated as approved by default.</p>
    </div>
    <div class="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(220px,280px)]">
      <label class="block">
        <span class="mb-1 block text-sm font-semibold">Search lessons</span>
        <input class="min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-base text-[var(--text)]" type="search" placeholder="Search title, topic or lesson ID" bind:value={search} />
      </label>
      <label class="block">
        <span class="mb-1 block text-sm font-semibold">Learning route</span>
        <select class="min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-base text-[var(--text)]" bind:value={selectedRoute}>
          <option value="all">All routes</option>
          {#each data.routes as route (route.id)}
            <option value={route.id}>{route.title}</option>
          {/each}
        </select>
      </label>
    </div>
    <p class="mb-3 text-sm text-[var(--muted)]" aria-live="polite">{filteredLessons.length} of {data.stats.totalLessons} lessons</p>
    <div class="overflow-hidden rounded-2xl border border-[var(--border)]">
      {#each filteredLessons as lesson (lesson.id)}
        <article class="border-b border-[var(--border)] bg-[var(--surface)] p-4 last:border-b-0 sm:p-5">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="min-w-0 flex-1">
              <p class="text-xs font-semibold text-[var(--muted)]">{lesson.routeTitle} · Week {lesson.week} · {lesson.estimatedMinutes} min</p>
              <h3 class="mt-1 font-semibold">{lesson.title}</h3>
              <p class="mt-1 text-sm leading-6 text-[var(--muted)]">{lesson.focus}</p>
              <p class="mt-2 text-xs text-[var(--muted)]">Lesson ID: {lesson.id} · Content version: {lesson.contentVersion}</p>
            </div>
            <div class="flex shrink-0 flex-col items-end gap-2">
              <span class="rounded-full border border-[var(--border)] px-2.5 py-1 text-xs font-semibold text-[var(--muted)]">Not reviewed</span>
              <a class="inline-flex min-h-10 items-center rounded-lg bg-[var(--primary)] px-3 py-2 text-sm font-semibold text-[var(--primary-ink)] hover:opacity-90" href={resolve('/instructor/review/[lessonId]', { lessonId: lesson.id })}>Review lesson <span aria-hidden="true" class="ml-2">→</span></a>
            </div>
          </div>
        </article>
      {:else}
        <p class="p-6 text-sm text-[var(--muted)]">No lessons match these filters.</p>
      {/each}
    </div>
  </section>

  <section class="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5" aria-labelledby="delete-history-heading">
    <h2 id="delete-history-heading" class="text-lg font-bold">Delete your review history</h2>
    <p class="mt-2 max-w-3xl text-sm leading-6 text-[var(--muted)]">
      Permanently erase instructor review records submitted by your account. This does not affect other reviewers. A minimal deletion receipt is retained for audit purposes; deleted review content cannot be recovered.
    </p>
    <button
      class="mt-4 inline-flex min-h-11 items-center rounded-lg border border-[var(--danger)] px-4 py-2 text-sm font-semibold text-[var(--danger)] disabled:cursor-not-allowed disabled:opacity-60"
      type="button"
      disabled={deletingHistory}
      onclick={deleteOwnHistory}
    >
      {deletingHistory ? 'Deleting history…' : 'Delete my review history'}
    </button>
    {#if deletionMessage}
      <p class="mt-3 text-sm" role="status" aria-live="polite">{deletionMessage}</p>
    {/if}
  </section>
</main>
