import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium, webkit } from 'playwright';

const require = createRequire(import.meta.url);
const axeSource = await readFile(
  require.resolve('axe-core/axe.min.js'),
  'utf8'
);
const port = Number(process.env.GUITARLAB_ACCESSIBILITY_PREVIEW_PORT ?? 8789);
const inspectorPort = Number(process.env.GUITARLAB_PREVIEW_INSPECTOR_PORT ?? port + 1000);
const origin = 'http://127.0.0.1:' + port;
const themes = ['dark', 'light'];
const browserEngine =
  process.env.GUITARLAB_BROWSER_ENGINE === 'webkit' ? webkit : chromium;
const baseRoutes = [
  '/',
  '/learn',
  '/learn/y1-w01-lesson',
  '/learn/y1-w03-lesson',
  '/learn/y1-w04-lesson',
  '/learn/y1-w05-lesson',
  '/learn/y1-w06-lesson',
  '/learn/y1-w09-lesson',
  '/onboarding',
  '/practice',
  '/settings/data',
  '/tools',
  '/skills',
  '/tools/fretboard',
  '/tools/chords',
  '/tools/metronome',
  '/tools/ear-training',
  '/tools/note-recognition',
  '/tools/theory-recall',
  '/tools/tuner',
  '/repertoire'
];
const routes =
  process.env.GUITARLAB_BROWSER_ENGINE === 'webkit'
    ? [
        '/',
        '/learn',
        '/learn/y1-w01-lesson',
        '/learn/y1-w04-lesson',
        '/learn/y1-w09-lesson',
        '/practice',
        '/settings/data',
        '/tools',
        '/tools/tuner',
        '/skills',
        '/repertoire'
      ]
    : baseRoutes;
const instructorReviewSource = await readFile(
  new URL('../src/routes/instructor/review/+page.svelte', import.meta.url),
  'utf8'
);
const instructorDetailSource = await readFile(
  new URL('../src/routes/instructor/review/[lessonId]/+page.svelte', import.meta.url),
  'utf8'
);
assert.match(
  instructorReviewSource,
  /inline-flex min-h-11 items-center rounded-lg bg-\[var\(--primary\)\]/,
  'Instructor queue review links must provide a 44px minimum target.'
);
assert.match(
  instructorDetailSource,
  /inline-flex min-h-11 items-center text-sm/,
  'Instructor lesson back navigation must provide a 44px minimum target.'
);
const wcagTags = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice'
];
const blockingImpacts = new Set(['critical', 'serious']);
const server = spawn(
  'npm',
  ['run', 'preview', '--', '--ip', '127.0.0.1', '--port', String(port), '--inspector-port', String(inspectorPort)],
  { stdio: ['ignore', 'pipe', 'pipe'], detached: process.platform !== 'win32' }
);

let serverOutput = '';
server.stdout.on('data', (chunk) => {
  serverOutput += chunk.toString();
});
server.stderr.on('data', (chunk) => {
  serverOutput += chunk.toString();
});

let browser;

async function waitForPreview() {
  for (let attempt = 0; attempt < 45; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error('Wrangler preview exited early.\n' + serverOutput);
    }
    try {
      const response = await fetch(origin);
      if (response.ok) return;
    } catch {
      // The local Worker is still starting.
    }
    await delay(1000);
  }
  throw new Error('Wrangler preview did not become ready.\n' + serverOutput);
}

/**
 * Wait for the SvelteKit layout to finish its initial mount/navigation.
 * The root layout assigns #main-content from afterNavigate, so this is an
 * application-owned readiness signal rather than an assumption that every
 * network request has become idle.
 */
async function navigateAndWaitFor(
  page,
  url,
  readySelector = 'main#main-content'
) {
  const response = await page.goto(url, { waitUntil: 'load' });
  await page.locator('main#main-content').waitFor({ state: 'visible' });
  // The main landmark is assigned by afterNavigate and can exist before the
  // layout has finished client hydration in slower browser engines such as
  // WebKit. Wait for the root layout's onMount signal before interacting.
  await page.waitForFunction(
    () => document.documentElement.dataset.guitarlabReady === 'true'
  );
  if (readySelector !== 'main#main-content') {
    await page.locator(readySelector).waitFor({ state: 'visible' });
  }
  return response;
}

async function waitForAppearancePreference(page, expected) {
  await page.waitForFunction((preference) => {
    const select = Array.from(
      document.querySelectorAll('header.global-nav select[aria-label="Appearance"]')
    ).find((element) => element.getClientRects().length > 0);
    return (
      select instanceof HTMLSelectElement &&
      select.value === preference &&
      document.documentElement.dataset.themePreference === preference
    );
  }, expected);
}

function assertResponseSecurityHeaders(response) {
  const headers = response?.headers() ?? {};

  assert.equal(headers['x-content-type-options'], 'nosniff');
  assert.equal(headers['x-frame-options'], 'DENY');
  assert.equal(headers['referrer-policy'], 'strict-origin-when-cross-origin');
  assert.equal(headers['cross-origin-opener-policy'], 'same-origin');
  assert.match(headers['permissions-policy'] ?? '', /camera=\(\)/);
  assert.match(headers['permissions-policy'] ?? '', /microphone=\(self\)/);
  assert.match(headers['permissions-policy'] ?? '', /geolocation=\(\)/);

  const policy = headers['content-security-policy'];
  assert.ok(
    policy,
    'HTML responses must include an enforced Content-Security-Policy header.'
  );

  const directives = new Map(
    policy
      .split(';')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const [name, ...values] = part.split(/\s+/);
        return [name, values];
      })
  );
  const requireSource = (directive, source) => {
    assert.ok(
      directives.get(directive)?.includes(source),
      'CSP directive ' + directive + ' must include ' + source
    );
  };

  requireSource('default-src', "'self'");
  requireSource('base-uri', "'self'");
  requireSource('connect-src', "'self'");
  requireSource('form-action', "'self'");
  requireSource('img-src', "'self'");
  requireSource('img-src', 'https://avatars.githubusercontent.com');
  requireSource('img-src', 'https://lh3.googleusercontent.com');
  requireSource('img-src', 'https://lh4.googleusercontent.com');
  requireSource('img-src', 'https://lh5.googleusercontent.com');
  requireSource('img-src', 'https://lh6.googleusercontent.com');
  assert.ok(
    !(directives.get('img-src') ?? []).includes('https:'),
    'CSP must not allow arbitrary HTTPS image hosts.'
  );
  requireSource('object-src', "'none'");
  requireSource('frame-ancestors', "'none'");
  requireSource('script-src', "'self'");

  const scriptSources = directives.get('script-src') ?? [];
  assert.ok(
    !scriptSources.includes("'unsafe-inline'"),
    'CSP must not allow inline JavaScript.'
  );
  assert.ok(
    !scriptSources.includes("'unsafe-eval'"),
    'CSP must not allow eval-based JavaScript.'
  );
}

async function assertDashboardTypography(page, viewport) {
  const result = await page.evaluate(() => {
    const bodyCopySelectors = [
      '.welcome p',
      '.target-card > p',
      '.practice-target > p',
      '.fresh-copy p',
      '.planner-heading p',
      '.practice-task p',
      '.duration-context',
      '.planner-footer > p',
      '.planner-guardrail',
      '.planner-notice',
      '.error-panel p',
      '.empty-state p',
      '.backup-reminder p',
      '.section-heading p',
      '.phase-card > p',
      '.path-note'
    ];
    const headings = [
      '.fresh-copy h2',
      '.practice-task h3',
      '.panel-heading h2',
      '.backup-reminder h2'
    ];
    const measure = (selectors) =>
      Array.from(document.querySelectorAll(selectors.join(',')))
        .filter((element) => element.getClientRects().length > 0)
        .map((element) => ({
          text: element.textContent?.trim().slice(0, 80) ?? '',
          fontSize: Number.parseFloat(getComputedStyle(element).fontSize)
        }));
    return {
      bodyCopy: measure(bodyCopySelectors),
      headings: measure(headings)
    };
  });

  assert.ok(
    result.bodyCopy.length > 0,
    'Today should expose learner-facing explanatory copy at ' + viewport
  );
  assert.deepEqual(
    result.bodyCopy.filter((item) => item.fontSize < 15),
    [],
    'Today has learner-facing copy below the 15px supporting-text token at ' +
      viewport +
      ': ' +
      JSON.stringify(result.bodyCopy.filter((item) => item.fontSize < 15))
  );
  assert.ok(
    result.headings.every((item) => item.fontSize >= 16),
    'Dashboard task and panel headings must be at least 16px at ' + viewport
  );
}


async function assertNoteRecognitionTypography(page, viewport) {
  const copy = await page.evaluate(() => {
    const selectors = [
      '.page-heading p',
      '.guidance-panel li',
      '.microphone-permission-note h2',
      '.microphone-permission-note p',
      '.privacy-note'
    ];
    return Array.from(document.querySelectorAll(selectors.join(',')))
      .filter((element) => element.getClientRects().length > 0)
      .map((element) => ({
        text: element.textContent?.trim().slice(0, 80) ?? '',
        fontSize: Number.parseFloat(getComputedStyle(element).fontSize)
      }));
  });

  assert.ok(
    copy.length >= 5,
    'Note recognition should expose its lesson, permission and privacy guidance at ' + viewport
  );
  assert.deepEqual(
    copy.filter((item) => item.fontSize < 16),
    [],
    'Note recognition guidance must use the 16px body-text contract at ' +
      viewport +
      ': ' +
      JSON.stringify(copy.filter((item) => item.fontSize < 16))
  );
}

async function assertPrimaryLessonActionContrast(page, theme, viewport) {
  const result = await page
    .locator('.next-step-card .target-action')
    .evaluate((element) => {
      const style = getComputedStyle(element);
      const channels = (value) =>
        (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
      const linear = (channel) => {
        const normalized = channel / 255;
        return normalized <= 0.04045
          ? normalized / 12.92
          : ((normalized + 0.055) / 1.055) ** 2.4;
      };
      const luminance = (value) => {
        const [red, green, blue] = channels(value).map(linear);
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
      };
      const foreground = luminance(style.color);
      const background = luminance(style.backgroundColor);
      const lighter = Math.max(foreground, background);
      const darker = Math.min(foreground, background);
      return {
        color: style.color,
        backgroundColor: style.backgroundColor,
        contrastRatio: (lighter + 0.05) / (darker + 0.05)
      };
    });

  assert.ok(
    result.contrastRatio >= 4.5,
    'The primary lesson action must meet 4.5:1 text contrast in ' +
      theme +
      ' theme at ' +
      viewport +
      '; foreground=' +
      result.color +
      ', background=' +
      result.backgroundColor +
      ', ratio=' +
      result.contrastRatio.toFixed(2)
  );
}

async function scanPage(page, route, theme, viewport) {
  const results = await page.evaluate(async (tags) => {
    return window.axe.run(document, {
      runOnly: { type: 'tag', values: tags }
    });
  }, wcagTags);

  const violations = results.violations;
  const blockers = violations.filter((violation) =>
    blockingImpacts.has(violation.impact)
  );
  const warnings = violations.filter(
    (violation) => !blockingImpacts.has(violation.impact)
  );

  console.log(
    '[axe] ' +
      theme +
      ' ' +
      viewport +
      ' ' +
      route +
      ': ' +
      violations.length +
      ' violations, ' +
      results.incomplete.length +
      ' items requiring manual review'
  );

  for (const violation of violations) {
    console.log(
      '  ' +
        (violation.impact ?? 'unknown') +
        ' ' +
        violation.id +
        ': ' +
        violation.help +
        ' (' +
        violation.nodes.length +
        ' affected nodes)'
    );
    for (const node of violation.nodes.slice(0, 5)) {
      console.log(
        '    ' + node.target.join(', ') + ' — ' + node.failureSummary
      );
    }
  }

  if (warnings.length > 0) {
    console.warn(
      '[axe] ' +
        warnings.length +
        ' moderate/minor findings are reported for follow-up; ' +
        'serious and critical findings block CI.'
    );
  }
  assert.equal(
    blockers.length,
    0,
    'Serious or critical accessibility violations on ' +
      route +
      ' (' +
      theme +
      ', ' +
      viewport +
      '): ' +
      blockers.map((violation) => violation.id).join(', ')
  );
}

try {
  await waitForPreview();
  browser = await browserEngine.launch({ headless: true });

  for (const theme of themes) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 }
    });
    await context.addInitScript({ content: axeSource });
    await context.addInitScript((savedTheme) => {
      try {
        const storedTheme = window.localStorage.getItem('guitarlab-theme');
        if (
          storedTheme !== 'system' &&
          storedTheme !== 'light' &&
          storedTheme !== 'dark'
        ) {
          window.localStorage.setItem('guitarlab-theme', savedTheme);
        }
      } catch {
        // Theme persistence is optional in restricted browser contexts.
      }
    }, theme);
    await context.addInitScript(() => {
      window.__guitarlabThemeAtFirstFrame = null;
      requestAnimationFrame(() => {
        window.__guitarlabThemeAtFirstFrame =
          document.documentElement.dataset.theme ?? null;
      });
    });

    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    for (const route of routes) {
      await page.setViewportSize({ width: 320, height: 900 });
      const mobileResponse = await navigateAndWaitFor(page, origin + route);
      if (route === '/') {
        await page.getByRole('link', { name: 'Sign in' }).waitFor();
        await page.waitForFunction(
          (expectedTheme) =>
            document.documentElement.dataset.theme === expectedTheme,
          theme
        );
        await assertPrimaryLessonActionContrast(page, theme, '320px');
      }
      if (route === '/tools/note-recognition') {
        await assertNoteRecognitionTypography(page, '320px');
      }
      const expectedLessonChords = {
        '/learn/y1-w03-lesson': ['Em'],
        '/learn/y1-w04-lesson': ['Em', 'G'],
        '/learn/y1-w05-lesson': ['A', 'D', 'E'],
        '/learn/y1-w06-lesson': ['Em', 'G', 'D', 'A'],
        '/learn/y1-w09-lesson': ['C', 'Am', 'Dm']
      };
      const expectedChordNames = expectedLessonChords[route];
      if (expectedChordNames) {
        const guide = page.locator('.lesson-chord-guide');
        await guide.waitFor({ state: 'visible' });
        const cards = guide.locator('.lesson-chord-card');
        assert.equal(await cards.count(), expectedChordNames.length, route + ' must show only its authored chord shapes.');
        assert.deepEqual(
          await cards.locator('h4').allInnerTexts(),
          expectedChordNames,
          route + ' chord diagrams must follow the lesson chord sequence.'
        );
        const recallButton = guide.locator('.chord-recall-toggle');
        assert.equal((await recallButton.innerText()).trim(), 'Hide chord names');
        assert.equal(await recallButton.getAttribute('aria-pressed'), 'true');
        const recallBounds = await recallButton.boundingBox();
        assert.ok(recallBounds && recallBounds.height >= 44, 'The chord-name recall action must meet the 44px target contract.');
        const diagramSemantics = await cards.locator('.chord-diagram').evaluateAll((elements) =>
          elements.map((element) => ({
            role: element.getAttribute('role'),
            label: element.getAttribute('aria-label') ?? '',
            svgHidden: element.querySelector('svg')?.getAttribute('aria-hidden') === 'true',
            svgFocusable: element.querySelector('svg')?.getAttribute('focusable') === 'false'
          }))
        );
        assert.equal(diagramSemantics.length, expectedChordNames.length);
        diagramSemantics.forEach((diagram, index) => {
          assert.equal(diagram.role, 'img', route + ' chord shape needs image semantics.');
          assert.match(diagram.label, new RegExp('^' + expectedChordNames[index] + ' chord'));
          assert.ok(diagram.label.includes('string 1:') && diagram.label.includes('string 6:'), route + ' chord alternative must describe all six strings.');
          assert.equal(diagram.svgHidden, true, 'Decorative SVG paths must not duplicate the image announcement.');
          assert.equal(diagram.svgFocusable, true, 'Static chord artwork must stay out of keyboard focus order.');
        });

        const hiddenLabelsBeforeKeyboard = await cards.locator('.chord-diagram').evaluateAll((elements) =>
          elements.map((element) => element.getAttribute('aria-label') ?? '')
        );
        expectedChordNames.forEach((name, index) => {
          assert.match(hiddenLabelsBeforeKeyboard[index], new RegExp('^' + name + ' chord'));
        });

        await recallButton.focus();
        await recallButton.press('Space');
        assert.equal((await recallButton.innerText()).trim(), 'Reveal chord names');
        assert.equal(await recallButton.getAttribute('aria-pressed'), 'false');
        assert.equal(await recallButton.evaluate((element) => document.activeElement === element), true, 'Space activation must retain focus on the recall control.');
        const keyboardFocus = await recallButton.evaluate((element) => {
          const style = getComputedStyle(element);
          return { outlineStyle: style.outlineStyle, outlineWidth: Number.parseFloat(style.outlineWidth) };
        });
        assert.equal(keyboardFocus.outlineStyle, 'solid');
        assert.ok(keyboardFocus.outlineWidth >= 3, 'Keyboard focus on chord recall must remain visibly outlined.');
        assert.deepEqual(
          await cards.locator('h4').allInnerTexts(),
          expectedChordNames.map(() => 'Name this chord')
        );
        const hiddenLabels = await cards.locator('.chord-diagram').evaluateAll((elements) =>
          elements.map((element) => element.getAttribute('aria-label') ?? '')
        );
        expectedChordNames.forEach((name, index) => {
          assert.doesNotMatch(hiddenLabels[index], new RegExp('\\b' + name + '\\b', 'i'));
        });

        await recallButton.press('Enter');
        assert.equal((await recallButton.innerText()).trim(), 'Hide chord names');
        assert.equal(await recallButton.getAttribute('aria-pressed'), 'true');
        assert.equal(await recallButton.evaluate((element) => document.activeElement === element), true, 'Enter activation must retain focus on the recall control.');
        assert.deepEqual(await cards.locator('h4').allInnerTexts(), expectedChordNames);
      }
      if (route === '/learn/y1-w01-lesson') {
        const stringMap = page.locator('.visual-learning .string-map');
        const pitchToggle = page.locator('.visual-learning .pitch-toggle');
        await stringMap.waitFor({ state: 'visible' });
        await pitchToggle.waitFor({ state: 'visible' });
        assert.equal(await pitchToggle.getAttribute('aria-pressed'), 'true');
        assert.equal((await pitchToggle.innerText()).trim(), 'Hide pitch names');
        assert.match(await stringMap.getAttribute('aria-label'), /string 1 E4.*string 6 E2/);
        const toggleBounds = await pitchToggle.boundingBox();
        assert.ok(toggleBounds && toggleBounds.height >= 44, 'The pitch recall control must meet the 44px target contract.');

        await pitchToggle.click();
        assert.equal(await pitchToggle.getAttribute('aria-pressed'), 'false');
        assert.equal((await pitchToggle.innerText()).trim(), 'Reveal pitch names');
        assert.match(await stringMap.getAttribute('aria-label'), /hidden for active recall/i);
        assert.doesNotMatch(await stringMap.innerText(), /(?:E4|B3|G3|D3|A2|E2)/);
        assert.ok((await stringMap.innerText()).includes('?'));

        await pitchToggle.click();
        assert.equal(await pitchToggle.getAttribute('aria-pressed'), 'true');
        assert.match(await stringMap.getAttribute('aria-label'), /string 1 E4.*string 6 E2/);
      }
      assert.equal(
        mobileResponse?.status(),
        200,
        'Expected ' + route + ' to load at 320px in ' + theme + ' theme'
      );

      if (route === '/' || route === '/practice') {
        const moreTrigger = page.locator('.mobile-nav-trigger');
        await moreTrigger.click();
        await page
          .locator('.mobile-nav-trigger[aria-expanded="true"]')
          .waitFor({ state: 'visible' });
        assert.equal(await moreTrigger.getAttribute('aria-expanded'), 'true');
        const moreNavigation = page.locator('#mobile-more-navigation');
        await moreNavigation.waitFor({ state: 'visible' });
        await page.waitForFunction(() => {
          const firstDestination = document.querySelector(
            '#mobile-more-navigation a'
          );
          return (
            firstDestination !== null &&
            document.activeElement === firstDestination
          );
        });
        assert.equal(
          await moreNavigation
            .locator('a')
            .first()
            .evaluate((element) => document.activeElement === element),
          true,
          'Opening More navigation must move focus to its first destination.'
        );
        assert.ok(
          (await moreNavigation.locator('a').count()) >= 3,
          'Secondary navigation must retain Songs, preferences and data ' +
            'backups.'
        );
        await page.keyboard.press('Escape');
        assert.equal(await moreTrigger.getAttribute('aria-expanded'), 'false');
        assert.equal(
          await moreTrigger.evaluate(
            (element) => document.activeElement === element
          ),
          true,
          'Escape must close More navigation and restore focus to its trigger.'
        );
      }

      if (route !== '/onboarding') {
        const mobileTabs = page.locator('.mobile-tab-bar');
        await mobileTabs.waitFor({ state: 'visible' });
        assert.deepEqual(
          await mobileTabs.locator('a span').allTextContents(),
          ['Today', 'Learn', 'Practice', 'Tools', 'Progress'],
          'Mobile primary navigation must expose five labelled destinations.'
        );
        const expectedTab =
          route === '/'
            ? 'Today'
            : route.startsWith('/learn')
              ? 'Learn'
              : route.startsWith('/practice')
                ? 'Practice'
                : route.startsWith('/tools')
                  ? 'Tools'
                  : route.startsWith('/skills')
                    ? 'Progress'
                    : null;
        const selectedTabs = mobileTabs.locator('a[aria-current="page"] span');
        if (expectedTab) {
          assert.equal(await selectedTabs.count(), 1);
          assert.equal((await selectedTabs.textContent())?.trim(), expectedTab);
        } else {
          assert.equal(
            await selectedTabs.count(),
            0,
            route +
              ' must not falsely mark an unrelated primary destination current.'
          );
        }
        const tabTargetHeights = await mobileTabs
          .locator('a')
          .evaluateAll((links) =>
            links.map((link) => link.getBoundingClientRect().height)
          );
        assert.ok(
          tabTargetHeights.every((height) => height >= 44),
          'Every mobile tab must provide at least a 44px touch target.'
        );
      } else {
        assert.equal(
          await page.locator('.mobile-tab-bar').count(),
          0,
          'The focused onboarding flow should not display primary navigation.'
        );
      }
      let routeBackIconSelector = null;
      if (route === '/learn') {
        routeBackIconSelector =
          '.catalog-header .back [data-icon="arrow-left"]';
      } else if (route === '/onboarding') {
        routeBackIconSelector =
          '.setup-page header .skip [data-icon="arrow-left"]';
      } else if (route === '/practice') {
        routeBackIconSelector =
          '.practice-page .top > a [data-icon="arrow-left"]';
      } else if (route === '/settings/data') {
        routeBackIconSelector =
          '.data-page header .back-link [data-icon="arrow-left"]';
      } else if (route === '/skills') {
        routeBackIconSelector = '.skill-page > .back [data-icon="arrow-left"]';
      } else if (
        route === '/tools' ||
        route.startsWith('/tools/') ||
        route === '/repertoire'
      ) {
        routeBackIconSelector = '.back-link [data-icon="arrow-left"]';
      }
      if (routeBackIconSelector) {
        assert.equal(
          await page.locator(routeBackIconSelector).count(),
          1,
          route + ' must render the shared SVG back icon.'
        );
      }
      const viewportMeta = await page
        .locator('meta[name="viewport"]')
        .getAttribute('content');
      assert.match(
        viewportMeta ?? '',
        /viewport-fit=cover/,
        'The page must allow the browser to expose device safe-area insets'
      );
      const mobileViewportHeight = await page.evaluate(() => ({
        minHeight: getComputedStyle(document.body).minHeight,
        viewportHeight: window.innerHeight
      }));
      assert.equal(
        Number.parseFloat(mobileViewportHeight.minHeight),
        mobileViewportHeight.viewportHeight,
        'The app body must follow the current mobile viewport height'
      );
      if (route === '/learn/y1-w01-lesson') {
        const outline = await page
          .locator('.lesson-outline')
          .evaluate((element) => ({
            position: getComputedStyle(element).position,
            top: getComputedStyle(element).top
          }));
        assert.equal(outline.position, 'sticky');
        assert.equal(outline.top, '60px');

        const recallSection = page.locator('#lesson-section-recall');
        const optionalAssessment = recallSection.locator('.assessment');
        assert.equal(
          await optionalAssessment.count(),
          1,
          'The first lesson pitch check must appear inside the Review section, after teaching content.'
        );
        assert.match(
          await optionalAssessment.locator('.assessment-guidance').innerText(),
          /optional practice[\s\S]*skip it[\s\S]*does not determine lesson completion/i
        );
        const lessonSectionOrder = await page
          .locator('.content-section')
          .evaluateAll((sections) => sections.map((section) => section.id));
        assert.ok(
          lessonSectionOrder.indexOf('lesson-section-music') >= 0 &&
            lessonSectionOrder.indexOf('lesson-section-recall') >
              lessonSectionOrder.indexOf('lesson-section-music'),
          'The optional pitch recall must follow the authored musical application.'
        );
        const assessmentTextSizes = await optionalAssessment
          .locator('.assessment-heading p, .assessment-item label, .assessment-item select')
          .evaluateAll((elements) =>
            elements.map((element) => Number.parseFloat(getComputedStyle(element).fontSize))
          );
        assert.ok(
          assessmentTextSizes.length > 0 && assessmentTextSizes.every((size) => size >= 14),
          'Assessment instructions and input labels must remain readable at 14px or larger.'
        );
      }

      if (route === '/') {
        assertResponseSecurityHeaders(mobileResponse);
      }
      await page.locator('main').first().waitFor({ state: 'visible' });
      await page.waitForFunction(() => {
        const main = document.querySelector('main');
        return (
          main?.id === 'main-content' &&
          document.querySelectorAll('#main-content').length === 1
        );
      });
      assert.equal(
        await page
          .locator('#main-content')
          .evaluate((element) => element.tagName),
        'MAIN',
        route + ' must expose one unique main-content landmark in ' + theme
      );
      await page.evaluate(async () => {
        if (document.fonts?.ready) await document.fonts.ready;
      });

      const mobileLayout = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth
      }));
      assert.ok(
        mobileLayout.content <= mobileLayout.viewport,
        route +
          ' has horizontal page overflow at 320px in ' +
          theme +
          ' theme: ' +
          JSON.stringify(mobileLayout)
      );

      const undersizedTextControls = await page.evaluate(() =>
        Array.from(
          document.querySelectorAll(
            'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="hidden"]), select, textarea'
          )
        )
          .map((control) => ({
            element: control.tagName.toLowerCase(),
            type: control.getAttribute('type'),
            fontSize: Number.parseFloat(getComputedStyle(control).fontSize)
          }))
          .filter((control) => control.fontSize < 16)
      );
      assert.deepEqual(
        undersizedTextControls,
        [],
        route + ' has text controls below 16px in ' + theme + ' theme'
      );

      if (route.startsWith('/learn/') && route !== '/learn') {
        const undersizedBreadcrumbLinks = await page.evaluate(() =>
          Array.from(document.querySelectorAll('.breadcrumbs a'))
            .map((element) => {
              const rect = element.getBoundingClientRect();
              return {
                text: element.textContent?.trim(),
                width: rect.width,
                height: rect.height
              };
            })
            .filter((element) => element.width < 24 || element.height < 24)
        );
        assert.deepEqual(
          undersizedBreadcrumbLinks,
          [],
          route + ' has lesson breadcrumb links smaller than 24px by 24px at 320px in ' + theme + ' theme'
        );
      }

      if (route === '/onboarding') {
        const onboardingCopySizes = await page.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              '.intro, .custom-practice, .custom-practice-help, .preference-effect, .privacy-note'
            )
          ).map((element) =>
            Number.parseFloat(getComputedStyle(element).fontSize)
          )
        );
        assert.ok(
          onboardingCopySizes.length > 0 &&
            onboardingCopySizes[0] >= 16 &&
            onboardingCopySizes.every((fontSize) => fontSize >= 15),
          'Onboarding explanations must use 16px body text and readable supporting text.'
        );
      }
      if (route === '/settings/data') {
        const settingsCopySizes = await page.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              '.intro, .section-copy, .backup-panel p, .reset-label, .privacy-note'
            )
          ).map((element) =>
            Number.parseFloat(getComputedStyle(element).fontSize)
          )
        );
        assert.ok(
          settingsCopySizes.length > 0 &&
            settingsCopySizes.slice(0, 3).every((fontSize) => fontSize >= 16) &&
            settingsCopySizes.every((fontSize) => fontSize >= 15),
          'Backup, reset and privacy instructions must remain readable.'
        );
      }

      if (route.startsWith('/tools/')) {
        const toolInstructions = await page.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              '.page-heading p, .guidance-panel p, .guidance-panel li, .visual-hint, .tuning-guidance p'
            )
          )
            .map((element) =>
              Number.parseFloat(getComputedStyle(element).fontSize)
            )
            .filter(Number.isFinite)
        );
        assert.ok(
          toolInstructions.length > 0 &&
            toolInstructions.every((fontSize) => fontSize >= 16),
          route + ' must use 16px body text for tool instructions.'
        );
      }
      if (route === '/repertoire') {
        const repertoireCopy = await page.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              '.page-heading p, .empty-copy, .rights-note'
            )
          ).map((element) =>
            Number.parseFloat(getComputedStyle(element).fontSize)
          )
        );
        assert.ok(
          repertoireCopy.length > 0 &&
            repertoireCopy.every((fontSize) => fontSize >= 15),
          'Repertoire guidance and rights copy must remain readable.'
        );
        await page
          .getByRole('heading', { name: 'Work on one short passage' })
          .waitFor();
        assert.equal(
          await page.getByRole('heading', { name: 'Work on one short passage' }).count(),
          1,
          'Repertoire must provide a concise, rights-safe practice routine.'
        );
        assert.match(
          await page.locator('.rights-note').innerText(),
          /does not import,\s*stream,\s*store or display third-party audio, tabs, scores or lyrics/i
        );

      }

      if (route === '/tools') {
        const smallestToolCopy = await page.evaluate(() =>
          Math.min(
            ...Array.from(
              document.querySelectorAll('.page-heading > p, .tool-copy > p')
            ).map((element) =>
              Number.parseFloat(getComputedStyle(element).fontSize)
            )
          )
        );
        assert.ok(
          smallestToolCopy >= 16,
          'Tools instructions and descriptions must use readable 16px body copy.'
        );
      }
      if (route === '/skills') {
        const skillCopySizes = await page.evaluate(() =>
          Array.from(
            document.querySelectorAll('header > p, .guide-item p')
          )
            .filter((element) => element.getClientRects().length > 0)
            .map((element) => Number.parseFloat(getComputedStyle(element).fontSize))
        );
        assert.ok(
          skillCopySizes.length > 0 &&
            skillCopySizes.every((fontSize) => fontSize >= 15),
          'Skills guidance and supporting copy must meet the 15px supporting-text token.'
        );

        const skillsRecoveryPage = await context.newPage();
        try {
          await skillsRecoveryPage.setViewportSize({ width: 320, height: 900 });
          await navigateAndWaitFor(skillsRecoveryPage, origin + '/skills');
          await skillsRecoveryPage.locator('#skill-search').fill('no-matching-skill-query-7f2c');
          const clearFilters = skillsRecoveryPage.getByRole('button', { name: 'Clear search and category' });
          await clearFilters.waitFor({ state: 'visible' });
          const clearBounds = await clearFilters.boundingBox();
          assert.ok(clearBounds && clearBounds.height >= 44, 'The Skills empty-state recovery action must meet the 44px target contract.');
          await clearFilters.click();
          await skillsRecoveryPage.locator('.skill-choice').first().waitFor({ state: 'visible' });

          await skillsRecoveryPage.locator('.skill-choice').first().click();
          const mobileBack = skillsRecoveryPage.getByRole('button', { name: /All skills/ });
          await mobileBack.waitFor({ state: 'visible' });
          const backBounds = await mobileBack.boundingBox();
          assert.ok(backBounds && backBounds.height >= 44, 'The Skills mobile detail back action must meet the 44px target contract.');
          await mobileBack.click();
          await skillsRecoveryPage.locator('.skill-list:not(.mobile-hidden)').waitFor({ state: 'visible' });
        } finally {
          await skillsRecoveryPage.close();
        }
      }

      if (route === '/learn/y1-w01-lesson') {
        const metronomeLink = page.locator(
          '.lesson-tool-links a[href*="/tools/metronome"]'
        );
        assert.match(
          await metronomeLink.innerText(),
          /Open metronome at 50 BPM/,
          'The lesson should announce its starting tempo in the metronome action.'
        );
        const metronomeHref = await metronomeLink.getAttribute('href');
        assert.ok(
          metronomeHref,
          'The lesson should link to its metronome tool.'
        );
        assert.equal(
          new URL(metronomeHref, origin).searchParams.get('bpm'),
          '50',
          'The lesson starting tempo should be carried into the metronome URL.'
        );
        const metronomePage = await context.newPage();
        await navigateAndWaitFor(
          metronomePage,
          new URL(metronomeHref, origin).toString(),
          'input[aria-label="Enter tempo in beats per minute"]'
        );
        assert.equal(
          await metronomePage
            .getByRole('spinbutton', {
              name: 'Enter tempo in beats per minute'
            })
            .inputValue(),
          '50',
          'The metronome should initialize from the lesson starting tempo.'
        );
        await metronomePage.close();

        const lessonCopySizes = await page.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              '.content-section p, .content-section li, .sidebar-card p, .practice-options li, .mastery-note'
            )
          )
            .map((element) =>
              Number.parseFloat(getComputedStyle(element).fontSize)
            )
            .filter(Number.isFinite)
        );
        assert.ok(
          lessonCopySizes.length > 0 && Math.min(...lessonCopySizes) >= 15,
          'Lesson instructions, supporting explanations and sidebar guidance must stay readable.'
        );
        const undersizedLessonActions = await page.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              '.resume-button, .checkpoint-actions button, .completion-actions button, .block-complete'
            )
          )
            .map((element) => ({
              text: element.textContent?.trim(),
              height: element.getBoundingClientRect().height
            }))
            .filter((element) => element.height < 44)
        );
        assert.deepEqual(
          undersizedLessonActions,
          [],
          'Lesson progress and completion actions must meet the 44px target height.'
        );
      }

      await scanPage(page, route, theme, '320px');
      if (route === '/') {
        await assertDashboardTypography(page, '320px');
      }

      await page.setViewportSize({ width: 1440, height: 1000 });
      if (route === '/onboarding') {
        assert.equal(
          await page.locator('.mobile-tab-bar').count(),
          0,
          'The focused onboarding flow must remain free of mobile primary navigation.'
        );
      } else {
        assert.equal(
          await page
            .locator('.mobile-tab-bar')
            .evaluate((element) => getComputedStyle(element).display),
          'none',
          'Mobile primary tabs must not replace desktop navigation.'
        );
      }
      await scanPage(page, route, theme, 'desktop');
      if (route === '/') {
        await assertDashboardTypography(page, 'desktop');
        await assertPrimaryLessonActionContrast(page, theme, '1440px');
      }
      // 640 CSS px represents 200% zoom reflow from a 1280px desktop viewport.
      // This does not emulate browser UI zoom.
      for (const width of [360, 390, 640, 768, 1280]) {
        await page.setViewportSize({ width, height: 1000 });
        const responsiveTabVisibility = await page.evaluate(() => {
          const tabBar = document.querySelector('.mobile-tab-bar');
          return tabBar ? getComputedStyle(tabBar).display !== 'none' : false;
        });
        assert.equal(
          responsiveTabVisibility,
          width <= 760 && route !== '/onboarding',
          route + ' must show mobile tabs only at mobile widths.'
        );
        const responsiveLayout = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          content: document.documentElement.scrollWidth,
          undersizedControls: Array.from(
            document.querySelectorAll(
              'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="hidden"]), select, textarea'
            )
          )
            .map((control) =>
              Number.parseFloat(getComputedStyle(control).fontSize)
            )
            .filter((fontSize) => fontSize < 16),
          visibleButtons: Array.from(document.querySelectorAll('button'))
            .filter(
              (button) =>
                button.getClientRects().length > 0 &&
                !button.closest('details:not([open])')
            )
            .map((button) => {
              const labelledBy = button.getAttribute('aria-labelledby');
              const referencedLabel = labelledBy
                ? labelledBy
                    .split(/\s+/)
                    .map(
                      (id) =>
                        document.getElementById(id)?.textContent?.trim() ?? ''
                    )
                    .join(' ')
                    .trim()
                : '';
              const bounds = button.getBoundingClientRect();
              return {
                accessibleName:
                  button.getAttribute('aria-label')?.trim() ||
                  referencedLabel ||
                  button.innerText?.trim() ||
                  button.title?.trim() ||
                  '',
                width: bounds.width,
                height: bounds.height
              };
            })
        }));
        assert.ok(
          responsiveLayout.content <= responsiveLayout.viewport,
          route + ' has horizontal overflow at ' + width + 'px in ' + theme
        );
        assert.deepEqual(
          responsiveLayout.undersizedControls,
          [],
          route + ' has text controls below 16px at ' + width + 'px in ' + theme
        );
        assert.deepEqual(
          responsiveLayout.visibleButtons.filter(
            (button) => !button.accessibleName
          ),
          [],
          route +
            ' has a visible button without an accessible name at ' +
            width +
            'px in ' +
            theme
        );
        assert.deepEqual(
          responsiveLayout.visibleButtons.filter(
            (button) => button.width < 44 || button.height < 44
          ),
          [],
          route +
            ' has a visible button below the 44px target at ' +
            width +
            'px in ' +
            theme
        );
        if (route === '/tools') {
          const toolNavigationTargets = await page.evaluate(() => ({
            links: Array.from(document.querySelectorAll('.open-tool')).map((link) => ({
              label: link.textContent?.trim() ?? '',
              width: link.getBoundingClientRect().width,
              height: link.getBoundingClientRect().height
            })),
            back: (() => {
              const link = document.querySelector('.back-link');
              if (!link) return null;
              const bounds = link.getBoundingClientRect();
              return { width: bounds.width, height: bounds.height };
            })()
          }));
          assert.equal(
            toolNavigationTargets.links.length,
            8,
            'The Tools hub must retain all eight tool/project destinations.'
          );
          assert.ok(
            toolNavigationTargets.links.every((link) => link.width >= 44 && link.height >= 44),
            'Every Tools hub destination must provide a 44px minimum hit area: ' +
              JSON.stringify(toolNavigationTargets.links)
          );
          assert.ok(
            toolNavigationTargets.back !== null &&
              toolNavigationTargets.back.width >= 44 &&
              toolNavigationTargets.back.height >= 44,
            'The Tools hub back link must provide a 44px minimum hit area.'
          );
        }
        if (route === '/tools/fretboard' && width <= 640) {
          const fretboardScroll = await page
            .locator('.fretboard-scroll')
            .evaluate((element) => ({
              clientWidth: element.clientWidth,
              scrollWidth: element.scrollWidth
            }));
          assert.ok(
            fretboardScroll.scrollWidth > fretboardScroll.clientWidth,
            'Fretboard note targets must remain at least 44px wide and scroll inside the diagram on narrow screens.'
          );
        }
      }
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await navigateAndWaitFor(page, origin + '/learn');
    await page.locator('.mobile-nav-trigger').click();
    const appearance = page.locator(
      '#mobile-more-navigation .mobile-theme-control select[aria-label="Appearance"]'
    );
    await appearance.waitFor({ state: 'visible' });
    await waitForAppearancePreference(page, theme);
    const firstFrameTheme = await page.evaluate(() => ({
      applied: document.documentElement.dataset.theme,
      firstFrame: window.__guitarlabThemeAtFirstFrame,
      preference: document.documentElement.dataset.themePreference
    }));
    assert.equal(firstFrameTheme.applied, theme);
    assert.equal(
      firstFrameTheme.firstFrame,
      theme,
      'The selected theme must be applied before the first rendered frame'
    );
    assert.equal(firstFrameTheme.preference, theme);

    assert.equal(await appearance.inputValue(), theme);
    await appearance.selectOption('system');
    assert.equal(
      await page.evaluate(() => localStorage.getItem('guitarlab-theme')),
      'system'
    );

    await page.emulateMedia({ colorScheme: 'light' });
    await page.waitForFunction(
      () => document.documentElement.dataset.theme === 'light'
    );
    assert.equal(
      await page.locator('meta[name="theme-color"]').getAttribute('content'),
      '#F5F4F0'
    );
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.waitForFunction(
      () => document.documentElement.dataset.theme === 'dark'
    );
    assert.equal(
      await page.locator('meta[name="theme-color"]').getAttribute('content'),
      '#101318'
    );

    await appearance.selectOption('light');
    assert.equal(
      await page.evaluate(() => document.documentElement.dataset.theme),
      'light'
    );
    assert.equal(
      await page.evaluate(() => localStorage.getItem('guitarlab-theme')),
      'light'
    );
    await appearance.selectOption('dark');
    assert.equal(
      await page.evaluate(() => document.documentElement.dataset.theme),
      'dark'
    );
    assert.equal(
      await page.evaluate(() => localStorage.getItem('guitarlab-theme')),
      'dark'
    );

    await page.setViewportSize({ width: 390, height: 844 });
    await navigateAndWaitFor(page, origin);
    await page.locator('.mobile-nav-trigger').click();
    const dashboardAppearance = page.locator(
      '#mobile-more-navigation .mobile-theme-control select[aria-label="Appearance"]'
    );
    await dashboardAppearance.waitFor({ state: 'visible' });
    await waitForAppearancePreference(page, 'dark');
    assert.equal(await dashboardAppearance.inputValue(), 'dark');
    await dashboardAppearance.selectOption('light');
    assert.deepEqual(
      await page.evaluate(() => ({
        preference: document.documentElement.dataset.themePreference,
        theme: document.documentElement.dataset.theme,
        stored: localStorage.getItem('guitarlab-theme'),
        themeColor: document
          .querySelector('meta[name="theme-color"]')
          ?.getAttribute('content')
      })),
      {
        preference: 'light',
        theme: 'light',
        stored: 'light',
        themeColor: '#F5F4F0'
      }
    );
    await navigateAndWaitFor(page, origin + '/practice');
    await page.locator('.mobile-nav-trigger').click();
    const sharedAppearance = page.locator(
      '#mobile-more-navigation .mobile-theme-control select[aria-label="Appearance"]'
    );
    await sharedAppearance.waitFor({ state: 'visible' });
    await waitForAppearancePreference(page, 'light');
    assert.equal(
      await sharedAppearance.inputValue(),
      'light',
      'Shared navigation must reflect the appearance selected on Today'
    );
    await sharedAppearance.selectOption('system');
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.waitForFunction(
      () => document.documentElement.dataset.theme === 'dark'
    );
    assert.equal(
      await page.locator('meta[name="theme-color"]').getAttribute('content'),
      '#101318'
    );
    await page.emulateMedia({ colorScheme: 'light' });
    await page.waitForFunction(
      () => document.documentElement.dataset.theme === 'light'
    );
    assert.equal(
      await page.locator('meta[name="theme-color"]').getAttribute('content'),
      '#F5F4F0'
    );

    if (theme === 'dark') {
      await page.setViewportSize({ width: 390, height: 844 });
      await navigateAndWaitFor(page, origin);
      await page.keyboard.press('Tab');
      const firstFocus = await page.evaluate(() => ({
        text: document.activeElement?.textContent?.trim() ?? '',
        visible:
          document.activeElement instanceof HTMLElement &&
          document.activeElement.getBoundingClientRect().width > 0
      }));
      assert.match(
        firstFocus.text,
        /Skip to main content/,
        'The first keyboard stop should be the global skip link'
      );
      assert.equal(
        firstFocus.visible,
        true,
        'The skip link should be visible on focus'
      );
      await page.keyboard.press('Enter');
      await page.waitForFunction(
        () => document.activeElement?.id === 'main-content'
      );
      assert.equal(
        await page.evaluate(() => document.activeElement?.tagName),
        'MAIN',
        'Skip navigation must focus the actual page main landmark'
      );
      const mainFocusIndicator = await page
        .locator('main#main-content')
        .evaluate((element) => {
          const style = getComputedStyle(element);
          const bounds = element.getBoundingClientRect();
          return {
            outlineStyle: style.outlineStyle,
            outlineWidth: Number.parseFloat(style.outlineWidth),
            visible: bounds.width > 0 && bounds.height > 0
          };
        });
      assert.equal(
        mainFocusIndicator.outlineStyle,
        'solid',
        'Skip navigation must expose a visible focus indicator on the main landmark'
      );
      assert.ok(
        mainFocusIndicator.outlineWidth >= 3 && mainFocusIndicator.visible,
        'The focused main landmark must have a visible 3px focus indicator'
      );
      await page.keyboard.press('Tab');
      const keyboardFocus = await page.evaluate(() => {
        const active = document.activeElement;
        const style = active ? getComputedStyle(active) : null;
        const bounds = active?.getBoundingClientRect();
        return {
          tagName: active?.tagName ?? '',
          outlineStyle: style?.outlineStyle ?? '',
          outlineWidth: Number.parseFloat(style?.outlineWidth ?? '0'),
          visible: Boolean(bounds && bounds.width > 0 && bounds.height > 0)
        };
      });
      assert.ok(
        ['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(
          keyboardFocus.tagName
        ),
        'Tab must move from main content to a real interactive control'
      );
      assert.equal(
        keyboardFocus.outlineStyle,
        'solid',
        'Keyboard navigation must expose a visible focus outline'
      );
      assert.ok(
        keyboardFocus.outlineWidth >= 3 && keyboardFocus.visible,
        'The keyboard-focused control must have a visible 3px focus indicator'
      );
    }

    await navigateAndWaitFor(
      page,
      origin + '/settings/data',
      'label.file-picker'
    );
    const restorePicker = page
      .locator('label.file-picker')
      .filter({ has: page.locator('input[type="file"]') });
    const restoreInput = page.locator('input[type="file"]');
    await restoreInput.focus();
    const restorePickerFocus = await restorePicker.evaluate((label) => ({
      outlineStyle: getComputedStyle(label).outlineStyle,
      outlineWidth: Number.parseFloat(getComputedStyle(label).outlineWidth),
      height: label.getBoundingClientRect().height
    }));
    assert.equal(restorePickerFocus.outlineStyle, 'solid');
    assert.ok(restorePickerFocus.outlineWidth >= 3);
    assert.ok(restorePickerFocus.height >= 44);

    assert.deepEqual(
      pageErrors,
      [],
      'Browser runtime errors in ' + theme + ' theme: ' + pageErrors.join('; ')
    );
    await context.close();
  }

  console.log(
    'Accessibility checks passed with ' +
      (process.env.GUITARLAB_BROWSER_ENGINE ?? 'chromium') +
      ': ' +
      routes.length +
      ' routes in dark ' +
      'and light themes, WCAG A/AA axe scans at desktop and 320px, ' +
      'narrow-screen reflow, real-main skip navigation, restore-picker ' +
      'focus, and mobile control sizing.'
  );
} catch (error) {
  console.error(error);
  console.error('Wrangler preview output:\n' + serverOutput);
  process.exitCode = 1;
} finally {
  await browser?.close();
  if (server.pid && process.platform !== 'win32') {
    try {
      process.kill(-server.pid, 'SIGTERM');
    } catch {
      // The preview process may already have exited.
    }
  } else {
    server.kill('SIGTERM');
  }
}
