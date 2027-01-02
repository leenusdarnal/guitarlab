<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { resolve } from '$app/paths';
  import Icon from '../../lib/components/Icon.svelte';
  import {
    finishActivePracticeSession,
    listActivePracticeEvidence,
    listActivePracticeSessions,
    pauseActivePracticeSession,
    recordActivePracticeEvidence,
    resumeActivePracticeSession,
    startActivePracticeSession
  } from '../../lib/storage/practice';
  import type {
    PracticeEvidenceRecord,
    PracticeSessionRecord
  } from '../../lib/repositories/contracts';
  import { filterPracticeSessions } from '../../lib/application/practice-history';
  import {
    getAuthoredPracticeScope,
    listAuthoredPracticeScopes,
    PRACTICE_TAXONOMY_RELEASE_ID
  } from '../../lib/application/practice-taxonomy';
  import { getSkillCategoryDisplayName } from '../../lib/application/skill-catalog';
  import {
    resolveAdaptiveRecommendationFeedback,
    type AdaptivePracticeRecommendation,
    type AdaptivePracticeSnapshot
  } from '../../lib/application/adaptive-practice';
  import type { AdaptiveRecommendationFeedbackRecord } from '../../lib/repositories/contracts';
  import {
    createPracticeRoutineSnapshot,
    practiceRoutineSchema,
    type PracticeRoutine,
    type PracticeRoutineExercise
  } from '../../lib/domain/learning/practice-routine';

  import {
    loadActiveAdaptivePracticeSnapshot,
    loadActiveAdaptiveRecommendationFeedback,
    loadActiveLearnerProfile,
    saveActiveLearnerPreferences,
    recordActiveAdaptiveRecommendationFeedback
  } from '../../lib/storage/indexeddb';

  type ScreenWakeLockSentinel = {
    readonly released: boolean;
    release(): Promise<void>;
    addEventListener(
      type: 'release',
      listener: () => void,
      options?: boolean | { once?: boolean }
    ): void;
  };

  type ScreenWakeLockApi = {
    request(type: 'screen'): Promise<ScreenWakeLockSentinel>;
  };

  let sessions = $state<PracticeSessionRecord[]>([]);
  let historyQuery = $state('');
  let historyStatus = $state<'all' | PracticeSessionRecord['status']>('all');
  let historyDateRange = $state<'all' | '7' | '30' | '90'>('all');
  let activeEvidence = $state<PracticeEvidenceRecord[]>([]);
  let historyEvidenceSessionId = $state<string | null>(null);
  let historyEvidence = $state<PracticeEvidenceRecord[]>([]);
  let historyEvidenceLoadingSessionId = $state<string | null>(null);
  let historyEvidenceError = $state('');
  let adaptiveSnapshot = $state<AdaptivePracticeSnapshot | null>(null);
  let adaptiveFeedbackRecords = $state<AdaptiveRecommendationFeedbackRecord[]>([]);
  let adaptiveFeedbackSavingId = $state<string | null>(null);
  let adaptiveLoading = $state(true);
  let adaptiveLoadError = $state('');
  let adaptiveError = $state('');

  const authoredPracticeScopes = listAuthoredPracticeScopes();
  let selectedAuthoredScopeKey = $state('');
  let routines = $state<PracticeRoutine[]>([]);
  let selectedRoutineId = $state<string | null>(null);
  let editingRoutineId = $state<string | null>(null);
  let routineName = $state('');
  let routineFocus = $state('');
  let routineExercises = $state<PracticeRoutineExercise[]>([]);
  let routineSaving = $state(false);
  let routineLoading = $state(true);
  let routineError = $state('');
  let routineNotice = $state('');
  let plannedMinutes = $state<number | undefined>(20);
  let focus = $state('');
  let planContext = $state('');
  let exerciseName = $state('');
  let repetitions = $state<number | undefined>();
  let cleanRepetitions = $state<number | undefined>();
  let tempoBpm = $state<number | undefined>();
  let exerciseDifficulty = $state<number | undefined>();
  let reflection = $state('');
  let nextTarget = $state('');

  let loading = $state(true);
  let historyError = $state('');
  let saving = $state(false);
  let evidenceSaving = $state(false);
  let activeEvidenceLoading = $state(false);
  let activeEvidenceLoadError = $state('');
  let error = $state('');
  let notice = $state('');
  let evidenceError = $state('');
  let evidenceNotice = $state('');
  let now = $state(Date.now());
  let visibilityRevision = $state(0);
  let wakeLockStatus = $state<'idle' | 'requesting' | 'active' | 'unsupported' | 'unavailable'>('idle');
  let screenWakeLock: ScreenWakeLockSentinel | null = null;
  let sessionHeading = $state<HTMLHeadingElement | null>(null);
  let sessionNotice = $state<HTMLParagraphElement | null>(null);

  const filteredSessions = $derived(
    filterPracticeSessions(sessions, {
      query: historyQuery,
      status: historyStatus,
      dateRange: historyDateRange,
      now
    })
  );

  const activeSession = $derived(
    sessions.find(
      (session) =>
        session.status === 'in_progress' || session.status === 'paused'
    ) ?? null
  );
  const selectedRoutine = $derived(
    routines.find((routine) => routine.id === selectedRoutineId) ?? null
  );
  const selectedRoutineMinutes = $derived(
    selectedRoutine?.exercises.reduce((total, exercise) => total + exercise.minutes, 0) ?? 0
  );
  const routineDraftMinutes = $derived(
    routineExercises.reduce((total, exercise) => total + exercise.minutes, 0)
  );
  const selectedAuthoredScope = $derived(
    authoredPracticeScopes.find(
      (scope) => `${scope.lessonId}::${scope.exerciseId}` === selectedAuthoredScopeKey
    ) ?? null
  );
  const activeSessionAuthoredScope = $derived(
    activeSession?.primaryLessonId && activeSession.primaryExerciseId
      ? getAuthoredPracticeScope(activeSession.primaryLessonId, activeSession.primaryExerciseId)
      : null
  );
  
  function releaseScreenWakeLock() {
    const heldLock = screenWakeLock;
    screenWakeLock = null;
    if (heldLock && !heldLock.released) {
      void heldLock.release().catch(() => undefined);
    }
  }

  // Keep the display awake only while a session is actively running. Pause,
  // finish, unmount and hidden-page transitions all release the browser lock.
  $effect(() => {
    const requestRevision = visibilityRevision;
    if (activeSession?.status !== 'in_progress') {
      wakeLockStatus = 'idle';
      releaseScreenWakeLock();
      return;
    }

    const wakeLockApi =
      typeof navigator === 'undefined'
        ? undefined
        : (navigator as Navigator & { wakeLock?: ScreenWakeLockApi }).wakeLock;

    if (!wakeLockApi) {
      wakeLockStatus = 'unsupported';
      releaseScreenWakeLock();
      return;
    }

    if (typeof document === 'undefined' || document.visibilityState !== 'visible') {
      wakeLockStatus = 'idle';
      releaseScreenWakeLock();
      return;
    }

    let cancelled = false;
    wakeLockStatus = 'requesting';
    void wakeLockApi
      .request('screen')
      .then((lock) => {
        if (
          cancelled ||
          visibilityRevision !== requestRevision ||
          activeSession?.status !== 'in_progress' ||
          document.visibilityState !== 'visible'
        ) {
          if (!lock.released) void lock.release().catch(() => undefined);
          return;
        }

        screenWakeLock = lock;
        wakeLockStatus = 'active';
        lock.addEventListener(
          'release',
          () => {
            if (screenWakeLock !== lock) return;
            screenWakeLock = null;
            wakeLockStatus = 'idle';
            visibilityRevision += 1;
          },
          { once: true }
        );
      })
      .catch(() => {
        if (!cancelled) wakeLockStatus = 'unavailable';
      });

    return () => {
      cancelled = true;
      releaseScreenWakeLock();
    };
  });
  const adaptiveRecommendationViews = $derived(
    resolveAdaptiveRecommendationFeedback({
      recommendations: adaptiveSnapshot?.recommendations ?? [],
      feedback: adaptiveFeedbackRecords
    })
  );
  const adaptiveRecommendations = $derived(
    adaptiveRecommendationViews.slice(0, 6)
  );

  async function loadActiveEvidence(sessionId: string) {
    activeEvidenceLoading = true;
    activeEvidenceLoadError = '';
    try {
      activeEvidence = await listActivePracticeEvidence(sessionId);
    } catch (cause) {
      activeEvidenceLoadError =
        cause instanceof Error
          ? cause.message
          : 'Could not load this session’s exercise observations.';
    } finally {
      activeEvidenceLoading = false;
    }
  }

  async function refreshAdaptivePractice() {
    adaptiveLoading = true;
    adaptiveLoadError = '';
    try {
      const [snapshot, feedback] = await Promise.all([
        loadActiveAdaptivePracticeSnapshot(),
        loadActiveAdaptiveRecommendationFeedback()
      ]);
      adaptiveSnapshot = snapshot;
      adaptiveFeedbackRecords = feedback;
    } catch {
      adaptiveSnapshot = null;
      adaptiveLoadError =
        'Adaptive practice suggestions could not be loaded from local learner records.';
    } finally {
      adaptiveLoading = false;
    }
  }

  async function refresh() {
    sessions = await listActivePracticeSessions();
    const current = sessions.find(
      (session) =>
        session.status === 'in_progress' || session.status === 'paused'
    );
    if (current) {
      await loadActiveEvidence(current.id);
    } else {
      activeEvidence = [];
      activeEvidenceLoadError = '';
    }
    await refreshAdaptivePractice();
  }

  async function refreshPracticeData() {
    loading = true;
    historyError = '';
    try {
      await refresh();
    } catch {
      historyError =
        'Your local practice history could not be loaded. Check browser storage, then try again.';
    } finally {
      loading = false;
    }
  }

  onMount(() => {
    const clock = window.setInterval(() => (now = Date.now()), 1000);
    const handleVisibilityChange = () => {
      visibilityRevision += 1;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    const query = new URLSearchParams(window.location.search);
    const requestedMinutes = Number(query.get('minutes'));
    const hasRequestedMinutes =
      query.has('minutes') &&
      Number.isSafeInteger(requestedMinutes) &&
      requestedMinutes >= 5 &&
      requestedMinutes <= 180;
    if (hasRequestedMinutes) plannedMinutes = requestedMinutes;

    const requestedFocus = query.get('focus')?.trim();
    if (requestedFocus) focus = requestedFocus.slice(0, 180);
    if (query.get('source') === 'today-plan') {
      planContext = 'Your Today practice plan is ready to review.';
    } else if (query.get('source') === 'today-task') {
      planContext = 'Your selected practice task is ready.';
    }

    void loadActiveLearnerProfile()
      .then((profile) => {
        routines = profile.preferences.practiceRoutines ?? [];
        routineLoading = false;
        if (!hasRequestedMinutes) {
          plannedMinutes = profile.preferences.practiceMinutes ?? 20;
        }
      })
      .catch(() => {
        routineLoading = false;
        routineError = 'Saved routines could not be loaded from this device.';
        // Keep the safe 20-minute fallback when the local profile is unavailable.
      });

    void refreshPracticeData();
    return () => {
      window.clearInterval(clock);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      releaseScreenWakeLock();
    };
  });

  function clearHistoryFilters() {
    historyQuery = '';
    historyStatus = 'all';
    historyDateRange = 'all';
  }


  function resetRoutineEditor() {
    editingRoutineId = null;
    routineName = '';
    routineFocus = '';
    routineExercises = [];
    routineError = '';
  }

  function editRoutine(routine: PracticeRoutine) {
    editingRoutineId = routine.id;
    routineName = routine.name;
    routineFocus = routine.focus ?? '';
    routineExercises = routine.exercises.map((exercise) => ({ ...exercise }));
    routineError = '';
  }

  function addRoutineExercise() {
    if (routineExercises.length >= 12) {
      routineError = 'A routine can contain at most 12 exercises.';
      return;
    }
    routineExercises = [
      ...routineExercises,
      { id: crypto.randomUUID(), name: '', minutes: 5 }
    ];
    routineError = '';
  }

  function removeRoutineExercise(exerciseId: string) {
    routineExercises = routineExercises.filter((exercise) => exercise.id !== exerciseId);
  }

  function moveRoutineExercise(exerciseId: string, direction: -1 | 1) {
    const index = routineExercises.findIndex((exercise) => exercise.id === exerciseId);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= routineExercises.length) return;
    const next = [...routineExercises];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    routineExercises = next;
  }

  async function saveRoutine() {
    routineError = '';
    const existing = routines.find((routine) => routine.id === editingRoutineId);
    const candidate = practiceRoutineSchema.safeParse({
      id: existing?.id ?? crypto.randomUUID(),
      name: routineName,
      focus: routineFocus.trim() || null,
      exercises: routineExercises,
      createdAt: existing?.createdAt ?? Date.now(),
      updatedAt: Date.now()
    });
    if (!candidate.success) {
      routineError = candidate.error.issues[0]?.message ?? 'Review the routine details.';
      return;
    }

    routineSaving = true;
    try {
      const profile = await loadActiveLearnerProfile();
      const current = profile.preferences.practiceRoutines ?? [];
      if (!existing && current.length >= 12) {
        routineError = 'You can save up to 12 routines. Remove one before adding another.';
        return;
      }
      const next = existing
        ? current.map((routine) => routine.id === existing.id ? candidate.data : routine)
        : [...current, candidate.data];
      const updated = await saveActiveLearnerPreferences({
        ...profile.preferences,
        practiceRoutines: next
      });
      routines = updated.preferences.practiceRoutines ?? next;
      resetRoutineEditor();
      routineNotice = existing ? 'Routine updated on this device.' : 'Routine saved on this device.';
    } catch (cause) {
      routineError = cause instanceof Error ? cause.message : 'Could not save this routine.';
    } finally {
      routineSaving = false;
    }
  }

  async function deleteRoutine(routineId: string) {
    routineError = '';
    routineSaving = true;
    try {
      const profile = await loadActiveLearnerProfile();
      const next = (profile.preferences.practiceRoutines ?? []).filter(
        (routine) => routine.id !== routineId
      );
      const updated = await saveActiveLearnerPreferences({
        ...profile.preferences,
        practiceRoutines: next
      });
      routines = updated.preferences.practiceRoutines ?? next;
      if (selectedRoutineId === routineId) selectedRoutineId = null;
      if (editingRoutineId === routineId) resetRoutineEditor();
      routineNotice = 'Routine removed from this device.';
    } catch (cause) {
      routineError = cause instanceof Error ? cause.message : 'Could not remove this routine.';
    } finally {
      routineSaving = false;
    }
  }

  function selectRoutine(routine: PracticeRoutine) {
    selectedRoutineId = selectedRoutineId === routine.id ? null : routine.id;
    if (selectedRoutineId) {
      plannedMinutes = routine.exercises.reduce((total, exercise) => total + exercise.minutes, 0);
      focus = routine.focus ?? routine.name;
      selectedAuthoredScopeKey = '';
    }
  }

  async function startSession() {
    error = '';
    notice = '';
    const routine = selectedRoutine;
    const routineSnapshot = routine ? createPracticeRoutineSnapshot(routine) : null;
    const minutes = routine
      ? routineSnapshot!.exercises.reduce((total, exercise) => total + exercise.minutes, 0)
      : (plannedMinutes ?? null);
    if (
      minutes !== null &&
      (!Number.isSafeInteger(minutes) || minutes < 5 || minutes > 180)
    ) {
      error =
        'Choose a whole-number plan between 5 and 180 minutes, or leave it blank.';
      return;
    }

    saving = true;
    const authoredScope = selectedAuthoredScope;
    try {
      await startActivePracticeSession({
        plannedMinutes: minutes,
        focus: (focus.trim() || routine?.name) ?? null,
        authoredPracticeScope: routine ? null : authoredScope
          ? {
              curriculumReleaseId: PRACTICE_TAXONOMY_RELEASE_ID,
              lessonId: authoredScope.lessonId,
              exerciseId: authoredScope.exerciseId
            }
          : null,
        routineSnapshot
      });
      selectedRoutineId = null;
      exerciseName = authoredScope?.exerciseTitle ?? '';
      selectedAuthoredScopeKey = '';
      focus = '';
      reflection = '';
      nextTarget = '';
      await refresh();
      await tick();
      sessionHeading?.focus();
      notice = routine
        ? `Practice session started with ${routine.name}. Follow the saved sequence; session time is tracked locally.`
        : 'Practice session started. Elapsed session time is tracked locally.';
    } catch (cause) {
      error =
        cause instanceof Error
          ? cause.message
          : 'Could not start the practice session.';
    } finally {
      saving = false;
    }
  }

  async function togglePauseResume() {
    if (!activeSession) return;
    error = '';
    saving = true;
    try {
      if (activeSession.status === 'paused') {
        await resumeActivePracticeSession(activeSession.id);
        notice =
          'Session resumed. Paused time is excluded from active-session time.';
      } else {
        await pauseActivePracticeSession(activeSession.id);
        notice =
          'Session paused. Your accumulated active time has been saved.';
      }
      await refresh();
      await tick();
      sessionHeading?.focus();
    } catch (cause) {
      error =
        cause instanceof Error
          ? cause.message
          : 'Could not update the practice session.';
    } finally {
      saving = false;
    }
  }

  async function saveExerciseObservation() {
    if (!activeSession) return;
    evidenceError = '';
    evidenceNotice = '';

    const name = exerciseName.trim();
    if (!name || name.length > 160) {
      evidenceError = 'Enter an exercise or drill name (up to 160 characters).';
      return;
    }
    if (
      typeof repetitions !== 'number' ||
      !Number.isSafeInteger(repetitions) ||
      repetitions < 0 ||
      repetitions > 100_000
    ) {
      evidenceError = 'Enter total repetitions as a whole number from 0 to 100,000.';
      return;
    }
    if (
      typeof cleanRepetitions !== 'number' ||
      !Number.isSafeInteger(cleanRepetitions) ||
      cleanRepetitions < 0 ||
      cleanRepetitions > 100_000
    ) {
      evidenceError = 'Enter clean repetitions as a whole number from 0 to 100,000.';
      return;
    }
    if (cleanRepetitions > repetitions) {
      evidenceError = 'Clean repetitions cannot exceed total repetitions.';
      return;
    }
    if (
      tempoBpm !== undefined &&
      (!Number.isSafeInteger(tempoBpm) || tempoBpm < 20 || tempoBpm > 300)
    ) {
      evidenceError = 'Tempo must be a whole number between 20 and 300 BPM.';
      return;
    }
    if (
      exerciseDifficulty !== undefined &&
      (!Number.isSafeInteger(exerciseDifficulty) ||
        exerciseDifficulty < 1 ||
        exerciseDifficulty > 5)
    ) {
      evidenceError = 'Difficulty must be a whole number from 1 to 5.';
      return;
    }

    evidenceSaving = true;
    try {
      await recordActivePracticeEvidence({
        sessionId: activeSession.id,
        exerciseId: name,
        repetitions,
        cleanRepetitions,
        tempoBpm: tempoBpm ?? null,
        difficulty: exerciseDifficulty ?? null
      });
      exerciseName = '';
      repetitions = undefined;
      cleanRepetitions = undefined;
      tempoBpm = undefined;
      exerciseDifficulty = undefined;
      await loadActiveEvidence(activeSession.id);
      await refreshAdaptivePractice();
      evidenceNotice = 'Exercise observation saved on this device.';
    } catch (cause) {
      evidenceError =
        cause instanceof Error
          ? cause.message
          : 'Could not save this exercise observation.';
    } finally {
      evidenceSaving = false;
    }
  }

  async function loadHistoryEvidence(sessionId: string) {
    historyEvidenceSessionId = sessionId;
    historyEvidence = [];
    historyEvidenceError = '';
    historyEvidenceLoadingSessionId = sessionId;
    try {
      const observations = await listActivePracticeEvidence(sessionId);
      if (historyEvidenceSessionId === sessionId) {
        historyEvidence = observations;
      }
    } catch (cause) {
      if (historyEvidenceSessionId === sessionId) {
        historyEvidenceError =
          cause instanceof Error
            ? cause.message
            : 'Could not load this session’s exercise observations.';
      }
    } finally {
      if (historyEvidenceLoadingSessionId === sessionId) {
        historyEvidenceLoadingSessionId = null;
      }
    }
  }

  async function toggleHistoryEvidence(sessionId: string) {
    if (historyEvidenceSessionId === sessionId) {
      historyEvidenceSessionId = null;
      historyEvidence = [];
      historyEvidenceError = '';
      return;
    }
    await loadHistoryEvidence(sessionId);
  }

  async function finishSession() {
    if (!activeSession) return;
    error = '';
    saving = true;
    try {
      await finishActivePracticeSession(activeSession.id, {
        reflection: reflection.trim() || null,
        nextTarget: nextTarget.trim() || null
      });
      await refresh();
      notice =
        'Session saved. Elapsed session time is activity history, not verified active practice or a skill assessment.';
      reflection = '';
      nextTarget = '';
      await tick();
      sessionNotice?.focus();
    } catch (cause) {
      error =
        cause instanceof Error
          ? cause.message
          : 'Could not save the practice session.';
    } finally {
      saving = false;
    }
  }


  function openRecommendedPractice(event: MouseEvent, recommendation: AdaptivePracticeRecommendation) {
    event.preventDefault();
    const query = new URLSearchParams({
      focus: recommendation.title.slice(0, 180),
      source: 'recommended-focus'
    });
    window.location.assign(resolve('/practice') + '?' + query.toString() + '#practice-session');
  }

  async function quickLogAttempt(kind: 'clean' | 'correction') {
    if (!activeSession || evidenceSaving || saving) return;
    evidenceSaving = true;
    evidenceError = '';
    evidenceNotice = '';
    const exerciseId =
      exerciseName.trim() || activeSession.focus?.trim() || 'Practice attempt';
    try {
      await recordActivePracticeEvidence({
        sessionId: activeSession.id,
        exerciseId: exerciseId.slice(0, 160),
        repetitions: 1,
        cleanRepetitions: kind === 'clean' ? 1 : 0,
        tempoBpm: tempoBpm ?? null,
        difficulty: exerciseDifficulty ?? null
      });
      await loadActiveEvidence(activeSession.id);
      await refreshAdaptivePractice();
      evidenceNotice =
        kind === 'clean'
          ? 'One clean attempt was recorded as a learner-entered observation.'
          : 'One attempt needing correction was recorded as a learner-entered observation.';
    } catch (cause) {
      evidenceError =
        cause instanceof Error
          ? cause.message
          : 'Could not save this quick practice observation.';
    } finally {
      evidenceSaving = false;
    }
  }

  async function saveAdaptiveRecommendationFeedback(
    recommendation: AdaptivePracticeRecommendation,
    action: AdaptiveRecommendationFeedbackRecord['action'],
    correction: AdaptiveRecommendationFeedbackRecord['correction'] = null
  ) {
    adaptiveError = '';
    adaptiveFeedbackSavingId = recommendation.id;
    try {
      await recordActiveAdaptiveRecommendationFeedback({
        recommendationId: recommendation.id,
        targetType: recommendation.targetType,
        targetId: recommendation.targetId,
        reasonCodes: recommendation.reasonCodes,
        action,
        correction
      });
      await refreshAdaptivePractice();
      notice = 'Your recommendation feedback was saved on this device.';
    } catch (cause) {
      adaptiveError =
        cause instanceof Error
          ? cause.message
          : 'Could not save your recommendation feedback.';
    } finally {
      adaptiveFeedbackSavingId = null;
    }
  }

  function adaptiveEvidenceLabel(
    recommendation: AdaptivePracticeRecommendation
  ) {
    if (recommendation.evidenceType === 'assessment') {
      return `${recommendation.evidenceCount} assessment(s)`;
    }
    if (recommendation.evidenceType === 'supporting_probe') {
      return `${recommendation.evidenceCount} supporting probe attempt(s)`;
    }
    if (recommendation.evidenceType === 'learner_observation') {
      return `${recommendation.evidenceCount} learner notes`;
    }
    return 'No whole-skill assessment yet';
  }

  function durationLabel(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;
    return minutes > 0
      ? `${minutes} min ${remaining} sec`
      : `${remaining} sec`;
  }

  function dateLabel(timestamp: number) {
    return new Date(timestamp).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  }

  function observationTempoLabel(observation: PracticeEvidenceRecord) {
    return observation.tempoBpm === null
      ? 'Tempo not recorded'
      : `${observation.tempoBpm} BPM`;
  }
</script>

<svelte:head>
  <title>Practice Studio — GuitarLab</title>
  <meta
    name="description"
    content="Start and save private, device-local guitar practice sessions and exercise observations."
  />
</svelte:head>

<main id="main-content" tabindex="-1" class="practice-page">
  <header class="top">
    <a href={resolve('/')} aria-label="Back to Today">
      <Icon name="arrow-left" size={14} /> Today
    </a>
    <span>YOUR PERSONAL PRACTICE SPACE</span>
  </header>

  <section class="intro">
    <p class="eyebrow">YOUR PRACTICE SPACE</p>
    <h1>Make practice <em>count.</em></h1>
    <p>
      Choose one thing to practise. Start the timer, note what you notice, and
      choose one next step. Your notes stay on this device.
    </p>
  </section>



  {#if error}
    <p class="message error" role="alert">{error}</p>
  {/if}
  {#if historyError}
    <div class="message error recovery-message" role="alert">
      <p>{historyError}</p>
      <div class="recovery-actions">
        <button class="text-button" type="button" onclick={() => void refreshPracticeData()} disabled={loading}>
          Try again
        </button>
        <a href={resolve('/')}>Return to Today</a>
      </div>
    </div>
  {/if}
  {#if notice}
    <p class="message" role="status" tabindex="-1" bind:this={sessionNotice}>{notice}</p>
  {/if}

  {#if loading}
    <p class="panel" role="status">Loading your practice history…</p>
  {:else}
    <section class="panel" aria-labelledby="session-heading">
      <p class="eyebrow">SESSION</p>
      {#if planContext}
        <p class="plan-context" role="status">
          {planContext} Review the duration and focus below, then choose Start practice when you are ready. No session has started yet.
        </p>
      {/if}
      {#if activeSession}
        <h2 id="session-heading" tabindex="-1" bind:this={sessionHeading}>
          {activeSession.status === 'paused'
            ? 'Your session is paused'
            : activeSession.focus || 'Your session is in progress'}
        </h2>
        <p class="muted">
          Started {dateLabel(activeSession.startedAt)}. Paused intervals are
          excluded from the active-time total.
        </p>
        {#if wakeLockStatus === 'unsupported' || wakeLockStatus === 'unavailable'}
          <p class="wake-lock-hint" role="status">
            This browser cannot keep the screen awake right now. Your session will still save normally.
          </p>
        {/if}
        <p class="elapsed-label">ACTIVE PRACTICE TIME</p>
        <p
          class="elapsed"
          role="timer"
          aria-label="Active practice time"
          aria-live="off"
        >
          {durationLabel(
            activeSession.actualDurationSeconds +
              (activeSession.status === 'in_progress'
                ? Math.max(
                    0,
                    Math.floor(
                      (now -
                        (activeSession.activeStartedAt ??
                          activeSession.startedAt)) /
                        1000
                    )
                  )
                : 0)
          )}
        </p>
        <div class="session-actions" role="group" aria-label="Active session actions">
          <button
            class="primary secondary session-finish-action"
            type="submit"
            form="finish-session-form"
            disabled={saving || evidenceSaving}
          >
            Finish session
          </button>
          <button
            class="primary"
            type="button"
            onclick={togglePauseResume}
            disabled={saving || evidenceSaving}
          >
            {saving
              ? 'Saving…'
              : activeSession.status === 'paused'
                ? 'Resume session'
                : 'Pause session'}
          </button>
        </div>

        {#if activeSession.focus}
          <p><strong>Focus:</strong> {activeSession.focus}</p>
        {/if}
        {#if activeSession.plannedMinutes}
          <p><strong>Plan:</strong> {activeSession.plannedMinutes} minutes</p>
        {/if}
        {#if activeSession.routineSnapshot}
          <section class="routine-run" aria-labelledby="routine-run-heading">
            <p class="eyebrow">SAVED ROUTINE · SESSION SNAPSHOT</p>
            <h3 id="routine-run-heading">{activeSession.routineSnapshot.name}</h3>
            <ol>
              {#each activeSession.routineSnapshot.exercises as exercise (exercise.id)}
                <li>
                  <span>{exercise.name}</span>
                  <strong>{exercise.minutes} min</strong>
                </li>
              {/each}
            </ol>
            <p class="muted">This is the sequence and timing saved when the session began. It remains unchanged if you edit the reusable routine later.</p>
          </section>
        {/if}
        {#if activeSession.primaryExerciseId}
          <p class="authored-session-link">
            <strong>Linked exercise:</strong>
            {activeSessionAuthoredScope
              ? activeSessionAuthoredScope.lessonTitle + ' — ' + activeSessionAuthoredScope.exerciseTitle
              : 'Reviewed curriculum exercise'}
          </p>
        {:else}
          <p class="muted authored-session-link">
            General session — exercise observations will remain unlinked to authored curriculum.
          </p>
        {/if}

        <div class="session-tool-links" role="group" aria-label="Session tools">
          <a class="session-tool-link" href={resolve('/tools/metronome')} target="_blank" rel="noopener noreferrer">Open metronome in a new tab</a>
          <a class="session-tool-link" href={resolve('/tools/tuner')} target="_blank" rel="noopener noreferrer">Open tuner in a new tab</a>
        </div>

        <section class="quick-log" aria-label="Quick practice observations">
          <h3>Quick log</h3>
          <p>Capture a quick note about an attempt while you practise.</p>
          <div class="quick-log-actions">
            <button type="button" class="quick-log-clean" onclick={() => void quickLogAttempt('clean')} disabled={evidenceSaving || saving}>
              + Clean attempt
            </button>
            <button type="button" class="quick-log-correction" onclick={() => void quickLogAttempt('correction')} disabled={evidenceSaving || saving}>
              + Needs correction
            </button>
          </div>
        </section>

        <section class="exercise-log" aria-labelledby="exercise-log-heading">
          <div class="section-heading">
            <div>
              <p class="eyebrow">EXERCISE LOG</p>
              <h3 id="exercise-log-heading">What did you work on?</h3>
            </div>
            <span class="count">{activeEvidence.length} observations</span>
          </div>
          <p class="muted">
            Add repetitions, clean repetitions, tempo or perceived difficulty when a
            more detailed practice note will help you plan your next session.
          </p>

          {#if evidenceError}
            <p class="message error" role="alert">{evidenceError}</p>
          {/if}
          {#if evidenceNotice}
            <p class="message" role="status">{evidenceNotice}</p>
          {/if}

          <form
            class="evidence-form"
            onsubmit={(event) => {
              event.preventDefault();
              void saveExerciseObservation();
            }}
          >
            <label for="exercise-name">Exercise or drill</label>
            <input
              id="exercise-name"
              type="text"
              maxlength="160"
              bind:value={exerciseName}
              placeholder="e.g. G major scale, alternate picking"
              required
            />

            <div class="field-grid">
              <div>
                <label for="repetitions">Total repetitions</label>
                <input
                  id="repetitions"
                  type="number"
                  min="0"
                  max="100000"
                  step="1"
                  bind:value={repetitions}
                  required
                />
              </div>
              <div>
                <label for="clean-repetitions">Clean repetitions</label>
                <input
                  id="clean-repetitions"
                  type="number"
                  min="0"
                  max="100000"
                  step="1"
                  bind:value={cleanRepetitions}
                  required
                />
              </div>
              <div>
                <label for="tempo-bpm">Tempo (BPM) <span>optional</span></label>
                <input
                  id="tempo-bpm"
                  type="number"
                  min="20"
                  max="300"
                  step="1"
                  bind:value={tempoBpm}
                  placeholder="Not recorded"
                />
              </div>
              <div>
                <label for="exercise-difficulty">
                  Difficulty (1–5) <span>optional</span>
                </label>
                <input
                  id="exercise-difficulty"
                  type="number"
                  min="1"
                  max="5"
                  step="1"
                  bind:value={exerciseDifficulty}
                  placeholder="Not recorded"
                />
              </div>
            </div>
            <button
              class="primary"
              type="submit"
              disabled={evidenceSaving || saving}
            >
              {evidenceSaving ? 'Saving observation…' : 'Save exercise observation'}
            </button>
          </form>

          {#if activeEvidenceLoading}
            <p class="muted" role="status">Loading saved observations…</p>
          {:else if activeEvidenceLoadError}
            <div class="message error recovery-message" role="alert">
              <p>{activeEvidenceLoadError}</p>
              <button class="text-button" type="button" onclick={() => void loadActiveEvidence(activeSession.id)} disabled={activeEvidenceLoading}>
                Try again
              </button>
            </div>
          {:else if activeEvidence.length > 0}
            <ul class="evidence-list active-evidence-list">
              {#each activeEvidence as observation (observation.id)}
                <li class="evidence-row">
                  <div>
                    <strong>{observation.exerciseId}</strong>
                    <p>
                      {observation.cleanRepetitions} clean /
                      {observation.repetitions} total repetitions
                    </p>
                    {#if observation.authoredExerciseId}
                      <p class="authored-observation-link">
                        Authored link: {observation.lessonId} ·
                        {observation.authoredExerciseId} ·
                        {observation.curriculumReleaseId} ·
                        {observation.practiceTaxonomyVersion}
                      </p>
                    {:else}
                      <p class="authored-observation-link">No authored curriculum link</p>
                    {/if}
                  </div>
                  <div class="evidence-meta">
                    <span>{observationTempoLabel(observation)}</span>
                    <span>
                      {observation.difficulty === null
                        ? 'Difficulty not recorded'
                        : `Difficulty ${observation.difficulty}/5`}
                    </span>
                    <span>{dateLabel(observation.recordedAt)}</span>
                  </div>
                </li>
              {/each}
            </ul>
          {:else}
            <p class="empty-inline">
              No exercise observations yet. Add one when you finish a drill.
            </p>
          {/if}
        </section>

        <form
          id="finish-session-form"
          class="finish-form"
          onsubmit={(event) => {
            event.preventDefault();
            void finishSession();
          }}
        >
          <div class="section-heading">
            <div>
              <p class="eyebrow">SESSION REVIEW</p>
              <h3>Leave yourself a useful note</h3>
            </div>
            <span class="count">Optional</span>
          </div>
          <label for="session-reflection">What felt better, or needs work?</label>
          <textarea
            id="session-reflection"
            rows="2"
            maxlength="2000"
            bind:value={reflection}
            placeholder="e.g. Chord changes were smoother when I relaxed my wrist."
          ></textarea>
          <label for="next-target">One next practice target</label>
          <textarea
            id="next-target"
            rows="2"
            maxlength="1000"
            bind:value={nextTarget}
            placeholder="e.g. Repeat G–C–D at 60 BPM for three minutes."
          ></textarea>
          <p class="muted">
            Both notes are optional. You can finish with one tap and add neither.
          </p>
          <button
            class="primary secondary"
            type="submit"
            disabled={saving || evidenceSaving}
          >
            {saving ? 'Saving…' : 'Finish and save session'}
          </button>
        </form>
      {:else}
        <h2 id="session-heading">Start a practice session</h2>
        <p class="muted">Choose a duration and focus. Nothing is recorded until you start.</p>
        <section class="saved-routines" aria-labelledby="saved-routines-heading">
          <div class="section-heading">
            <div>
              <p class="eyebrow">REUSABLE PRACTICE</p>
              <h3 id="saved-routines-heading">Your practice routines</h3>
            </div>
            <span class="count">{routines.length}/12 saved</span>
          </div>
          <p class="muted">
            Save an ordered set of exercises with time allocations, then reuse it for a future session. Routines stay in this learner profile on this device.
          </p>
          {#if routineNotice}
            <p class="message" role="status">{routineNotice}</p>
          {/if}
          {#if routineError}
            <p class="message error" role="alert">{routineError}</p>
          {/if}
          {#if routineLoading}
            <p class="muted" role="status">Loading saved routines…</p>
          {:else if routines.length > 0}
            <ul class="routine-list">
              {#each routines as routine (routine.id)}
                <li class:selected={selectedRoutineId === routine.id}>
                  <div class="routine-summary">
                    <strong>{routine.name}</strong>
                    <span>{routine.exercises.length} exercises · {routine.exercises.reduce((total, exercise) => total + exercise.minutes, 0)} minutes</span>
                    {#if routine.focus}
                      <p>{routine.focus}</p>
                    {/if}
                    <ol>
                      {#each routine.exercises as exercise (exercise.id)}
                        <li>{exercise.name} <span>{exercise.minutes} min</span></li>
                      {/each}
                    </ol>
                  </div>
                  <div class="routine-actions">
                    <button type="button" class="text-button" aria-pressed={selectedRoutineId === routine.id} onclick={() => selectRoutine(routine)}>
                      {selectedRoutineId === routine.id ? 'Selected' : 'Use routine'}
                    </button>
                    <button type="button" class="text-button" onclick={() => editRoutine(routine)} disabled={routineSaving}>Edit</button>
                    <button type="button" class="text-button" onclick={() => void deleteRoutine(routine.id)} disabled={routineSaving}>Delete</button>
                  </div>
                </li>
              {/each}
            </ul>
          {:else}
            <p class="empty-inline">No saved routines yet. Start a one-off session or build a reusable routine below.</p>
          {/if}

                  </section>
        <form
          class="start-form"
          onsubmit={(event) => {
            event.preventDefault();
            void startSession();
          }}
        >
          <label for="duration">Planned duration (minutes)</label>
          <input
            id="duration"
            type="number"
            min="5"
            max="180"
            step="1"
            bind:value={plannedMinutes}
            disabled={!!selectedRoutine}
          />
          {#if selectedRoutine}
            <p class="muted routine-selected-note">
              {selectedRoutine.name} supplies the {selectedRoutineMinutes}-minute session duration.
              <button type="button" class="text-button" onclick={() => { selectedRoutineId = null; }}>Use a custom duration instead</button>
            </p>
          {/if}
          <label for="authored-exercise">
            Link to an authored exercise <span>optional</span>
          </label>
          <select id="authored-exercise" bind:value={selectedAuthoredScopeKey} disabled={!!selectedRoutine}>
            <option value="">General session — no authored exercise link</option>
            {#each authoredPracticeScopes as scope (`${scope.lessonId}::${scope.exerciseId}`)}
              <option value={`${scope.lessonId}::${scope.exerciseId}`}>
                Week {scope.week} · {scope.lessonTitle} — {scope.exerciseTitle}
              </option>
            {/each}
          </select>
          <p class="muted">
            Choose a reviewed exercise when your session belongs to a specific lesson. General practice stays unlinked.
          </p>
          <label for="focus">What will you focus on? <span>optional</span></label>
          <input
            id="focus"
            maxlength="180"
            bind:value={focus}
            placeholder="e.g. Steady chord changes"
          />
          <button class="primary" type="submit" disabled={saving}>
            {saving ? 'Starting…' : 'Start practice'}
          </button>
        </form>
        <details class="routine-builder" open={!!editingRoutineId}>
          <summary>{editingRoutineId ? 'Editing saved routine' : 'Build a reusable routine'}</summary>
          <form class="routine-editor" aria-labelledby="routine-editor-heading" onsubmit={(event) => { event.preventDefault(); void saveRoutine(); }}>
            <h4 id="routine-editor-heading">{editingRoutineId ? 'Edit routine' : 'Create a routine'}</h4>
            <label for="routine-name">Routine name</label>
            <input id="routine-name" bind:value={routineName} maxlength="80" placeholder="e.g. Balanced daily practice" required />
            <label for="routine-focus">Main focus <span>optional</span></label>
            <input id="routine-focus" bind:value={routineFocus} maxlength="180" placeholder="e.g. Build relaxed, steady fundamentals" />
            <div class="routine-editor-heading">
              <strong>Exercise sequence</strong>
              <span>{routineExercises.length}/12 · {routineDraftMinutes} min</span>
            </div>
            {#each routineExercises as exercise, index (exercise.id)}
              <div class="routine-exercise-row">
                <label>
                  <span class="visually-hidden">Exercise {index + 1} name</span>
                  <input bind:value={exercise.name} maxlength="160" placeholder="Exercise {index + 1}" required />
                </label>
                <label>
                  <span class="visually-hidden">Minutes for exercise {index + 1}</span>
                  <input type="number" bind:value={exercise.minutes} min="1" max="180" step="1" aria-label="Minutes for exercise {index + 1}" required />
                </label>
                <div class="routine-order-actions" role="group" aria-label="Reorder exercise {index + 1}">
                  <button type="button" class="text-button" aria-label="Move exercise {index + 1} up" onclick={() => moveRoutineExercise(exercise.id, -1)} disabled={index === 0}>↑</button>
                  <button type="button" class="text-button" aria-label="Move exercise {index + 1} down" onclick={() => moveRoutineExercise(exercise.id, 1)} disabled={index === routineExercises.length - 1}>↓</button>
                  <button type="button" class="text-button" aria-label="Remove exercise {index + 1}" onclick={() => removeRoutineExercise(exercise.id)}>×</button>
                </div>
              </div>
            {/each}
            <p class="muted">Add at least one exercise. A routine must total 5–180 minutes. The saved order is used when you start a session.</p>
            <div class="routine-editor-actions">
              <button type="button" class="text-button" onclick={addRoutineExercise} disabled={routineExercises.length >= 12 || routineSaving}>Add exercise</button>
              <button type="submit" class="primary" disabled={routineSaving}>{routineSaving ? 'Saving…' : editingRoutineId ? 'Save changes' : 'Save routine'}</button>
              {#if editingRoutineId}
                <button type="button" class="text-button" onclick={resetRoutineEditor} disabled={routineSaving}>Cancel</button>
              {/if}
            </div>
          </form>
        </details>
      {/if}
    </section>

  <section class="adaptive-panel" aria-labelledby="adaptive-heading">
    <div class="adaptive-heading">
      <div>
        <p class="eyebrow">EVIDENCE-AWARE GUIDANCE</p>
        <h2 id="adaptive-heading">Suggested focus</h2>
        <p class="muted">
          Suggestions reflect lesson work and recorded assessments. They can
          guide what to practise next, but practice time alone does not change a
          skill state.
        </p>
      </div>

    </div>

    {#if adaptiveError}
      <p class="message error" role="alert">{adaptiveError}</p>
    {/if}
    {#if adaptiveLoading}
      <p class="muted" role="status">Loading your learning evidence…</p>
    {:else if adaptiveLoadError}
      <div class="message error recovery-message" role="alert">
        <p>{adaptiveLoadError}</p>
        <button class="text-button" type="button" onclick={() => void refreshAdaptivePractice()} disabled={adaptiveLoading}>
          Try again
        </button>
      </div>
    {:else if adaptiveRecommendations.length > 0}
      <ol class="adaptive-list">
        {#each adaptiveRecommendations as item (item.recommendation.id)}
          {@const recommendation = item.recommendation}
          <li
            data-recommendation-id={item.recommendation.id}
            data-target-type={item.recommendation.targetType}
            data-target-id={item.recommendation.targetId}
          >
            <div class="recommendation-main">
              <span class="recommendation-type">
                {recommendation.targetType === 'skill' ? 'SKILL' : 'EXERCISE'}
              </span>
              <strong>{recommendation.title}</strong>
              <p>{recommendation.explanation}</p>
              {#if item.feedback?.correction === 'too_difficult'}
                <p class="feedback-guidance" role="status">
                  You asked for an easier starting step. Keep this focus, but
                  reduce the tempo, simplify the shape or practise a smaller part.
                </p>
              {/if}
              <a class="recommendation-practice" href={resolve('/practice')} onclick={(event) => openRecommendedPractice(event, recommendation)}>
                Practise this <Icon name="arrow-right" size={14} />
              </a>
              <div class="recommendation-actions" aria-label={`Feedback for ${recommendation.title}`}>
                <button
                  class="text-button"
                  type="button"
                  disabled={adaptiveFeedbackSavingId === recommendation.id}
                  onclick={() => void saveAdaptiveRecommendationFeedback(recommendation, 'dismiss')}
                >
                  Dismiss
                </button>
                <button
                  class="text-button"
                  type="button"
                  disabled={adaptiveFeedbackSavingId === recommendation.id}
                  onclick={() => void saveAdaptiveRecommendationFeedback(recommendation, 'correct', 'already_confident')}
                >
                  I’m confident
                </button>
                <button
                  class="text-button"
                  type="button"
                  disabled={adaptiveFeedbackSavingId === recommendation.id}
                  onclick={() => void saveAdaptiveRecommendationFeedback(recommendation, 'correct', 'too_difficult')}
                >
                  Make it easier
                </button>
                <button
                  class="text-button"
                  type="button"
                  disabled={adaptiveFeedbackSavingId === recommendation.id}
                  onclick={() => void saveAdaptiveRecommendationFeedback(recommendation, 'correct', 'not_relevant')}
                >
                  Not relevant
                </button>
              </div>
            </div>
            <span class="recommendation-evidence">
              {adaptiveEvidenceLabel(recommendation)}
            </span>
          </li>
        {/each}
      </ol>
    {:else}
      <p class="empty-inline">
        {adaptiveSnapshot?.recommendations.length
          ? 'No active suggestions remain after your feedback. New assessment or exercise evidence can bring a focus back.'
          : 'No current priority has been identified. Continue your next lesson or record an assessment when you are ready.'}
      </p>
    {/if}

    {#if !adaptiveLoading && adaptiveSnapshot && adaptiveSnapshot.categoryCoverage.length > 0}
      <div class="adaptive-coverage">
        <p class="eyebrow">ASSESSMENT COVERAGE FOR SKILLS REACHED SO FAR</p>
        <div class="coverage-list">
          {#each adaptiveSnapshot.categoryCoverage as category (category.category)}
            <span>
              <strong>{getSkillCategoryDisplayName(category.category)}</strong>
              {category.assessedSkills} of {category.totalSkills} assessed
            </span>
          {/each}
        </div>
      </div>
    {/if}
    {#if !adaptiveLoading && adaptiveSnapshot && adaptiveSnapshot.practiceExposureCoverage.length > 0}
      <details class="adaptive-analytics">
        <summary>Authored exercise exposure coverage</summary>
        <p class="adaptive-analytics-note">
          Counts distinct tagged exercises with at least one observation linked
          to the exact authored lesson, exercise and taxonomy version. Unlinked
          historical notes are excluded. This is activity coverage, not accuracy,
          completion or skill mastery; repetitions do not increase the count.
        </p>
        <div class="coverage-list">
          {#each adaptiveSnapshot.practiceExposureCoverage as coverage (coverage.category + ':' + coverage.dimensionId)}
            <span>
              <strong>
                {coverage.category === 'fret_position'
                  ? 'Fret position'
                  : coverage.category}
                · {coverage.label}
              </strong>
              {coverage.observedExerciseCount} of {coverage.availableExerciseCount}
              tagged exercises observed
              {#if coverage.observedSessionCount > 0}
                · {coverage.observedSessionCount} session(s)
              {/if}
            </span>
          {/each}
        </div>
      </details>
    {/if}
    {#if !adaptiveLoading && adaptiveSnapshot && adaptiveSnapshot.skillAnalytics.length > 0}
      <details class="adaptive-analytics">
        <summary>Measured scores and item outcomes by skill</summary>
        <p class="adaptive-analytics-note">
          Whole-skill score summaries use measured assessment scores (0–100);
          supporting-probe scores are not mixed into them. Item outcomes are
          summarised separately within the same instrument definition, version and
          scoring rule. Inconclusive responses are counted but excluded from item
          accuracy. Supporting probes can guide targeted practice, but cannot
          establish or change whole-skill mastery. Score spread is standard
          deviation; a trend requires four comparable scores from the same
          assessment kind.
        </p>
        <ul class="analytics-list">
          {#each adaptiveSnapshot.skillAnalytics as skill (skill.skillId)}
            <li>
              <div class="analytics-skill">
                <strong>{skill.displayName}</strong>
                <span>{getSkillCategoryDisplayName(skill.category)}</span>
              </div>
              {#if skill.measuredScoreMean === null}
                <p>No measured score evidence yet.</p>
              {:else}
                <p>
                  {skill.measuredScoreCount} comparable measured score(s) ·
                  mean {skill.measuredScoreMean.toFixed(1)}/100 ·
                  spread {skill.measuredScoreSpread?.toFixed(1) ?? '—'} points
                  (standard deviation) · latest {skill.latestMeasuredScore}/100
                </p>
              {/if}
              <p class="analytics-trend">
                {#if skill.measuredScoreTrend === 'improving'}
                  Improving: +{Math.round(skill.measuredScoreTrendDelta ?? 0)} points
                  between the earlier and recent score pairs.
                {:else if skill.measuredScoreTrend === 'declining'}
                  Declining: {Math.round(skill.measuredScoreTrendDelta ?? 0)} points
                  between the earlier and recent score pairs.
                {:else if skill.measuredScoreTrend === 'stable'}
                  Broadly steady: {Math.round(skill.measuredScoreTrendDelta ?? 0)} points
                  between the earlier and recent score pairs.
                {:else}
                  Trend unavailable; four comparable measured scores are needed.
                {/if}
              </p>
              {#if skill.itemEvidenceGroups.length > 0}
                {#each skill.itemEvidenceGroups as group (group.definitionId + ':' + group.definitionVersion + ':' + group.scoringRuleVersion + ':' + group.decisionScope)}
                  <p class="analytics-item-evidence">
                    {group.definitionId} v{group.definitionVersion} ·
                    {group.correctItemCount} correct / {group.answeredItemCount} scored item response(s) ·
                    {group.accuracyPercent === null ? 'Item accuracy unavailable' : `${group.accuracyPercent.toFixed(1)}% item accuracy`} ·
                    {group.inconclusiveItemCount} inconclusive excluded
                  </p>
                  {#if group.decisionScope === 'supporting_probe'}
                    <p class="analytics-item-evidence">
                      Supporting probe only; this evidence cannot establish or change whole-skill mastery.
                    </p>
                  {/if}
                  {#each group.items as item (group.definitionId + ':' + group.definitionVersion + ':' + item.itemId)}
                    {#each item.responseMismatches as mismatch (mismatch.code)}
                      <p class="analytics-item-evidence" role="status">
                        Explicit interval response contrast: expected
                        {mismatch.expectedResponse.replaceAll('_', ' ')} but selected
                        {mismatch.selectedResponse.replaceAll('_', ' ')}
                        ({mismatch.count} response{mismatch.count === 1 ? '' : 's'}).
                        This records the chosen option only; it does not diagnose a misconception or affect mastery.
                      </p>
                    {/each}
                    {#if item.consecutiveIncorrectCount >= 2}
                      <p class="analytics-item-evidence" role="status">
                        Same item answered incorrectly {item.consecutiveIncorrectCount} times consecutively. This raises the focused-practice priority.
                      </p>
                    {/if}
                  {/each}
                {/each}
              {:else}
                <p class="analytics-item-evidence">
                  Item-level accuracy unavailable; no structured item outcomes have been recorded.
                </p>
              {/if}
            </li>
          {/each}
        </ul>
      </details>
    {/if}
    </section>

    <section class="history" id="practice-history" aria-labelledby="history-heading">
      <div class="history-heading">
        <div>
          <p class="eyebrow">YOUR RECORD</p>
          <h2 id="history-heading">Practice history</h2>
        </div>
        <span>{sessions.length} sessions</span>
      </div>
      {#if sessions.length === 0}
        <div class="empty">
          <h3>Your practice history starts here.</h3>
          <p>
            Completed sessions will appear here. A planned duration is not
            counted as actual practice.
          </p>
        </div>
      {:else}
        <div class="history-filters" aria-label="Filter practice history">
          <div class="history-search">
            <label for="history-search">Search your notes</label>
            <input
              id="history-search"
              type="search"
              bind:value={historyQuery}
              placeholder="Focus, reflection or next target"
            />
          </div>
          <div>
            <label for="history-status">Session status</label>
            <select id="history-status" bind:value={historyStatus}>
              <option value="all">All statuses</option>
              <option value="in_progress">In progress</option>
              <option value="paused">Paused</option>
              <option value="completed">Completed</option>
              <option value="abandoned">Abandoned</option>
            </select>
          </div>
          <div>
            <label for="history-date-range">Date range</label>
            <select id="history-date-range" bind:value={historyDateRange}>
              <option value="all">All time</option>
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
          </div>
        </div>
        <div class="history-result-count" role="status" aria-live="polite">
          Showing {filteredSessions.length} of {sessions.length} sessions
        </div>
        {#if filteredSessions.length === 0}
          <div class="empty" role="status">
            <h3>No sessions match these filters.</h3>
            <p>Try another search or clear the filters to see your full history.</p>
            <button class="text-button" type="button" onclick={clearHistoryFilters}>
              Clear filters
            </button>
          </div>
        {:else}
        <ul class="history-list">
          {#each filteredSessions as session (session.id)}
            <li class="history-item">
              <div class="history-main">
                <strong>{session.focus || 'Practice session'}</strong>
                <p>{dateLabel(session.startedAt)}</p>
                {#if session.reflection}
                  <p class="session-note">
                    <strong>Reflection:</strong> {session.reflection}
                  </p>
                {/if}
                {#if session.nextTarget}
                  <p class="session-note">
                    <strong>Next target:</strong> {session.nextTarget}
                  </p>
                {/if}
              </div>
              <div class="session-meta">
                <span
                  class:active={session.status === 'in_progress'}
                  class:paused={session.status === 'paused'}
                >
                  {session.status}
                </span>
                <strong>
                  {session.status === 'completed'
                    ? durationLabel(session.actualDurationSeconds)
                    : 'Not yet saved'}
                </strong>
                <button
                  class="text-button"
                  type="button"
                  aria-expanded={historyEvidenceSessionId === session.id}
                  onclick={() => void toggleHistoryEvidence(session.id)}
                >
                  {historyEvidenceSessionId === session.id
                    ? 'Hide exercise observations'
                    : 'Show exercise observations'}
                </button>
              </div>

              {#if historyEvidenceSessionId === session.id}
                <div class="history-evidence">
                  {#if historyEvidenceLoadingSessionId === session.id}
                    <p class="muted" role="status">Loading observations…</p>
                  {:else if historyEvidenceError}
                    <div class="message error recovery-message" role="alert">
                      <p>{historyEvidenceError}</p>
                      <button class="text-button" type="button" onclick={() => void loadHistoryEvidence(session.id)} disabled={historyEvidenceLoadingSessionId === session.id}>
                        Try again
                      </button>
                    </div>
                  {:else if historyEvidence.length > 0}
                    <ul class="evidence-list">
                      {#each historyEvidence as observation (observation.id)}
                        <li class="evidence-row">
                          <div>
                            <strong>{observation.exerciseId}</strong>
                            <p>
                              {observation.cleanRepetitions} clean /
                              {observation.repetitions} total repetitions
                            </p>
                          </div>
                          <div class="evidence-meta">
                            <span>{observationTempoLabel(observation)}</span>
                            <span>
                              {observation.difficulty === null
                                ? 'Difficulty not recorded'
                                : `Difficulty ${observation.difficulty}/5`}
                            </span>
                            <span>{dateLabel(observation.recordedAt)}</span>
                          </div>
                        </li>
                      {/each}
                    </ul>
                  {:else}
                    <p class="empty-inline">
                      No exercise observations were recorded for this session.
                    </p>
                  {/if}
                </div>
              {/if}
            </li>
          {/each}
        </ul>
        {/if}
      {/if}
    </section>
    <aside class="principle">
      <strong>Practice time is not mastery.</strong>
      <p>
        Active time counts only the time between starting or resuming and pausing or
        finishing. Repetition counts, clean repetitions, tempo and difficulty are
        practice notes; they do not establish skill mastery. Skill states come from
        separate assessments, not time spent practising.
      </p>
    </aside>
  {/if}
</main>

<style>
  .practice-page {
    max-width: 900px;
    margin: 0 auto;
    padding: 32px 24px 72px;
    color: var(--text);
  }

  .top {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    align-items: center;
    border-bottom: 1px solid var(--border);
    padding-bottom: 18px;
    font-size: 0.8rem;
  }

  .top a {
    color: inherit;
    text-decoration: none;
  }

  .top span,
  .eyebrow {
    font-size: 0.72rem;
    letter-spacing: 0.12em;
    color: var(--muted);
  }

  .intro {
    padding: 56px 0 28px;
    max-width: 660px;
  }

  .intro h1 {
    font-size: clamp(2.5rem, 7vw, 4.5rem);
    line-height: 1.02;
    margin: 12px 0;
  }

  .intro h1 em {
    color: var(--primary);
    font-family: Georgia, serif;
    font-weight: 400;
  }

  .intro > p:last-child,
  .muted {
    color: var(--muted);
    line-height: 1.65;
  }

  .elapsed-label {
    color: var(--muted);
    font-size: var(--font-size-metadata);
    font-weight: 700;
    letter-spacing: 0.1em;
    margin: 18px 0 0;
  }

  .elapsed {
    font-size: clamp(2rem, 6vw, 3rem);
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    margin: 4px 0 18px;
  }

  .adaptive-panel {
    margin: 18px 0 24px;
    border: 1px solid var(--border);
    border-radius: 18px;
    padding: 22px 24px;
    background: var(--surface);
  }

  .adaptive-heading {
    display: flex;
    justify-content: space-between;
    align-items: start;
    gap: 18px;
  }

  .adaptive-heading h2 {
    margin: 7px 0;
  }

  .adaptive-heading .muted,
  .adaptive-footnote {
    max-width: 720px;
    color: var(--muted);
    font-size: 0.88rem;
    line-height: 1.6;
  }

  .catalog-version,
  .recommendation-type,
  .recommendation-evidence {
    color: var(--muted);
    font-size: 0.75rem;
    white-space: nowrap;
  }

  .adaptive-list {
    display: grid;
    gap: 0;
    list-style: none;
    margin: 14px 0 0;
    padding: 0;
  }

  .adaptive-list li {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: 16px;
    border-top: 1px solid var(--border);
    padding: 13px 0;
  }

  .adaptive-list li > div {
    min-width: 0;
  }

  .recommendation-main {
    flex: 1;
  }

  .recommendation-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 14px;
    margin-top: 12px;
  }

  .recommendation-actions button:disabled {
    opacity: 0.55;
    cursor: wait;
  }

  .feedback-guidance {
    padding: 9px 11px;
    border-left: 2px solid var(--primary);
    background: var(--surface-raised);
  }

  .adaptive-list strong {
    display: block;
    margin: 3px 0;
    font-size: 0.95rem;
  }

  .adaptive-list p {
    margin: 4px 0 0;
    color: var(--muted);
    font-size: 0.85rem;
    line-height: 1.55;
  }

  .recommendation-type {
    letter-spacing: 0.08em;
    font-weight: 700;
  }

  .recommendation-evidence {
    padding-top: 4px;
    text-align: right;
  }

  .adaptive-coverage {
    border-top: 1px solid var(--border);
    padding-top: 15px;
    margin-top: 6px;
  }

  .coverage-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;
  }

  .coverage-list span {
    padding: 8px 10px;
    border: 1px solid var(--border);
    border-radius: 9px;
    color: var(--muted);
    font-size: 0.8rem;
  }

  .coverage-list strong {
    color: var(--text);
    margin-right: 5px;
  }

  .adaptive-footnote {
    margin: 15px 0 0;
    font-size: 0.78rem;
  }

  .adaptive-analytics {
    margin-top: 16px;
    padding-top: 14px;
    border-top: 1px solid var(--border);
  }

  .adaptive-analytics summary {
    width: fit-content;
    cursor: pointer;
    font-weight: 700;
    text-underline-offset: 3px;
  }

  .adaptive-analytics summary:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 4px;
    border-radius: 3px;
  }

  .adaptive-analytics-note {
    max-width: 720px;
    color: var(--muted);
    font-size: 0.82rem;
    line-height: 1.55;
  }

  .analytics-list {
    list-style: none;
    margin: 10px 0 0;
    padding: 0;
  }

  .analytics-list li {
    display: grid;
    gap: 4px;
    padding: 11px 0;
    border-top: 1px solid var(--border);
  }

  .analytics-skill {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px 12px;
  }

  .analytics-skill span,
  .analytics-list p {
    color: var(--muted);
    font-size: 0.82rem;
  }

  .analytics-list p {
    margin: 0;
    line-height: 1.5;
  }

  .analytics-trend {
    font-weight: 600;
  }

  .panel,
  .empty,
  .principle {
    border: 1px solid var(--border);
    border-radius: 18px;
    padding: 24px;
    background: var(--surface);
  }

  h2 {
    font-size: 1.45rem;
    margin: 8px 0 14px;
  }

  h3 {
    font-size: 1.12rem;
    margin: 4px 0 8px;
  }

  .start-form,
  .evidence-form,
  .finish-form {
    display: grid;
    gap: 10px;
    max-width: 640px;
  }

  label {
    font-size: 0.9rem;
    font-weight: 600;
    margin-top: 10px;
  }

  label span {
    font-weight: 400;
    color: var(--muted);
  }

  input,
  textarea,
  select {
    width: 100%;
    padding: 12px 14px;
    border: 1px solid var(--border);
    border-radius: 9px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
  }

  textarea {
    resize: vertical;
    min-height: 76px;
  }

  button {
    font: inherit;
    cursor: pointer;
  }

  .authored-session-link span,
  .authored-observation-link {
    display: block;
    color: var(--muted);
    font-size: 0.82rem;
    overflow-wrap: anywhere;
  }

  .primary {
    margin-top: 12px;
    padding: 12px 18px;
    border: 0;
    border-radius: 9px;
    background: var(--primary);
    color: var(--primary-ink);
    font-weight: 700;
    width: fit-content;
  }

  .primary:disabled {
    opacity: 0.6;
    cursor: wait;
  }

  .secondary {
    background: transparent;
    border: 1px solid var(--border);
    color: inherit;
  }

  .plan-context {
    padding: 12px 14px;
    margin: 12px 0 18px;
    border: 1px solid var(--primary);
    border-radius: 10px;
    background: color-mix(in srgb, var(--primary) 8%, var(--surface));
    line-height: 1.6;
  }

  .session-tool-link,
  .recommendation-practice {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 9px 12px;
    border-radius: 9px;
    border: 1px solid var(--border);
    color: var(--primary);
    font-weight: 750;
    font-size: 0.88rem;
    text-decoration: none;
  }

  .recommendation-practice {
    margin-top: 10px;
    background: var(--surface);
  }

  .recommendation-actions {
    margin-top: 8px;
  }

  .quick-log {
    margin-top: 22px;
    padding: 18px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface);
  }

  .quick-log h3 {
    margin: 0 0 6px;
  }

  .quick-log p {
    color: var(--muted);
    line-height: 1.55;
    margin: 0 0 12px;
  }

  .quick-log-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .quick-log-actions button {
    min-height: 56px;
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 12px;
    font: inherit;
    font-weight: 750;
    background: var(--surface-raised);
    color: var(--text);
  }

  .quick-log-actions .quick-log-clean {
    border-color: var(--success);
    background: color-mix(in srgb, var(--success) 10%, var(--surface-raised));
  }

  .quick-log-actions .quick-log-correction {
    border-color: var(--border);
    background: var(--surface);
    font-weight: 600;
  }

  .session-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 12px 0 16px;
  }

  .session-actions .primary {
    min-height: 48px;
    margin-top: 0;
    padding: 12px 16px;
  }

  .session-tool-links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .wake-lock-hint {
    color: var(--muted);
    font-size: 0.875rem;
    line-height: 1.5;
    margin: 0 0 12px;
  }

  .exercise-log,
  .finish-form {
    margin-top: 28px;
    padding-top: 22px;
    border-top: 1px solid var(--border);
  }

  .section-heading,
  .history-heading {
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 16px;
    margin-bottom: 12px;
  }

  .section-heading h3,
  .history-heading h2 {
    margin-bottom: 0;
  }

  .count,
  .history-heading > span,
  .session-meta {
    color: var(--muted);
    font-size: 0.85rem;
  }

  .field-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .field-grid > div {
    display: grid;
    gap: 8px;
  }

  .field-grid label {
    margin-top: 6px;
  }

  .evidence-list,
  .history-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .active-evidence-list {
    margin-top: 20px;
    border-top: 1px solid var(--border);
  }

  .evidence-row {
    display: flex;
    justify-content: space-between;
    align-items: start;
    gap: 16px;
    padding: 14px 2px;
    border-bottom: 1px solid var(--border);
  }

  .evidence-row p,
  .history-main > p {
    color: var(--muted);
    margin: 5px 0 0;
    line-height: 1.5;
  }

  .evidence-meta {
    display: grid;
    gap: 4px;
    text-align: right;
    color: var(--muted);
    font-size: 0.8rem;
    white-space: nowrap;
  }

  .empty-inline {
    color: var(--muted);
    padding: 12px 0;
    line-height: 1.5;
  }

  .history {
    margin-top: 38px;
  }

  .history-heading {
    margin-bottom: 14px;
  }

  .history-filters {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(150px, 1fr) minmax(150px, 1fr);
    gap: 12px;
    margin: 18px 0 10px;
  }

  .history-filters > div {
    display: grid;
    align-content: start;
    gap: 7px;
  }

  .history-filters label {
    margin-top: 0;
    font-size: 0.82rem;
  }

  .history-filters input,
  .history-filters select {
    min-width: 0;
    width: 100%;
    padding: 10px 12px;
    border: 1px solid var(--border);
    border-radius: 9px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
  }

  .history-result-count {
    color: var(--muted);
    font-size: 0.82rem;
    margin: 8px 0 12px;
  }


  .history-heading h2 {
    margin-top: 8px;
  }

  .history-list {
    border-top: 1px solid var(--border);
  }

  .history-item {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px 18px;
    padding: 18px 4px;
    border-bottom: 1px solid var(--border);
  }

  .history-main {
    min-width: 0;
  }

  .session-note {
    margin-top: 8px !important;
    overflow-wrap: anywhere;
  }

  .session-meta {
    display: grid;
    justify-items: end;
    align-content: start;
    gap: 6px;
    text-align: right;
  }

  .session-meta .active {
    color: var(--primary);
  }

  .session-meta .paused {
    color: var(--muted);
  }

  .text-button {
    border: 0;
    padding: 4px 0;
    color: var(--primary);
    background: transparent;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-align: right;
  }

  .history-evidence {
    grid-column: 1 / -1;
    padding: 12px 16px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
  }

  .principle {
    margin-top: 28px;
  }

  .principle p,
  .empty p {
    color: var(--muted);
    margin: 6px 0 0;
    line-height: 1.55;
    max-width: 700px;
  }

  .recovery-message p {
    margin: 0 0 8px;
  }

  .recovery-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  .recovery-actions a {
    color: var(--primary);
    font-weight: 650;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .message {
    padding: 12px 16px;
    border-radius: 10px;
    background: var(--surface);
    border: 1px solid var(--border);
  }

  .error {
    border-color: var(--danger);
    color: var(--text-danger);
  }

  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 3px;
  }


  .saved-routines {
    margin: 24px 0;
    padding: 18px;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--surface-raised);
  }

  .routine-list {
    display: grid;
    gap: 10px;
    list-style: none;
    margin: 14px 0;
    padding: 0;
  }

  .routine-list > li {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 14px;
    padding: 14px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface);
  }

  .routine-list > li.selected {
    border-color: var(--primary);
  }

  .routine-summary {
    min-width: 0;
  }

  .routine-summary > span,
  .routine-summary p,
  .routine-summary ol,
  .routine-run > p:last-child {
    color: var(--muted);
    font-size: 0.84rem;
    line-height: 1.5;
  }

  .routine-summary > span {
    display: block;
    margin-top: 4px;
  }

  .routine-summary p {
    margin: 6px 0;
  }

  .routine-summary ol {
    margin: 8px 0 0;
    padding-left: 20px;
  }

  .routine-summary ol li {
    padding: 2px 0;
  }

  .routine-summary ol li span {
    white-space: nowrap;
  }

  .routine-actions,
  .routine-editor-actions,
  .routine-order-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .routine-editor {
    display: grid;
    gap: 9px;
    padding-top: 18px;
    margin-top: 18px;
    border-top: 1px solid var(--border);
  }

  .routine-builder {
    margin-top: 18px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface-raised);
  }

  .routine-builder summary {
    min-height: 48px;
    padding: 12px 14px;
    cursor: pointer;
    font-weight: 700;
  }

  .routine-builder summary:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 3px;
    border-radius: 10px;
  }

  .routine-builder[open] {
    padding: 0 14px 14px;
  }

  .routine-builder[open] .routine-editor {
    margin-top: 0;
  }

  .routine-editor h4 {
    margin: 0;
    font-size: 1rem;
  }

  .routine-editor-heading {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-top: 10px;
    font-size: 0.88rem;
  }

  .routine-editor-heading span {
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }

  .routine-exercise-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 92px auto;
    gap: 8px;
    align-items: center;
  }

  .routine-exercise-row label {
    min-width: 0;
    margin: 0;
  }

  .routine-exercise-row input {
    min-width: 0;
    padding: 10px;
  }

  .routine-order-actions {
    justify-content: end;
    gap: 2px;
  }

  .routine-run {
    margin: 18px 0;
    padding: 16px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface-raised);
  }

  .routine-run h3 {
    margin: 6px 0 10px;
  }

  .routine-run ol {
    display: grid;
    gap: 8px;
    padding-left: 22px;
  }

  .routine-run li {
    padding-left: 4px;
  }

  .routine-run li span {
    display: inline-block;
    margin-right: 10px;
  }

  .routine-run li strong {
    white-space: nowrap;
  }

  .routine-selected-note {
    margin: 0;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 600px) {

    .session-actions {
      /* Keep the session controls reachable while the exercise log continues below the fold. */
      position: sticky;
      bottom: max(8px, env(safe-area-inset-bottom));
      z-index: 4;
      padding: 10px;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--surface-raised);
      box-shadow: 0 8px 24px rgb(0 0 0 / 12%);
    }

    .routine-list > li {
      grid-template-columns: minmax(0, 1fr);
    }

    .routine-actions {
      justify-content: flex-start;
    }

    .routine-exercise-row {
      grid-template-columns: minmax(0, 1fr) 84px;
    }

    .routine-order-actions {
      grid-column: 1 / -1;
      justify-content: flex-start;
    }


    .practice-page {
      padding: 20px 16px 48px;
    }

    .top span {
      max-width: 130px;
      text-align: right;
    }

    .intro {
      padding: 40px 0 22px;
    }

    .adaptive-panel,
    .panel,
    .empty,
    .principle {
      padding: 18px;
    }

    .adaptive-heading,
    .adaptive-list li {
      display: grid;
    }

    .recommendation-evidence {
      text-align: left;
    }

    .field-grid {
      grid-template-columns: 1fr;
    }

    .evidence-row {
      display: grid;
    }

    .evidence-meta {
      display: flex;
      flex-wrap: wrap;
      justify-content: start;
      text-align: left;
      white-space: normal;
    }

    .history-filters {
      grid-template-columns: minmax(0, 1fr);
    }

    .history-item {
      grid-template-columns: minmax(0, 1fr);
    }

    .session-meta {
      justify-items: start;
      text-align: left;
    }

    .text-button {
      text-align: left;
    }
  }

  /* UI readability and hierarchy pass — 22 Nov 2026 */

  /* Practice Studio: instructional notes and feedback remain readable beside session controls. */
  .top span,
  .eyebrow,
  .count,
  .history-heading > span,
  .session-meta,
  .evidence-meta,
  .history-result-count {
    font-size: var(--font-size-metadata);
    line-height: 1.4;
  }

  .adaptive-heading .muted,
  .adaptive-footnote,
  .adaptive-analytics-note {
    font-size: var(--font-size-supporting);
    line-height: var(--line-height-body);
  }

  .history-filters label {
    font-size: var(--font-size-supporting);
  }
</style>
