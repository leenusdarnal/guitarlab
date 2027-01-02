import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const port = Number(process.env.GUITARLAB_CONTROL_PANEL_PREVIEW_PORT ?? 8791);
const inspectorPort = Number(process.env.GUITARLAB_CONTROL_PANEL_INSPECTOR_PORT ?? port + 1000);
const origin = `http://127.0.0.1:${port}`;
let output = '';
let server;
let browser;

async function source(path) {
  return readFile(new URL(`../${path}`, import.meta.url), 'utf8');
}

async function verifySecurityContracts() {
  const [
    roles,
    permissions,
    authorization,
    roleRepository,
    roleManagement,
    routeContext,
    workspaceLayout,
    workspaceLayoutServer,
    curriculumList,
    curriculumDetail,
    curriculumListPage,
    curriculumDetailPage,
    releasesPage,
    usersServer,
    usersPage,
    reviewerAssignments,
    roleMigration,
    productionConfig,
    instructorLessonReview
  ] = await Promise.all([
    source('src/lib/server/control-panel/roles.ts'),
    source('src/lib/server/control-panel/permissions.ts'),
    source('src/lib/server/control-panel/authorization.ts'),
    source('src/lib/server/control-panel/role-repository.ts'),
    source('src/lib/server/control-panel/role-management.ts'),
    source('src/lib/server/control-panel/route-context.ts'),
    source('src/routes/control/+layout.svelte'),
    source('src/routes/control/+layout.server.ts'),
    source('src/routes/control/curriculum/+page.server.ts'),
    source('src/routes/control/curriculum/[draftId]/+page.server.ts'),
    source('src/routes/control/curriculum/+page.svelte'),
    source('src/routes/control/curriculum/[draftId]/+page.svelte'),
    source('src/routes/control/releases/+page.svelte'),
    source('src/routes/control/users/+page.server.ts'),
    source('src/routes/control/users/+page.svelte'),
    source('src/lib/server/curriculum-cms/reviewer-assignment.ts'),
    source('drizzle/curriculum-cms-migrations/0002_curriculum_cms_role_request_ids.sql'),
    source('wrangler.production.jsonc'),
    source('src/routes/instructor/review/[lessonId]/+page.svelte')
  ]);

  for (const role of [
    'super_admin',
    'curriculum_admin',
    'editor',
    'instructor_reviewer',
    'release_manager',
    'read_only_auditor'
  ]) {
    assert.ok(roles.includes(`'${role}'`), `Missing Control Panel role ${role}`);
  }

  assert.match(roles, /event\.role === 'super_admin'\) continue/);
  assert.match(roles, /resolveBootstrapSuperAdmin/);
  assert.match(permissions, /super_admin:\s*\[\]/);
  assert.match(permissions, /canManageControlPanelRole/);
  assert.match(permissions, /'editor', 'instructor_reviewer', 'read_only_auditor'/);
  assert.match(authorization, /findVerifiedAuthUser/);
  assert.match(authorization, /resolveEffectiveRoles/);
  assert.match(authorization, /isAuthorizedInstructor/);
  assert.match(authorization, /requireAssignedReviewer/);
  assert.match(authorization, /ROLE_HISTORY_UNAVAILABLE/);
  assert.match(roleRepository, /rowid AS sequence/);
  assert.match(roleRepository, /ORDER BY created_at ASC, rowid ASC/);
  assert.match(roleManagement, /input\.cmsDatabase\.batch\(statements\)/);
  assert.match(roleManagement, /INSERT OR IGNORE INTO curriculum_cms_role_events/);
  assert.match(roleManagement, /INSERT INTO curriculum_cms_audit_events/);
  assert.match(roleManagement, /json_extract\(metadata_json, '\$\.requestId'\)/);
  assert.match(roleManagement, /SUPER_ADMIN_CONFIG_ONLY/);
  assert.match(roleMigration, /CREATE UNIQUE INDEX IF NOT EXISTS curriculum_cms_role_events_request_id_unique_idx/);
  assert.match(roleMigration, /WHERE request_id IS NOT NULL/);

  assert.match(workspaceLayoutServer, /private, no-store/);
  assert.match(workspaceLayoutServer, /resolveControlPanelAccess/);
  assert.match(workspaceLayout, /data\.capabilities\.includes\('roles\.manage'\)/);
  assert.match(workspaceLayout, /const currentPath = \$derived\(page\.url\.pathname\)/);
  assert.match(workspaceLayout, /class:active=\{isOverview\}/);
  assert.match(workspaceLayout, /class:active=\{isCurriculumWorkspace\}/);
  assert.match(workspaceLayout, /aria-current=\{isCurriculumWorkspace \? 'page' : undefined\}/);
  assert.match(workspaceLayout, /Drafts &amp; reviews/);
  assert.equal(
    workspaceLayout.split("href={resolve('/control/curriculum')}").length - 1,
    1,
    'Control Panel curriculum navigation must not duplicate the same destination.'
  );
  assert.match(workspaceLayout, /class:active=\{isPublishing\}/);
  assert.match(workspaceLayout, /class:active=\{isUserManagement\}/);
  assert.match(workspaceLayout, /nav a,\.nav-disabled\{[^}]*min-height:44px/);
  assert.match(workspaceLayout, /nav a,\.nav-disabled\{flex:none;min-height:44px/);
  assert.match(curriculumListPage, /\.back\{display:inline-flex;min-height:44px/);
  assert.match(curriculumDetailPage, /\.back\{display:inline-flex;min-height:44px/);
  assert.match(releasesPage, /\.back\{display:inline-flex;min-height:44px/);
  assert.match(releasesPage, /\.candidate a\{display:inline-flex;min-height:44px/);
  assert.match(usersPage, /summary\{display:flex;min-height:44px/);
  assert.match(usersPage, /\.role-change \.confirm\{display:flex;min-height:44px/);

  assert.match(routeContext, /!runtime\.AUTH_DB \|\| !runtime\.CURRICULUM_CMS_DB/);
  assert.match(curriculumList, /requireCurriculumEdit\(access\)/);
  assert.match(curriculumList, /listAssignedReviewerRevisions/);
  assert.match(curriculumList, /event\.setHeaders\(\{ 'Cache-Control': 'private, no-store' \}\)/);
  assert.match(curriculumDetail, /requireCurriculumEdit\(access\)/);
  assert.ok((curriculumDetail.match(/event\.setHeaders\(\{ 'Cache-Control': 'private, no-store' \}\)/g) ?? []).length >= 2);
  assert.match(curriculumDetail, /requireAssignedReviewer/);
  assert.match(curriculumDetail, /isReviewerAssignedToRevision/);
  assert.match(reviewerAssignments, /ORDER BY created_at DESC, rowid DESC LIMIT 1/);
  assert.match(reviewerAssignments, /NOT EXISTS/);

  assert.ok(
    (usersServer.match(/requireCapability\(access, CONTROL_PANEL_CAPABILITIES\.rolesManage\)/g) ?? []).length >= 2,
    'Both Users & Roles load and action must enforce role-management capability.'
  );
  assert.match(usersServer, /changeUserRole\(/);
  assert.ok((usersServer.match(/event\.setHeaders\(\{ 'Cache-Control': 'private, no-store' \}\)/g) ?? []).length >= 2);
  assert.match(usersServer, /form\.get\('confirm'\)/);
  assert.doesNotMatch(usersServer, /form\.get\('actor(UserId|Email)'\)/);
  assert.match(usersPage, /I confirm this role change/);
  assert.match(usersPage, /data\.grantableRoles/);
  assert.doesNotMatch(usersPage, /<option[^>]+value="super_admin"/i);
  assert.doesNotMatch(productionConfig, /CURRICULUM_CMS_DB/);

  assert.doesNotMatch(
    instructorLessonReview,
    /text-sm leading-6/,
    'Instructor lesson objectives, explanations, exercises and guidance must use readable 16px body copy.'
  );
  assert.match(
    instructorLessonReview,
    /text-base leading-7/,
    'Instructor lesson review must preserve readable instructional line height.'
  );

  console.log('Control Panel authorization contract passed: six roles, bootstrap-only Super Admin, verified identity, immutable/idempotent audit, scoped reviewers, role-guarded actions and production infrastructure boundary.');
}

function startPreviewServer() {
  server = spawn(
    'npm',
    ['run', 'preview', '--', '--ip', '127.0.0.1', '--port', String(port), '--inspector-port', String(inspectorPort)],
    {
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: process.platform !== 'win32'
    }
  );
  server.stdout.on('data', (chunk) => { output += chunk.toString(); });
  server.stderr.on('data', (chunk) => { output += chunk.toString(); });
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
  assert.equal(ready, true, `Wrangler preview did not become ready.\n${output}`);
}

async function stopPreviewServer() {
  const current = server;
  if (!current) return;
  const exited = new Promise((resolve) => {
    if (current.exitCode !== null) resolve();
    else current.once('exit', resolve);
  });
  if (current.pid && process.platform !== 'win32') {
    try { process.kill(-current.pid, 'SIGTERM'); } catch { /* already exited */ }
  } else {
    current.kill('SIGTERM');
  }
  await Promise.race([exited, delay(5000)]);
  server = null;
}

try {
  await verifySecurityContracts();
  startPreviewServer();
  await waitForPreviewServer();

  const usersResponse = await fetch(`${origin}/control/users`, { redirect: 'manual' });
  assert.equal(usersResponse.status, 303, 'Guest access to Users & Roles must redirect to login.');
  assert.equal(new URL(usersResponse.headers.get('location'), origin).pathname, '/login');
  const cacheControl = usersResponse.headers.get('cache-control') ?? '';
  assert.match(cacheControl, /private/i);
  assert.match(cacheControl, /no-store/i);

  for (const path of [
    '/control',
    '/control/curriculum',
    '/control/curriculum/untrusted-draft?revisionId=untrusted-revision',
    '/control/users'
  ]) {
    const response = await fetch(`${origin}${path}`, { redirect: 'manual' });
    assert.equal(response.status, 303, `Guest GET must be denied for ${path}`);
    assert.equal(new URL(response.headers.get('location'), origin).pathname, '/login');
  }

  for (const path of [
    '/control/users?/change',
    '/control/curriculum/untrusted-draft?/save',
    '/control/curriculum/untrusted-draft?/restore'
  ]) {
    const response = await fetch(`${origin}${path}`, {
      method: 'POST',
      redirect: 'manual',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: 'targetUserId=attacker&role=curriculum_admin&action=grant&actorUserId=attacker&confirm=yes'
    });
    assert.ok(
      response.status === 401 || response.status === 303 || response.status === 403,
      `Unauthenticated direct POST must be denied for ${path}; received ${response.status}`
    );
    if (response.status === 303) {
      assert.equal(new URL(response.headers.get('location'), origin).pathname, '/login');
    }
  }

  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${origin}/control/users`, { waitUntil: 'domcontentloaded' });
  assert.equal(new URL(page.url()).pathname, '/login');
  assert.ok((await page.locator('body').innerText()).includes('Welcome to GuitarLab'));
  assert.ok(!(await page.locator('body').innerText()).includes('Users & Roles'));
  await context.close();

  console.log('Control Panel browser acceptance passed: guest workspace and direct-action requests are denied, and protected responses are private/no-store.');
} finally {
  if (browser) await browser.close();
  await stopPreviewServer();
}
