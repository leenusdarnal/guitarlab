function finiteBytes(value) {
  return Number.isFinite(value) && value >= 0 ? Math.round(value) : 0;
}

function roundMilliseconds(value) {
  return Number.isFinite(value) && value >= 0
    ? Math.round(value * 10) / 10
    : 0;
}

export function normalizeResourceTiming(entry, origin, statuses = new Map()) {
  let baseUrl;
  let resourceUrl;

  try {
    baseUrl = new URL(origin);
    resourceUrl = new URL(entry.name, baseUrl);
  } catch {
    return null;
  }

  if (
    resourceUrl.origin !== baseUrl.origin ||
    !['http:', 'https:'].includes(resourceUrl.protocol)
  ) {
    return null;
  }

  const transferSize = finiteBytes(entry.transferSize);

  return {
    path: resourceUrl.pathname,
    kind: entry.initiatorType || 'other',
    status: statuses.get(entry.name) ?? null,
    encodedBodyBytes: finiteBytes(entry.encodedBodySize),
    decodedBodyBytes: finiteBytes(entry.decodedBodySize),
    transferBytes: transferSize > 0 ? transferSize : null,
    durationMs: roundMilliseconds(entry.duration)
  };
}

export function summarizeRequests(requests) {
  const measured = requests.filter(
    (request) => request.transferBytes !== null
  );

  return {
    requestCount: requests.length,
    encodedBodyBytes: requests.reduce(
      (total, request) => total + request.encodedBodyBytes,
      0
    ),
    decodedBodyBytes: requests.reduce(
      (total, request) => total + request.decodedBodyBytes,
      0
    ),
    transferBytes: measured.reduce(
      (total, request) => total + request.transferBytes,
      0
    ),
    unmeasuredTransferCount: requests.length - measured.length,
    requests
  };
}

export function formatRouteTransferReport(report) {
  const rows = report.routes.map((route) => {
    const profile = route.profile;
    return [
      route.path,
      profile,
      route.status,
      route.requestCount,
      route.encodedBodyBytes,
      route.transferBytes,
      route.unmeasuredTransferCount,
      route.webVitals?.lcpMs ?? 'n/a',
      route.webVitals?.cls ?? 'n/a',
      route.webVitals?.layoutShifts === null || route.webVitals?.layoutShifts === undefined
        ? 'n/a'
        : [...new Set(route.webVitals.layoutShifts.flatMap((shift) =>
            shift.sources.map((source) => source.selector)
          ))].slice(0, 3).join(', ') || 'none'
    ];
  });

  const lines = [
    '# Browser route-transfer baseline',
    '',
    `- Source commit: ${report.commitSha ?? 'not supplied'}`,
    `- Captured: ${report.generatedAt}`,
    `- Browser: Chromium ${report.browserVersion}`,
    '- Environment: local Wrangler Worker preview in CI',
    '- Cache policy: fresh browser context and disabled HTTP cache for each route',
    '',
    '| Route | Profile | HTTP | Requests | Encoded body (B) | Transfer (B) | Unmeasured | LCP (ms) | CLS | CLS contributors |',
    '|---|---|---:|---:|---:|---:|---:|---:|---:|---|',
    ...rows.map((row) => `|${row.join('|')}|`),
    '',
    'Transfer bytes use the same-origin Resource Timing transferSize value, which includes response headers. Encoded body bytes use encodedBodySize; decoded bytes are retained in the JSON report. LCP and CLS are captured with buffered PerformanceObservers during this initial-load lab run; unavailable browser metrics are reported as n/a. CLS contributors are browser-attributed DOM selectors with previous/current rectangles; text content is never captured.',
    '',
    'This is a repeatable CI lab measurement against the local Wrangler Worker preview. LCP/CLS are lab diagnostics, not field Core Web Vitals. Synthetic INP lab candidates are captured separately by exercising labelled theme and primary-navigation controls with Playwright and observing Chromium Event Timing entries grouped by interactionId. The maximum observed interaction latency is a lab diagnostic, not field INP. Unsupported observers and scenarios with no observable entries remain explicitly marked. This is not a production-edge transfer measurement, a physical-device result or a bundle budget. Browser cache and service-worker reuse are disabled for initial-load route measurements.'
  ];


  if (report.inp?.routes?.length) {
    lines.push('', '## Synthetic interaction latency (INP lab candidates)', '');
    lines.push('| Route | Profile | Event Timing | Capture | Interactions | Max observed latency (ms) | Passed / skipped / failed |');
    lines.push('|---|---|---:|---|---:|---:|---:|');
    for (const route of report.inp.routes) {
      const passed = route.interactionScenarios.filter((scenario) => scenario.status === 'passed').length;
      const skipped = route.interactionScenarios.filter((scenario) => scenario.status === 'skipped').length;
      const failed = route.interactionScenarios.filter((scenario) => scenario.status === 'failed').length;
      lines.push(`|${route.path}|${route.profile}|${route.eventTimingSupported ? 'yes' : 'no'}|${route.captureStatus}|${route.interactionCount}|${route.inpMs ?? 'n/a'}|${passed}/${skipped}/${failed}|`);
    }
  }

  return lines.join('\n');
}


export function normalizeWebVitals(metrics = {}) {
  const lcpMs = Number.isFinite(metrics.lcpMs) && metrics.lcpMs >= 0
    ? roundMilliseconds(metrics.lcpMs)
    : null;
  const cls = Number.isFinite(metrics.cls) && metrics.cls >= 0
    ? Math.round(metrics.cls * 1000) / 1000
    : null;

  const layoutShifts = Array.isArray(metrics.layoutShifts)
    ? metrics.layoutShifts.slice(0, 20).map((shift) => ({
        value: Number.isFinite(shift.value) && shift.value >= 0 ? Math.round(shift.value * 1000) / 1000 : 0,
        startTimeMs: roundMilliseconds(shift.startTimeMs),
        sources: Array.isArray(shift.sources) ? shift.sources.slice(0, 4).map((source) => ({
          selector: typeof source.selector === 'string' ? source.selector : 'unknown',
          connected: source.connected === true,
          display: typeof source.display === 'string' ? source.display : null,
          visibility: typeof source.visibility === 'string' ? source.visibility : null,
          previousRect: source.previousRect ?? null,
          currentRect: source.currentRect ?? null
        })) : []
      }))
    : null;
  const rawPrinciple = metrics.practicePrinciple;
  const practicePrinciple = rawPrinciple && typeof rawPrinciple === 'object'
    ? {
        exists: rawPrinciple.exists === true,
        connected: rawPrinciple.connected === true,
        display: typeof rawPrinciple.display === 'string' ? rawPrinciple.display : null,
        visibility: typeof rawPrinciple.visibility === 'string' ? rawPrinciple.visibility : null,
        opacity: Number.isFinite(rawPrinciple.opacity) ? rawPrinciple.opacity : null,
        rect: rawPrinciple.rect ?? null
      }
    : null;
  return { lcpMs, cls: layoutShifts === null ? null : cls, layoutShifts, practicePrinciple };
}
