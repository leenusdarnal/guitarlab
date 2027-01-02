<script lang="ts">
  import { resolve } from '$app/paths';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const lesson = $derived(data.detail.lesson);
  const lines = (value: string | string[] | null | undefined): string[] =>
    Array.isArray(value) ? value : value ? [value] : [];
</script>

<svelte:head>
  <title>{lesson.title} · Instructor review — GuitarLab</title>
  <meta name="description" content={'Instructor review workspace for ' + lesson.title} />
</svelte:head>

<main id="main-content" tabindex="-1" class="mx-auto max-w-[1000px] px-[clamp(16px,4vw,50px)] pb-20 pt-8 text-content">
  <a class="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--primary)] hover:underline" href={resolve('/instructor/review')}>← Back to curriculum queue</a>
  <header class="mb-8 mt-5">
    <p class="text-xs font-bold tracking-[.14em] text-[var(--muted)]">{data.detail.route.title} · WEEK {data.detail.week.week}</p>
    <h1 class="mt-2 text-3xl font-bold tracking-tight">{lesson.title}</h1>
    <p class="mt-3 text-base leading-7 text-[var(--muted)]">{lesson.focus}</p>
    <div class="mt-4 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
      <span class="rounded-full border border-[var(--border)] px-3 py-1.5">Not reviewed</span>
      <span class="rounded-full border border-[var(--border)] px-3 py-1.5">Content version {data.detail.route.contentVersion}</span>
      <span class="rounded-full border border-[var(--border)] px-3 py-1.5">Lesson ID {lesson.id}</span>
    </div>
  </header>

  <div class="mb-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-base leading-7">
    <strong>Read-only review preview.</strong> Review decisions and comments are not enabled yet. This page does not record approval or imply that an instructor has reviewed this lesson.
  </div>

  <div class="space-y-5">
    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="text-lg font-bold">Learning objectives</h2>
      <ul class="mt-3 list-disc space-y-2 pl-5 text-base leading-7">
        {#each lesson.learningObjectives as objective, i (i)}
          <li>{objective}</li>
        {/each}
      </ul>
    </section>

    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="text-lg font-bold">Explanation</h2>
      <h3 class="mt-3 font-semibold">Key idea</h3>
      <p class="mt-1 text-base leading-7">{lesson.explanation.keyIdea}</p>
      <h3 class="mt-4 font-semibold">Plain language</h3>
      <p class="mt-1 text-base leading-7">{lesson.explanation.plainLanguage}</p>
      <h3 class="mt-4 font-semibold">Worked example</h3>
      <p class="mt-1 text-base leading-7">{lesson.explanation.workedExample}</p>
    </section>

    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="text-lg font-bold">Lesson content</h2>
      <div class="mt-3 space-y-4">
        {#each lesson.lessonBlocks as block, i (i)}
          <article>
            <h3 class="font-semibold">{block.title}</h3>
            {#each lines(block.content) as paragraph, i (i)}
              <p class="mt-1 whitespace-pre-line text-base leading-7">{paragraph}</p>
            {/each}
          </article>
        {/each}
      </div>
    </section>

    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="text-lg font-bold">Exercises</h2>
      <div class="mt-3 space-y-4">
        {#each lesson.exercises as exercise, i (i)}
          <article class="border-b border-[var(--border)] pb-4 last:border-0 last:pb-0">
            <h3 class="font-semibold">{exercise.title}</h3>
            <p class="mt-1 text-xs text-[var(--muted)]">{exercise.type} · {exercise.durationMinutes} min · Evidence: {exercise.evidenceType}</p>
            <ol class="mt-2 list-decimal space-y-1 pl-5 text-base leading-7">
              {#each exercise.instructions as instruction, i (i)}
                <li>{instruction}</li>
              {/each}
            </ol>
            <p class="mt-2 text-base"><strong>Success criterion:</strong> {exercise.successCriterion}</p>
          </article>
        {/each}
      </div>
    </section>

    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="text-lg font-bold">Musical application and assessment</h2>
      <p class="mt-3 text-base leading-7">{lesson.musicalApplication.prompt}</p>
      <ul class="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        {#each lesson.musicalApplication.instructions as instruction, i (i)}<li>{instruction}</li>{/each}
      </ul>
      <h3 class="mt-4 font-semibold">Success criteria</h3>
      <ul class="mt-2 list-disc space-y-2 pl-5 text-base leading-7">
        {#each lesson.successCriteria as criterion, i (i)}
          <li><strong>{criterion.dimension}:</strong> {criterion.criterion}</li>
        {/each}
      </ul>
    </section>

    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="text-lg font-bold">Common mistakes and corrections</h2>
      <ul class="mt-3 space-y-3">
        {#each lesson.commonMistakesAndCorrections as item, i (i)}
          <li class="text-base leading-7"><strong>Mistake:</strong> {item.mistake}<br /><strong>Correction:</strong> {item.correction}</li>
        {/each}
      </ul>
    </section>

    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="text-lg font-bold">Demonstration and references</h2>
      <p class="mt-2 text-base leading-7"><strong>Format:</strong> {lesson.demonstrationOrReference.kind}</p>
      <p class="mt-2 text-base leading-7">{lesson.demonstrationOrReference.referenceSuggestion}</p>
      <ol class="mt-3 list-decimal space-y-2 pl-5 text-base leading-7">
        {#each lesson.demonstrationOrReference.steps as step, i (i)}<li>{step}</li>{/each}
      </ol>
      <p class="mt-3 text-base leading-7"><strong>Source policy:</strong> {lesson.musicalApplication.sourcePolicy}</p>
    </section>

    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="text-lg font-bold">Prerequisites, skills and accessibility</h2>
      <p class="mt-3 text-base"><strong>Prerequisite lesson IDs:</strong> {lesson.prerequisites.length ? lesson.prerequisites.join(', ') : 'None declared'}</p>
      <p class="mt-2 text-base"><strong>Prior topics to refresh:</strong> {lesson.priorTopicsToRefresh?.length ? lesson.priorTopicsToRefresh.join(', ') : 'None declared'}</p>
      <p class="mt-2 text-base"><strong>Skill IDs:</strong> {lesson.skillIds.join(', ')}</p>
      <h3 class="mt-4 font-semibold">Accessible alternative</h3>
      <p class="mt-1 text-base leading-7">{lesson.accessibleAlternative}</p>
      <h3 class="mt-4 font-semibold">Retrieval prompts</h3>
      <ul class="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        {#each lesson.retrievalPrompt as prompt, i (i)}<li>{prompt}</li>{/each}
      </ul>
    </section>

    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="text-lg font-bold">Instructor guidance</h2>
      <p class="mt-3 text-base leading-7"><strong>Pacing:</strong> {lesson.instructorNotes.pacing}</p>
      <p class="mt-2 text-base leading-7"><strong>Tempo guidance:</strong> {lesson.instructorNotes.tempoGuidance}</p>
      <p class="mt-2 text-base leading-7"><strong>Mastery boundary:</strong> {lesson.instructorNotes.masteryBoundary}</p>
      <p class="mt-2 text-base leading-7"><strong>Checkpoint:</strong> {lesson.checkpoint}</p>
    </section>

    <section class="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="text-lg font-bold">Instructor rubric</h2>
      <p class="mt-2 text-base leading-7 text-[var(--muted)]">Use these dimensions during the qualified review. Decisions are intentionally disabled until revision-bound review persistence and reviewer audit history are implemented.</p>
      <ul class="mt-3 grid gap-2 text-base sm:grid-cols-2">
        {#each ['Musical accuracy','Pedagogical quality','Exercise quality','Skill alignment','Assessment validity','Accessibility and inclusion','References and rights','Cross-curriculum coherence'] as dimension (dimension)}
          <li class="rounded-lg border border-[var(--border)] px-3 py-2">{dimension}</li>
        {/each}
      </ul>
    </section>
  </div>
</main>
