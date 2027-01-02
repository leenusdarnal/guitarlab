#!/usr/bin/env node
import assert from 'node:assert/strict';
import { appendFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, relative } from 'node:path';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

import { chromium } from 'playwright';

import {
  formatRouteTransferReport,
  normalizeResourceTiming,
  normalizeWebVitals,
  summarizeRequests
} from './route-transfer-report.mjs';

const port = Number(process.env.GUITARLAB_PERF_PORT ?? 8788);
const inspectorPort = Number(process.env.GUITARLAB_PREVIEW_INSPECTOR_PORT ?? port + 1000);
assert.ok(Number.isInteger(port) && port > 0 && port < 65536, 'GUITARLAB_PERF_PORT must be a valid TCP port.');

const configuredBaseUrl = process.env.GUITARLAB_PERF_BASE_URL;
const origin = configuredBaseUrl
  ? new URL(configuredBaseUrl).origin
  : `http://127.0.0.1:${port}`;

const routes = [
  '/',
  '/learn',
  '/learn/y1-w01-lesson',
  '/practice',
  '/tools'
];

const profiles = [
  { name: 'desktop', width: 1365, height: 900 },
  { name: 'mobile-viewport', width: 390, height: 844 }
];

const reportPath = fileURLToPath(
  new URL('../.svelte-kit/output/client/route-transfer-report.json', import.meta.url)
);

let previewProcess;
let previewOutput = '';

function startPreviewServer() {
  previewProcess = spawn(
    'npm',
    ['run', 'preview', '--', '--ip', '127.0.0.1', '--port', String(port), '--inspector-port', String(inspectorPort)],
    {
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: process.platform !== 'win32'
    }
  );

  previewProcess.stdout.on('data', (chunk) => {
    previewOutput += chunk.toString();
  });
  previewProcess.stderr.on('data', (chunk) => {
    previewOutput += chunk.toString();
  });
  previewProcess.on('error', (error) => {
    previewOutput += `\nPreview process error: ${error.message}`;
  });
}

async function waitForPreviewServer() {
  let ready = false;

  for (let attempt = 0; attempt < 45; attempt += 1) {
    if (
      !previewProcess ||
      previewProcess.exitCode !== null ||
      previewProcess.signalCode !== null
    ) {
      throw new Error(`Wrangler preview exited early.\n${previewOutput}`);
    }

    try {
      const response = await fetch(origin);
      if (response.ok) {
        ready = true;
        break;
      }
    } catch {
      // Wrangler is still starting.
    }

    await delay(1000);
  }

  assert.equal(
    ready,
    true,
    `Wrangler preview did not become ready.\n${previewOutput}`
  );
}

async function stopPreviewServer() {
  const current = previewProcess;
  if (!current) return;

  const exited = new Promise((resolve) => {
    if (current.exitCode !== null || current.signalCode !== null) {
      resolve();
    } else {
      current.once('exit', resolve);
    }
  });

  if (current.pid && process.platform !== 'win32') {
    try {
      process.kill(-current.pid, 'SIGTERM');
    } catch {
      // Wrangler may already have stopped.
    }
  } else {
    current.kill('SIGTERM');
  }

  await Promise.race([exited, delay(5000)]);
  previewProcess = null;
}

async function captureRoute(browser, path, profile) {
  const context = await browser.newContext({
    viewport: { width: profile.width, height: profile.height },
    deviceScaleFactor: 1,
    serviceWorkers: 'block'
  });

  try {
    const page = await context.newPage();
    page.setDefaultNavigationTimeout(45000);
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await page.addInitScript(() => {
      performance.setResourceTimingBufferSize(2000);
      const metrics = { lcpMs: null, cls: 0, layoutShifts: null };
      const roundRect = (rect) => ({
        x: Math.round(rect.x * 10) / 10,
        y: Math.round(rect.y * 10) / 10,
        width: Math.round(rect.width * 10) / 10,
        height: Math.round(rect.height * 10) / 10
      });
      const describeNode = (node) => {
        if (!(node instanceof Element)) return 'unknown';
        const classes = Array.from(node.classList).slice(0, 3).map((name) => '.' + name).join('');
        return node.tagName.toLowerCase() + (node.id ? '#' + node.id : '') + classes;
      };
      const recordLayoutShifts = (entries) => {
        if (!Array.isArray(metrics.layoutShifts)) return;
        for (const entry of entries) {
          if (entry.hadRecentInput) continue;
          metrics.cls += entry.value;
          if (metrics.layoutShifts.length >= 20) continue;
          metrics.layoutShifts.push({
            value: Math.round(entry.value * 1000) / 1000,
            startTimeMs: Math.round(entry.startTime * 10) / 10,
            sources: (entry.sources ?? []).slice(0, 4).map((source) => {
              const element = source.node instanceof Element ? source.node : null;
              const style = element ? getComputedStyle(element) : null;
              return {
                selector: describeNode(source.node),
                connected: Boolean(element?.isConnected),
                display: style?.display ?? null,
                visibility: style?.visibility ?? null,
                previousRect: roundRect(source.previousRect),
                currentRect: roundRect(source.currentRect)
              };
            })
          });
        }
      };
      Object.defineProperty(window, '__guitarlabWebVitals', { value: metrics, configurable: false });
      Object.defineProperty(window, '__guitarlabRecordLayoutShifts', { value: recordLayoutShifts, configurable: false });

      if ('PerformanceObserver' in window) {
        try {
          const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) metrics.lcpMs = entry.startTime;
          });
          observer.observe({ type: 'largest-contentful-paint', buffered: true });
          window.__guitarlabLcpObserver = observer;
        } catch {
          // Unsupported LCP observation remains unavailable in the report.
        }

        try {
          const observer = new PerformanceObserver((list) => {
            recordLayoutShifts(list.getEntries());
          });
          observer.observe({ type: 'layout-shift', buffered: true });
          metrics.layoutShifts = [];
          window.__guitarlabClsObserver = observer;
        } catch {
          // Unsupported layout-shift observation remains unavailable in the report.
        }
      }
    });

    const statuses = new Map();
    page.on('response', (response) => {
      try {
        const responseUrl = new URL(response.url());
        if (responseUrl.origin === origin) {
          statuses.set(response.url(), response.status());
        }
      } catch {
        // Ignore malformed or non-HTTP response URLs.
      }
    });

    const targetUrl = new URL(path, origin).toString();
    const response = await page.goto(targetUrl, { waitUntil: 'load' });
    assert.ok(response, `No document response was recorded for ${path}.`);
    assert.ok(
      response.ok(),
      `Route ${path} returned HTTP ${response.status()} in ${profile.name} profile.`
    );

    await page.evaluate(async () => {
      await document.fonts.ready;
      return true;
    });
    await delay(500);

    const webVitals = await page.evaluate(() => {
      const lcpObserver = window.__guitarlabLcpObserver;
      const clsObserver = window.__guitarlabClsObserver;
      for (const entry of lcpObserver?.takeRecords() ?? []) {
        window.__guitarlabWebVitals.lcpMs = entry.startTime;
      }
      window.__guitarlabRecordLayoutShifts?.(clsObserver?.takeRecords() ?? []);
      lcpObserver?.disconnect();
      clsObserver?.disconnect();
      return {
        lcpMs: window.__guitarlabWebVitals.lcpMs,
        cls: window.__guitarlabWebVitals.cls,
        layoutShifts: window.__guitarlabWebVitals.layoutShifts,
        practicePrinciple: (() => {
          const element = document.querySelector('aside.principle');
          if (!element) return { exists: false, connected: false, display: null, visibility: null, opacity: null, rect: null };
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return {
            exists: true,
            connected: element.isConnected,
            display: style.display,
            visibility: style.visibility,
            opacity: Number(style.opacity),
            rect: {
              x: Math.round(rect.x * 10) / 10,
              y: Math.round(rect.y * 10) / 10,
              width: Math.round(rect.width * 10) / 10,
              height: Math.round(rect.height * 10) / 10
            }
          };
        })()
      };
    });

    const timingEntries = await page.evaluate(() => {
      const readEntry = (entry) => ({
        name: entry.name,
        initiatorType: entry.initiatorType,
        encodedBodySize: entry.encodedBodySize,
        decodedBodySize: entry.decodedBodySize,
        transferSize: entry.transferSize,
        duration: entry.duration
      });

      return [
        ...performance.getEntriesByType('navigation').map(readEntry),
        ...performance.getEntriesByType('resource').map(readEntry)
      ];
    });

    const requests = timingEntries
      .map((entry) => normalizeResourceTiming(entry, origin, statuses))
      .filter(Boolean);

    const summary = summarizeRequests(requests);
    assert.ok(
      summary.requestCount > 0 && summary.transferBytes > 0,
      `No measurable same-origin transfer was captured for ${path} (${profile.name}).`
    );

    const finalUrl = new URL(page.url());
    assert.equal(
      finalUrl.origin,
      origin,
      `Route ${path} unexpectedly navigated away from the local application origin.`
    );

    return {
      path,
      profile: profile.name,
      viewport: { width: profile.width, height: profile.height },
      status: response.status(),
      ...summary,
      webVitals: normalizeWebVitals(webVitals)
    };
  } finally {
    await context.close();
  }
}


async function captureInteractionInp(browser, path, profile) {
  const context = await browser.newContext({
    viewport: { width: profile.width, height: profile.height },
    deviceScaleFactor: 1,
    serviceWorkers: 'block'
  });

  try {
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    await page.addInitScript(() => {
      const state = { supported: false, entries: [], observerError: null };
      Object.defineProperty(window, '__guitarlabInp', { value: state, configurable: false });
      if (!('PerformanceObserver' in window)) return;
      try {
        if (!(PerformanceObserver.supportedEntryTypes ?? []).includes('event')) return;
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.interactionId > 0) state.entries.push({
              name: entry.name, startTime: entry.startTime, duration: entry.duration,
              processingStart: entry.processingStart, processingEnd: entry.processingEnd,
              interactionId: entry.interactionId
            });
          }
        });
        observer.observe({ type: 'event', buffered: true, durationThreshold: 16 });
        state.supported = true;
        window.__guitarlabInpObserver = observer;
      } catch (error) {
        state.observerError = String(error);
      }
    });

    const response = await page.goto(new URL(path, origin).toString(), { waitUntil: 'load' });
    assert.ok(response?.ok(), `INP route ${path} did not load successfully.`);
    await page.waitForFunction(() => document.documentElement.dataset.guitarlabReady === 'true');
    await page.evaluate(() => document.fonts.ready);

    const scenarios = [
      {
        name: 'theme-preference-change',
        run: async () => {
          if (profile.width <= 760) await page.locator('.mobile-nav-trigger').click();
          const appearance = page.getByRole('combobox', { name: 'Appearance' }).first();
          if (!(await appearance.count())) throw new Error('Appearance control is not available in this viewport.');
          await appearance.selectOption('dark');
          await page.waitForTimeout(50);
          await appearance.selectOption('system');
          if (profile.width <= 760) await page.locator('.mobile-nav-trigger').click();
        }
      },
      {
        name: 'learner-planner-toggle',
        run: async () => {
          if (path !== '/') return 'not-applicable';
          const planner = page.locator('#practice-planner-details');
          if (!(await planner.count())) throw new Error('Practice planner disclosure is expected on the dashboard but was not found.');
          const summary = planner.locator('summary');
          if (!(await planner.evaluate((node) => node.open))) await summary.click();
          await page.waitForFunction(() => document.querySelector('#practice-planner-details')?.open === true);
          if (await planner.evaluate((node) => node.open)) await summary.click();
        }
      },
      {
        name: 'primary-route-navigation',
        run: async () => {
          const practice = page.getByRole('link', { name: 'Practice', exact: true }).first();
          await practice.click();
          await page.waitForURL('**/practice');
          await page.getByRole('heading').first().waitFor();
        }
      }
    ];

    const completed = [];
    for (const scenario of scenarios) {
      try {
        const result = await scenario.run();
        completed.push(result === 'not-applicable'
          ? { name: scenario.name, status: 'skipped', reason: 'not present on this route' }
          : { name: scenario.name, status: 'passed' });
      } catch (error) {
        completed.push({ name: scenario.name, status: 'failed', error: String(error) });
      }
      await page.waitForTimeout(150);
    }

    const snapshot = await page.evaluate(() => {
      const state = window.__guitarlabInp;
      const observer = window.__guitarlabInpObserver;
      for (const entry of observer?.takeRecords() ?? []) {
        if (entry.interactionId > 0) state.entries.push({
          name: entry.name, startTime: entry.startTime, duration: entry.duration,
          processingStart: entry.processingStart, processingEnd: entry.processingEnd,
          interactionId: entry.interactionId
        });
      }
      observer?.disconnect();
      return { supported: state.supported, observerError: state.observerError, entries: state.entries };
    });

    const grouped = new Map();
    for (const entry of snapshot.entries) {
      const current = grouped.get(entry.interactionId) ?? {
        interactionId: entry.interactionId, latencyMs: 0, events: []
      };
      current.latencyMs = Math.max(current.latencyMs, entry.duration);
      current.events.push({
        name: entry.name,
        durationMs: Math.round(entry.duration * 10) / 10,
        inputDelayMs: Math.round((entry.processingStart - entry.startTime) * 10) / 10,
        processingMs: Math.round((entry.processingEnd - entry.processingStart) * 10) / 10,
        presentationDelayMs: Math.max(0, Math.round((entry.startTime + entry.duration - entry.processingEnd) * 10) / 10)
      });
      grouped.set(entry.interactionId, current);
    }
    const interactions = [...grouped.values()].map((value) => ({
      ...value, latencyMs: Math.round(value.latencyMs * 10) / 10
    }));
    const successful = completed.filter((item) => item.status === 'passed').length;
    const failed = completed.filter((item) => item.status === 'failed').length;

    return {
      path, profile: profile.name, interactionScenarios: completed,
      eventTimingSupported: snapshot.supported, observerError: snapshot.observerError,
      interactionCount: interactions.length,
      inpMs: failed === 0 && interactions.length ? Math.max(...interactions.map((item) => item.latencyMs)) : null,
      interactions,
      captureStatus: !snapshot.supported ? 'unsupported' :
        failed > 0 ? 'failed' : successful === 0 ? 'no-interactions' : interactions.length === 0 ? 'no-event-timing-entries' : 'captured'
    };
  } finally {
    await context.close();
  }
}

let browser;

try {
  if (!configuredBaseUrl) {
    startPreviewServer();
    await waitForPreviewServer();
  }

  browser = await chromium.launch({ headless: true });

  const measuredRoutes = [];
  for (const profile of profiles) {
    for (const path of routes) {
      const result = await captureRoute(browser, path, profile);
      measuredRoutes.push(result);
      if (path === '/practice' && result.webVitals.cls !== null) {
        assert.ok(
          result.webVitals.cls <= 0.1,
          `Practice Studio cold-cache CLS exceeded the local lab guardrail for ${profile.name}: ${result.webVitals.cls}. Inspect CLS attribution in the report.`
        );
      }
      console.log(
        `${profile.name} ${path}: ${result.requestCount} requests, ${result.encodedBodyBytes} encoded body bytes, ${result.transferBytes} transferred bytes (${result.unmeasuredTransferCount} unmeasured).`
      );
    }
  }

  const measuredInp = [];
  for (const profile of profiles) {
    for (const path of ['/', '/learn', '/practice']) {
      const result = await captureInteractionInp(browser, path, profile);
      measuredInp.push(result);
      console.log(`${profile.name} ${path}: ${result.interactionCount} interactions; INP lab candidate ${result.inpMs ?? 'n/a'} ms (${result.captureStatus}).`);
    }
  }

  const report = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    commitSha:
      process.env.GUITARLAB_COMMIT_SHA ||
      process.env.GITHUB_SHA ||
      null,
    environment: 'CI local Wrangler Worker preview',
    browser: 'Chromium',
    browserVersion: browser.version(),
    cachePolicy: 'fresh context per route; HTTP cache disabled; service workers blocked',
    routes: measuredRoutes,
    inp: {
      methodology: 'synthetic Playwright interactions observed through Chromium Event Timing; maximum observed interaction latency is a lab diagnostic, not field INP',
      routes: measuredInp
    }
  };

  await mkdir(dirname(reportPath), { recursive: true });
  await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');

  const markdown = formatRouteTransferReport(report);
  console.log(`\n${markdown}`);

  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, `${markdown}\n`, 'utf8');
  }

  console.log(
    `\nJSON browser route-transfer and INP report: ${relative(process.cwd(), reportPath)}`
  );
  const failedCaptures = measuredInp.filter((result) => result.captureStatus === 'failed');
  assert.equal(
    failedCaptures.length,
    0,
    `Synthetic interaction scenarios failed: ${failedCaptures.map((result) => `${result.profile} ${result.path}`).join(', ')}. See the route-transfer report for diagnostics.`
  );

} finally {
  await browser?.close();
  await stopPreviewServer();
}
