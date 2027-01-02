import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const port = Number(process.env.GUITARLAB_PREVIEW_PORT ?? 8787);
const inspectorPort = Number(process.env.GUITARLAB_PREVIEW_INSPECTOR_PORT ?? port + 1000);
const activeCurriculumReleaseId = JSON.parse(
  readFileSync(new URL('../content/curriculum/release.json', import.meta.url), 'utf8')
).id;
const origin = `http://127.0.0.1:${port}`;
let output = '';
let server;

function startPreviewServer() {
  server = spawn(
    'npm',
    ['run', 'preview', '--', '--ip', '127.0.0.1', '--port', String(port), '--inspector-port', String(inspectorPort)],
    {
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: process.platform !== 'win32'
    }
  );
  server.stdout.on('data', (chunk) => {
    output += chunk.toString();
  });
  server.stderr.on('data', (chunk) => {
    output += chunk.toString();
  });
}

async function waitForPreviewServer() {
  let ready = false;
  for (let attempt = 0; attempt < 45; attempt += 1) {
    if (!server || server.exitCode !== null) {
      throw new Error(`Wrangler preview exited early.\n${output}`);
    }
    try {
      const response = await fetch(origin);
      if (response.ok) {
        ready = true;
        break;
      }
    } catch {
      // The local Worker is still starting.
    }
    await delay(1000);
  }
  assert.equal(
    ready,
    true,
    `Wrangler preview did not become ready.\n${output}`
  );
}

async function stopPreviewServer() {
  const current = server;
  if (!current) return;
  const exited = new Promise((resolve) => {
    if (current.exitCode !== null) resolve();
    else current.once('exit', resolve);
  });
  if (current.pid && process.platform !== 'win32') {
    try {
      process.kill(-current.pid, 'SIGTERM');
    } catch {
      // The preview process may already have exited.
    }
  } else {
    current.kill('SIGTERM');
  }
  await Promise.race([exited, delay(5000)]);
  server = null;
}

async function startPreviewServerAndWait() {
  startPreviewServer();
  await waitForPreviewServer();
}
let browser;

async function waitForProgressSummary(page, expectedLabel) {
  await page.waitForFunction((expected) => {
    const summary = document.querySelector('.progress-summary strong');
    if (!summary) return false;
    const bounds = summary.getBoundingClientRect();
    const text = summary.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    return bounds.width > 0 && bounds.height > 0 && text.includes(expected);
  }, expectedLabel);
}

try {
  await startPreviewServerAndWait();

  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 }
  });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto(origin, { waitUntil: 'domcontentloaded' });
  const learnLink = page.getByRole('link', { name: 'Learn', exact: true }).first();
  await learnLink.waitFor({ state: 'visible' });
  assert.equal(
    new URL(await learnLink.getAttribute('href'), origin).pathname,
    '/learn',
    'The Learn navigation destination should point to the lesson catalogue'
  );
  // Wait for the SPA route transition explicitly. A heading-only wait can time
  // out without revealing whether the link failed to navigate or the catalogue
  // failed to render, making CI failures unnecessarily ambiguous.
  await Promise.all([
    page.waitForURL((url) => url.pathname === '/learn'),
    learnLink.click()
  ]);
  await page.locator('main.catalog h1').waitFor({ state: 'visible' });
  await page.getByRole('navigation', { name: 'Primary navigation' }).waitFor();
  await page.getByRole('searchbox', { name: 'Search lessons' }).waitFor();

  // Start finder interaction from a fully loaded route rather than racing the SPA navigation.
  await page.goto(origin + '/learn', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-catalog-hydrated="true"]').waitFor();

  assert.equal(
    await page.locator('.route-card').count(),
    6,
    'All six learning routes should render'
  );
  assert.equal(
    await page.locator('.lesson-result').count(),
    12,
    'The finder should show a useful first page of lessons'
  );
  const initialStats = await page.locator('.stats').innerText();
  assert.match(
    initialStats,
    /152 lessons in total/,
    'The complete 152-lesson catalogue should be identified'
  );
  assert.equal(
    await page.locator('.route-jump a').count(),
    6,
    'Every learning route should have a quick-jump link'
  );
  await page.locator('.route-jump a[href="#route-year-2"]').click();
  assert.equal(
    new URL(page.url()).hash,
    '#route-year-2',
    'The Year 2 quick-jump link should navigate to its route'
  );
  assert.match(await page.locator('.stats').innerText(), /52 Year 1 lessons/);
  assert.match(await page.locator('.stats').innerText(), /52 Year 2 lessons/);
  assert.match(
    await page.locator('.stats').innerText(),
    /48 specialist lessons/
  );
  assert.match(
    await page.locator('.stats').innerText(),
    /152 lessons in total/
  );

  // Search, route and duration filters must make a specific lesson easy to find.
  const lessonSearch = page.getByRole('searchbox', { name: 'Search lessons' });
  await lessonSearch.fill('fretboard map 1');
  await page.waitForFunction(() =>
    document
      .querySelector('.result-count')
      ?.textContent?.trim()
      .startsWith('1 lesson found')
  );
  assert.equal(await page.locator('.lesson-result').count(), 1);
  assert.equal(
    await page.locator('.lesson-result h3').first().innerText(),
    'Fretboard map 1'
  );
  const learningPathFilter = page.getByLabel('Learning path', { exact: true });
  const lessonLengthFilter = page.getByLabel('Lesson length', { exact: true });
  await learningPathFilter.selectOption('year-2');
  await lessonLengthFilter.selectOption('21-30');
  assert.equal(await page.locator('.lesson-result').count(), 1);

  // Clearing the query must not discard the learner's independent route or
  // duration selections. The separate recovery action clears all filters.
  await page.getByRole('button', { name: 'Clear search' }).click();
  assert.equal(await lessonSearch.inputValue(), '');
  assert.equal(await learningPathFilter.inputValue(), 'year-2');
  assert.equal(await lessonLengthFilter.inputValue(), '21-30');
  assert.ok(
    (await page.locator('.lesson-result').count()) > 0,
    'Clearing search should retain matching route and duration results'
  );

  await lessonSearch.fill('fretboard map 1');
  assert.equal(await page.locator('.lesson-result').count(), 1);
  await page
    .getByRole('link', { name: 'Open lesson: Fretboard map 1' })
    .click();
  await page.getByRole('heading', { name: 'Fretboard map 1' }).waitFor();
  await page.goto(origin + '/learn', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-catalog-hydrated="true"]').waitFor();
  await lessonSearch.fill('zzzz-no-matching-lesson');
  await page
    .getByRole('heading', { name: 'No lessons match those filters.' })
    .waitFor();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.locator('.lesson-result').first().waitFor();

  // Year 1 content, instructional sections and stable next-lesson navigation.
  await page
    .getByRole('link', { name: 'Open lesson: Meet your guitar' })
    .click();
  await page.getByRole('heading', { name: 'Meet your guitar' }).waitFor();

  // Authored visual aids render in the lesson context with accessible text and tool hand-offs.
  const visualGuideLink = page.getByRole('link', { name: 'Visual guide' });
  await visualGuideLink.waitFor();
  await visualGuideLink.click();
  await page.getByRole('heading', { name: 'Explore the idea.' }).waitFor();
  await page.getByRole('heading', { name: 'Standard tuning: six open strings' }).waitFor();
  await page.getByRole('heading', { name: 'Four quarter-note beats' }).waitFor();
  await page.getByText('E2, A2, D3, G3, B3 and E4.', { exact: false }).waitFor();
  await page.getByRole('link', { name: 'Explore fretboard' }).waitFor();
  await page.getByRole('link', { name: 'Open metronome', exact: true }).waitFor();
  await page.goto(origin + '/learn/y1-w03-lesson', { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Read guitar maps' }).waitFor();
  await page.getByRole('heading', { name: 'How to read a TAB staff' }).waitFor();
  await page.getByRole('heading', { name: 'E minor chord box' }).waitFor();
  await page.getByRole('link', { name: 'Explore chord shapes' }).waitFor();
  await page.goto(origin + '/learn/y1-w02-lesson', { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Clear single notes' }).waitFor();
  assert.equal(await page.getByRole('link', { name: 'Visual guide' }).count(), 0,
    'Lessons without authored visual aids must not expose an empty visual guide section.');

  // Profile-selected lesson presentation changes teaching order, not content or progress identity.
  const presentationCases = [
    {
      value: 'visual-first',
      label: 'Visual-first',
      firstSection: 'lesson-section-demonstration'
    },
    {
      value: 'demonstration-first',
      label: 'Demonstration-first',
      firstSection: 'lesson-section-demonstration'
    },
    {
      value: 'text-first',
      label: 'Text-first',
      firstSection: 'lesson-section-overview'
    },
    {
      value: 'interactive-first',
      label: 'Interactive-first',
      firstSection: 'lesson-section-exercises'
    },
    {
      value: 'song-first',
      label: 'Song-first',
      firstSection: 'lesson-section-music'
    },
    {
      value: 'balanced',
      label: 'Balanced mix',
      firstSection: 'lesson-section-overview'
    }
  ];
  for (const presentation of presentationCases) {
    await page.goto(origin + '/onboarding', { waitUntil: 'domcontentloaded' });
    // Do not interact with preferences until the existing profile has hydrated;
    // otherwise the asynchronous read can overwrite the newly selected value.
    await page.waitForFunction(() => {
      const button = document.querySelector('.form-actions button');
      return button instanceof HTMLButtonElement && !button.disabled;
    });
    await page
      .getByRole('radio', { name: new RegExp(presentation.label) })
      .check();
    await page.getByRole('button', { name: 'Save learner profile' }).click();
    await page
      .getByText('Your learner profile has been saved privately on this device.', {
        exact: true
      })
      .waitFor();

    await page.goto(origin + '/learn/y1-w01-lesson', {
      waitUntil: 'domcontentloaded'
    });
    const lessonContent = page.locator('.lesson-content');
    // The SSR response intentionally starts with the balanced fallback. Wait
    // for the client-side IndexedDB profile read to finish before asserting the
    // selected format; otherwise a failed hydration looks like a generic
    // 30-second selector timeout.
    await lessonContent.waitFor();
    const presentationNote = page.locator('.presentation-note');
    await presentationNote.waitFor();
    const pendingPresentationVisibility = await presentationNote.evaluate((note) => {
      note.classList.add('pending');
      const visibility = getComputedStyle(note).visibility;
      note.classList.remove('pending');
      return visibility;
    });
    assert.equal(
      pendingPresentationVisibility,
      'hidden',
      'The lesson-format note must reserve its final space without appearing during profile loading.'
    );
    await page
      .locator('.lesson-content[data-presentation-ready="true"]')
      .waitFor();
    assert.equal(
      await presentationNote.evaluate((note) => getComputedStyle(note).visibility),
      'visible',
      'The lesson-format note must appear after the saved presentation has loaded.'
    );
    assert.equal(
      await presentationNote.getAttribute('aria-hidden'),
      'false',
      'The loaded lesson-format note must be exposed to assistive technology.'
    );
    const initialState = await lessonContent.evaluate((article) => ({
      presentation: article.getAttribute('data-presentation'),
      loadState: article.getAttribute('data-presentation-load-state'),
      loadError: article.getAttribute('data-presentation-load-error'),
      sections: Array.from(
        article.querySelectorAll('.content-section'),
        (section) => ({
          id: section.id,
          visible: section.getClientRects().length > 0
        })
      )
    }));
    assert.equal(
      initialState.loadState,
      'loaded',
      presentation.label + ' profile hydration should succeed; observed ' +
        initialState.loadState + ': ' + (initialState.loadError ?? 'no storage error detail')
    );
    assert.equal(
      initialState.presentation,
      presentation.value,
      presentation.label + ' should hydrate from the saved learner profile'
    );
    const orderedSections = initialState.sections;
    assert.equal(
      orderedSections.length,
      12,
      'Every authored lesson section should remain rendered; observed ' +
        JSON.stringify(orderedSections.map((section) => section.id))
    );
    assert.equal(
      orderedSections[0]?.id,
      presentation.firstSection,
      `${presentation.label} should put its defining teaching section first`
    );
    assert.equal(
      orderedSections.filter((section) => section.id === 'lesson-section-visuals').length,
      1,
      'The authored visual-learning section should appear exactly once'
    );
    assert.ok(
      orderedSections.every((section) => section.visible),
      `${presentation.label} must not hide authored lesson content`
    );
    console.log(
      `Checking lesson presentation reload persistence: ${presentation.value}`
    );
    await page.reload({ waitUntil: 'domcontentloaded' });
    // Wait for profile hydration, not for the expected value selector. If
    // IndexedDB returns a fallback or invalid preference, report that actual
    // state immediately instead of masking it as a long selector timeout.
    await page
      .locator('.lesson-content[data-presentation-ready="true"]')
      .waitFor();
    const reloadedState = await lessonContent.evaluate((article) => ({
      presentation: article.getAttribute('data-presentation'),
      loadState: article.getAttribute('data-presentation-load-state'),
      loadError: article.getAttribute('data-presentation-load-error'),
      sectionIds: Array.from(
        article.querySelectorAll('.content-section'),
        (section) => section.id
      )
    }));
    assert.equal(
      reloadedState.loadState,
      'loaded',
      'Reloaded profile hydration should succeed; observed ' +
        reloadedState.loadState + ': ' + (reloadedState.loadError ?? 'no storage error detail')
    );
    assert.equal(
      reloadedState.presentation,
      presentation.value,
      'Reload should restore ' + presentation.value + '; observed ' +
        reloadedState.presentation
    );
    const reloadedSections = reloadedState.sectionIds;
    assert.equal(
      reloadedSections.length,
      12,
      'Reload should render all 12 sections; observed ' +
        JSON.stringify(reloadedSections)
    );
    assert.equal(
      reloadedSections.filter((sectionId) => sectionId === 'lesson-section-visuals').length,
      1,
      'Reload should retain the authored visual-learning section exactly once'
    );
    assert.equal(
      reloadedSections[0],
      presentation.firstSection,
      `${presentation.label} should preserve DOM reading order after reload`
    );
  }

  await page.getByRole('heading', { name: 'What you will learn' }).waitFor();
  await page.getByRole('navigation', { name: 'Lesson sections' }).waitFor();
  const lessonOutline = page.locator('.lesson-outline a');
  const invalidOutlineLinks = await lessonOutline.evaluateAll((links) =>
    links
      .map((link) => link.getAttribute('href'))
      .filter(
        (href) =>
          !href?.startsWith('#') || !document.getElementById(href.slice(1))
      )
  );
  assert.deepEqual(
    invalidOutlineLinks,
    [],
    'Every lesson section shortcut must target an existing section ID'
  );
  assert.equal(
    await page
      .locator('#lesson-progress')
      .evaluate((progressPanel) =>
        Boolean(
          progressPanel.compareDocumentPosition(
            document.querySelector('.lesson-layout')
          ) & Node.DOCUMENT_POSITION_PRECEDING
        )
      ),
    true,
    'Progress and completion actions should follow the learning sequence'
  );
  const lessonActionTargets = async (width) => {
    await page.setViewportSize({ width, height: 844 });
    return page.evaluate(() => {
      const selector = '.resume-button, .checkpoint-actions button, .completion-actions button, .block-complete';
      return Array.from(document.querySelectorAll(selector))
        .filter((element) => element.getClientRects().length > 0)
        .map((element) => ({
          label: (element.getAttribute('aria-label') || element.textContent || '').trim(),
          height: element.getBoundingClientRect().height
        }));
    });
  };
  for (const width of [390, 1440]) {
    const targets = await lessonActionTargets(width);
    assert.ok(
      targets.length > 0,
      'The lesson must render its checkpoint or completion actions for target-size acceptance.'
    );
    assert.ok(
      targets.every((target) => target.height >= 44),
      `Lesson checkpoint and completion controls must measure at least 44px at ${width}px; observed ${JSON.stringify(targets)}`
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('link', { name: 'Key idea', exact: true }).click();
  assert.equal(new URL(page.url()).hash, '#lesson-section-key-idea');
  assert.ok(
    await page
      .locator('.lesson-outline')
      .evaluate(
        (outline) => outline.getBoundingClientRect().width <= window.innerWidth
      ),
    'The section rail should fit the phone viewport'
  );
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.getByRole('link', { name: 'Exercises', exact: true }).click();
  await page.locator('#lesson-section-exercises').waitFor();
  await page.getByRole('heading', { name: 'Guided demonstration' }).waitFor();
  await page.getByRole('heading', { name: 'Focused exercises' }).waitFor();
  await page.locator('.lesson-adaptation').waitFor();
  await page
    .getByRole('navigation', { name: 'Tools for this lesson' })
    .waitFor();
  await page.getByRole('link', { name: /Open tuner/ }).waitFor();
  assert.match(
    await page.locator('.checkpoint').innerText(),
    /tune strings 6 to 1/i
  );

  // M7.2: objectively score standard open-string pitch recall and persist item outcomes.
  await page
    .getByRole('heading', { name: 'Standard tuning: open-string pitch check' })
    .waitFor();
  const pitchAnswers = ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'];
  const pitchSelects = page.locator('.assessment-item select');
  assert.equal(
    await pitchSelects.count(),
    6,
    'The standard-tuning assessment should present six stable items'
  );
  for (let index = 0; index < pitchAnswers.length; index += 1) {
    await pitchSelects.nth(index).selectOption(pitchAnswers[index]);
  }
  await page.getByRole('button', { name: 'Check answers' }).click();
  await page.getByText('Check passed', { exact: true }).waitFor();
  const savedAssessment = await page.evaluate(async () => {
    const database = await new Promise((resolve, reject) => {
      const request = indexedDB.open('guitarlab-local');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const [active, attempts] = await Promise.all([
      new Promise((resolve, reject) => {
        const request = database
          .transaction('metadata')
          .objectStore('metadata')
          .get('activeLearnerId');
        request.onsuccess = () => resolve(request.result?.value);
        request.onerror = () => reject(request.error);
      }),
      new Promise((resolve, reject) => {
        const request = database
          .transaction('assessmentAttempts')
          .objectStore('assessmentAttempts')
          .getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      })
    ]);
    database.close();
    return (
      attempts.find(
        (attempt) =>
          attempt.learnerId === active &&
          attempt.assessmentInstrument?.definitionId ===
            'guitar.standard-tuning-open-pitches'
      ) ?? null
    );
  });
  assert.ok(savedAssessment, 'The objective assessment must be saved locally');
  assert.equal(savedAssessment.curriculumReleaseId, activeCurriculumReleaseId);
  assert.equal(savedAssessment.skillId, 'instrument.tuning');
  assert.equal(savedAssessment.score, 100);
  assert.equal(savedAssessment.outcome, 'passed');
  assert.equal(savedAssessment.itemEvidence.length, 6);
  assert.ok(
    savedAssessment.itemEvidence.every((item) => item.outcome === 'correct'),
    'All six selected pitches should be stored with direct correct outcomes'
  );
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByText('Check passed', { exact: true }).waitFor();
  assert.equal(
    await page.locator('.assessment-item select').count(),
    0,
    'The latest saved result should be restored instead of resetting on reload'
  );

  // M4.2: section progress and checkpoint self-check survive reload.
  const sectionCount = await page.locator('.lesson-block').count();
  const progressLabel = `1 of ${sectionCount} sections completed`;
  await page
    .locator('.lesson-block')
    .first()
    .getByRole('button', { name: 'Mark section complete' })
    .click();
  await page.getByText(progressLabel).waitFor();
  const checkpointNote = page.locator('#checkpoint-note');
  await checkpointNote.fill(
    'A first note queued while another save is in flight.'
  );
  await page.getByRole('button', { name: 'I need more practice' }).click();
  await page.getByRole('button', { name: 'I can meet this target' }).click();
  await checkpointNote.fill('Keep the final chord change relaxed.');
  await checkpointNote.blur();
  await page.waitForFunction(
    () => !document.querySelector('.saving-message'),
    null,
    { timeout: 10000 }
  );
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByText(progressLabel).waitFor();
  await page
    .getByRole('button', { name: 'Continue from saved section' })
    .waitFor();
  assert.equal(
    await checkpointNote.inputValue(),
    'Keep the final chord change relaxed.',
    'The final checkpoint note must survive rapid queued edits'
  );
  assert.equal(
    await page
      .getByRole('button', { name: 'I can meet this target' })
      .getAttribute('aria-pressed'),
    'true',
    'The final checkpoint choice must survive earlier in-flight saves'
  );
  await page.context().setOffline(true);
  const secondBlock = page.locator('.lesson-block').nth(1);
  const secondBlockButton = secondBlock.getByRole('button', {
    name: 'Mark section complete'
  });
  await secondBlockButton.click();
  const offlineProgressState = await page.evaluate(() => ({
    isOnline: navigator.onLine,
    progressSummary:
      document.querySelector('.progress-summary')?.textContent?.trim() ?? null,
    progressError:
      document.querySelector('.progress-error')?.textContent?.trim() ?? null,
    sectionButtons: Array.from(
      document.querySelectorAll('.lesson-block .block-complete')
    ).map((button) => ({
      blockId: button.closest('.lesson-block')?.id ?? null,
      pressed: button.getAttribute('aria-pressed'),
      disabled: button.disabled
    }))
  }));
  assert.equal(
    offlineProgressState.isOnline,
    false,
    'The browser context should remain offline while saving local progress'
  );
  assert.equal(
    offlineProgressState.sectionButtons[1]?.pressed,
    'true',
    `The second lesson block should update immediately while offline: ${JSON.stringify(offlineProgressState)}`
  );
  const offlineCompletedBlockIds = offlineProgressState.sectionButtons
    .filter((button) => button.pressed === 'true')
    .map((button) => button.blockId?.replace(/^lesson-block-/, '') ?? '');
  await page.waitForFunction(
    async (expectedBlockIds) => {
      const database = await new Promise((resolve, reject) => {
        const request = indexedDB.open('guitarlab-local');
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      try {
        const transaction = database.transaction(
          ['metadata', 'lessonProgress'],
          'readonly'
        );
        const [activeProfile, records] = await Promise.all([
          new Promise((resolve, reject) => {
            const request = transaction
              .objectStore('metadata')
              .get('activeLearnerId');
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
          }),
          new Promise((resolve, reject) => {
            const request = transaction.objectStore('lessonProgress').getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
          })
        ]);
        const savedProgress = records.find(
          (record) =>
            record.learnerId === activeProfile?.value &&
            record.lessonId === 'y1-w01-lesson'
        );
        return expectedBlockIds.every((blockId) =>
          savedProgress?.completedBlockIds?.includes(blockId)
        );
      } finally {
        database.close();
      }
    },
    offlineCompletedBlockIds,
    { timeout: 15000 }
  );
  await waitForProgressSummary(page, `2 of ${sectionCount} sections completed`);
  await page.context().setOffline(false);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await waitForProgressSummary(page, `2 of ${sectionCount} sections completed`);
  await page.getByRole('button', { name: 'Mark lesson complete' }).click();
  await page.getByText('Lesson completed.', { exact: true }).waitFor();
  await page.goto(origin + '/learn/y1-w01-lesson', {
    waitUntil: 'domcontentloaded'
  });
  await page.getByText('Lesson completed.', { exact: true }).waitFor();
  const completedLessonState = await page.evaluate(() => ({
    progressSummary:
      document.querySelector('.progress-summary strong')?.textContent?.trim() ??
      null,
    completionMessage:
      document.querySelector('.progress-complete')?.textContent?.trim() ?? null
  }));
  console.log(
    'Completed lesson progress state after reload:',
    JSON.stringify(completedLessonState)
  );
  await waitForProgressSummary(page, `2 of ${sectionCount} sections completed`);
  await page.getByRole('link', { name: /Next lesson/ }).click();
  await page.getByRole('heading', { name: 'Clear single notes' }).waitFor();
  assert.match(page.url(), /y1-w02-lesson/);
  const secondLessonSections = await page.locator('.lesson-block').count();
  await page
    .getByText(`0 of ${secondLessonSections} sections completed`)
    .waitFor();
  await page.getByRole('link', { name: /Previous lesson/ }).click();
  await page.getByText('Lesson completed.', { exact: true }).waitFor();
  await page.getByRole('link', { name: /Next lesson/ }).click();
  await page.getByRole('heading', { name: 'Clear single notes' }).waitFor();
  await page
    .getByText(`0 of ${secondLessonSections} sections completed`)
    .waitFor();

  // Year 2 route and an optional specialist route use the same reader contract.
  await page.goto(origin + '/learn', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-catalog-hydrated="true"]').waitFor();
  await page
    .getByRole('searchbox', { name: 'Search lessons' })
    .fill('Fretboard map 1');
  const yearTwoLessonLink = page.getByRole('link', {
    name: 'Open lesson: Fretboard map 1',
    exact: true
  });
  const yearTwoLessonHref = await yearTwoLessonLink.getAttribute('href');
  assert.equal(
    new URL(yearTwoLessonHref ?? '', origin).pathname,
    '/learn/y2-w01-lesson'
  );
  await yearTwoLessonLink.click();
  await page.waitForURL('**/learn/y2-w01-lesson');
  await page
    .getByRole('heading', { name: 'Fretboard map 1', level: 1 })
    .waitFor();
  assert.equal(new URL(page.url()).pathname, '/learn/y2-w01-lesson');

  await page.goto(origin + '/learn', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-catalog-hydrated="true"]').waitFor();
  await page
    .getByRole('searchbox', { name: 'Search lessons' })
    .fill('Right-hand independence');
  const specialistLessonLink = page.getByRole('link', {
    name: 'Open lesson: Right-hand independence',
    exact: true
  });
  const specialistLessonHref = await specialistLessonLink.getAttribute('href');
  assert.equal(
    new URL(specialistLessonHref ?? '', origin).pathname,
    '/learn/y3-fingerstyle-acoustic-w01-lesson'
  );
  await specialistLessonLink.click();
  await page.waitForURL('**/learn/y3-fingerstyle-acoustic-w01-lesson');
  await page
    .getByRole('heading', { name: 'Right-hand independence', level: 1 })
    .waitFor();
  assert.equal(
    new URL(page.url()).pathname,
    '/learn/y3-fingerstyle-acoustic-w01-lesson'
  );

  // Invalid IDs render the explicit not-found state rather than a blank page.
  await page.goto(origin + '/learn/not-a-real-lesson', {
    waitUntil: 'domcontentloaded'
  });
  await page
    .getByRole('heading', { name: "We couldn't open that lesson." })
    .waitFor();
  await page.getByText('Error 404').waitFor();

  // The route index remains within the mobile viewport.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + '/learn', { waitUntil: 'domcontentloaded' });
  const mobileLearnTab = page
    .locator('.mobile-tab-bar')
    .getByRole('link', { name: 'Learn', exact: true });
  await mobileLearnTab.waitFor({ state: 'visible' });
  assert.equal(
    await mobileLearnTab.getAttribute('aria-current'),
    'page',
    'The Learn tab should identify the current curriculum destination.'
  );
  await mobileLearnTab.click();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth
  }));
  assert.ok(
    dimensions.content <= dimensions.viewport,
    `Curriculum page overflows horizontally: ${JSON.stringify(dimensions)}`
  );

  // Offline app-shell acceptance at desktop and mobile viewport sizes.
  for (const device of [
    { name: 'desktop', width: 1440, height: 1000 },
    { name: 'mobile', width: 390, height: 844 }
  ]) {
    const offlineContext = await browser.newContext({
      viewport: { width: device.width, height: device.height }
    });
    const offlinePage = await offlineContext.newPage();
    const offlineErrors = [];
    offlinePage.on('pageerror', (error) => offlineErrors.push(error.message));
    await offlinePage.goto(origin, { waitUntil: 'domcontentloaded' });
    await offlinePage.evaluate(async () => {
      const registration = await navigator.serviceWorker.ready;
      if (!registration.active) {
        throw new Error('GuitarLab service worker is not active.');
      }
    });
    await offlinePage.waitForFunction(
      () => navigator.serviceWorker.controller !== null
    );

    await offlinePage.goto(`${origin}/learn`, {
      waitUntil: 'domcontentloaded'
    });
    const layout = await offlinePage.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    assert.ok(
      layout.content <= layout.viewport,
      `${device.name} curriculum layout overflows horizontally: ${JSON.stringify(layout)}`
    );

    const cachedLessonUrl = `${origin}/learn/y1-w01-lesson`;
    await offlinePage.goto(cachedLessonUrl, { waitUntil: 'domcontentloaded' });
    await offlinePage
      .getByRole('heading', { name: 'Meet your guitar' })
      .waitFor();
    const lessonLayout = await offlinePage.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    assert.ok(
      lessonLayout.content <= lessonLayout.viewport,
      `${device.name} lesson layout overflows horizontally: ${JSON.stringify(lessonLayout)}`
    );
    await offlineContext.setOffline(true);
    // Offline emulation still permits service-worker fetches to loopback.
    // Stop the Worker so cached/unvisited-page behaviour is tested offline.
    await stopPreviewServer();
    assert.equal(
      await offlinePage.evaluate(() => navigator.onLine),
      false,
      `${device.name} browser context should report that it is offline`
    );
    const cachedLessonResponse = await offlinePage.goto(cachedLessonUrl, {
      waitUntil: 'domcontentloaded'
    });
    assert.equal(
      cachedLessonResponse?.status(),
      200,
      `${device.name}: a previously visited lesson should load offline`
    );
    await offlinePage
      .getByRole('heading', { name: 'Meet your guitar' })
      .waitFor();
    const uncachedLessonResponse = await offlinePage.goto(
      `${origin}/learn/y1-w03-lesson`,
      {
        waitUntil: 'domcontentloaded'
      }
    );
    assert.equal(
      uncachedLessonResponse?.status(),
      503,
      `${device.name}: an unvisited lesson should receive the explicit offline fallback`
    );
    await offlinePage
      .getByRole('heading', { name: 'Keep your practice going.' })
      .waitFor();
    assert.deepEqual(
      offlineErrors,
      [],
      `${device.name} offline browser runtime errors: ${offlineErrors.join('; ')}`
    );
    await offlineContext.close();
    await startPreviewServerAndWait();
  }

  assert.deepEqual(
    pageErrors,
    [],
    `Browser runtime errors: ${pageErrors.join('; ')}`
  );
  console.log(
    'Curriculum browser acceptance passed: six routes, searchable/filterable 152-lesson finder, shared navigation, lesson section outline, lesson reading, progress save/reload/resume, checkpoint self-check/completion, next-lesson navigation, 404 handling and desktop/mobile offline layout.'
  );
} catch (error) {
  console.error(error);
  console.error('Wrangler preview output:\n' + output);
  process.exitCode = 1;
} finally {
  await browser?.close();
  await stopPreviewServer();
}
