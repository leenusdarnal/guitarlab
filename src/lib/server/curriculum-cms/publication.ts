import { createCanonicalSnapshot } from './domain';
import {
  buildCurriculumCmsReleaseCandidate,
  getCurriculumCmsReleaseCandidate,
  type ApprovedCurriculumRevision
} from './release';

const REPOSITORY = 'leenusdarnal/guitarlab';
const BASE_BRANCH = 'main';
const API_ROOT = 'https://api.github.com';
const CANDIDATE_FILES = [
  'content/curriculum/year-1-lessons.json',
  'content/curriculum/year-1-dashboard-index.json',
  'content/curriculum/year-2-lessons.json',
  'content/curriculum/year-3-specialisation-lessons.json',
  'content/curriculum/release.json',
  'content/curriculum/skill-catalog.json',
  'content/curriculum/skill-assessment-profiles.json',
  'content/curriculum/practice-taxonomy.json'
] as const;

export interface GitHubAppPublicationConfig {
  appId?: string;
  privateKey?: string;
  installationId?: string;
}

export interface CurriculumCmsPublicationSummary {
  candidateId: string;
  status: 'preparing' | 'pr_open' | 'pr_closed' | 'failed';
  branchName: string;
  baseCommitSha: string | null;
  commitSha: string | null;
  pullRequestNumber: number | null;
  pullRequestUrl: string | null;
  error: string | null;
  updatedAt: number;
  verification: { mergeCommitSha: string; mergedAt: string; verifiedAt: number; contentSha256: string } | null;
}

interface GitHubError extends Error { status: number; }
type Fetcher = typeof fetch;
type JsonObject = Record<string, unknown>;
type GitHubRef = { object: { sha: string } };
type GitHubCommit = { message: string; tree: { sha: string }; parents?: Array<{ sha: string }> };
type GitHubPullRequest = { number: number; html_url: string; state: 'open' | 'closed'; merged_at: string | null; merged?: boolean; merge_commit_sha?: string | null; draft: boolean; body?: string | null; head?: { ref: string; sha: string }; base?: { ref: string } };

export function validateGitHubAppPublicationConfig(config: GitHubAppPublicationConfig): { appId: string; privateKey: string; installationId: string } {
  const appId = config.appId?.trim() ?? '';
  const installationId = config.installationId?.trim() ?? '';
  const privateKey = config.privateKey?.replace(/\\n/g, '\n').trim() ?? '';
  if (!/^\d{1,20}$/.test(appId) || !/^\d{1,20}$/.test(installationId) ||
    !privateKey.startsWith('-----BEGIN PRIVATE KEY-----') ||
    !privateKey.includes('-----END PRIVATE KEY-----')) {
    throw new Error('GitHub release publishing is not configured. Set the GitHub App ID, installation ID and PKCS#8 private-key secret before enabling this action.');
  }
  return { appId, installationId, privateKey };
}

function base64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, Math.min(offset + 0x8000, bytes.length)));
  }
  return btoa(binary).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function pemBytes(pem: string): Uint8Array {
  const encoded = pem.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g, '');
  const binary = atob(encoded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

export async function createGitHubAppJwt(config: { appId: string; privateKey: string }): Promise<string> {
  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemBytes(config.privateKey).buffer as ArrayBuffer,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(new TextEncoder().encode(JSON.stringify({ alg: 'RS256', typ: 'JWT' })));
  const payload = base64Url(new TextEncoder().encode(JSON.stringify({ iat: now - 60, exp: now + 540, iss: config.appId })));
  const unsigned = header + '.' + payload;
  const signature = new Uint8Array(await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    key,
    new TextEncoder().encode(unsigned)
  ));
  return unsigned + '.' + base64Url(signature);
}

async function requestJson<T>(
  fetcher: Fetcher,
  token: string,
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/vnd.github+json');
  headers.set('Authorization', 'Bearer ' + token);
  headers.set('X-GitHub-Api-Version', '2022-11-28');
  if (init.body) headers.set('Content-Type', 'application/json');
  const response = await fetcher(API_ROOT + path, { ...init, headers });
  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try { payload = JSON.parse(text) as unknown; } catch { payload = null; }
  }
  if (!response.ok) {
    const message = payload && typeof payload === 'object' && 'message' in payload
      ? String((payload as { message: unknown }).message)
      : response.statusText;
    throw Object.assign(new Error(`GitHub API request failed (${response.status}): ${message}`), { status: response.status });
  }
  return payload as T;
}

async function createInstallationToken(
  config: { appId: string; privateKey: string; installationId: string },
  fetcher: Fetcher
): Promise<string> {
  const jwt = await createGitHubAppJwt(config);
  const result = await requestJson<{ token: string }>(
    fetcher,
    jwt,
    `/app/installations/${config.installationId}/access_tokens`,
    { method: 'POST', body: '{}' }
  );
  if (!result.token || typeof result.token !== 'string') throw new Error('GitHub App did not return an installation token.');
  return result.token;
}

function encodeBase64(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, Math.min(offset + 0x8000, bytes.length)));
  }
  return btoa(binary);
}

function decodeBase64(value: string): string {
  const normalized = value.replace(/\s/g, '');
  const binary = atob(normalized);
  return new TextDecoder().decode(Uint8Array.from(binary, (character) => character.charCodeAt(0)));
}

async function readRepositoryJson(
  fetcher: Fetcher,
  token: string,
  path: string,
  ref: string
): Promise<unknown> {
  const result = await requestJson<{ content?: string; encoding?: string }>(
    fetcher,
    token,
    `/repos/${REPOSITORY}/contents/${path}?ref=${encodeURIComponent(ref)}`
  );
  if (result.encoding !== 'base64' || typeof result.content !== 'string') {
    throw new Error(`GitHub did not return a base64 JSON file for ${path}.`);
  }
  try { return JSON.parse(decodeBase64(result.content)) as unknown; }
  catch { throw new Error(`The canonical Git file ${path} is not valid JSON.`); }
}

async function readCurrentBase(
  fetcher: Fetcher,
  token: string
): Promise<{ commitSha: string; treeSha: string; releaseId: string; contentSha256: string }> {
  const ref = await requestJson<GitHubRef>(fetcher, token, `/repos/${REPOSITORY}/git/ref/heads/${BASE_BRANCH}`);
  const commit = await requestJson<GitHubCommit>(fetcher, token, `/repos/${REPOSITORY}/git/commits/${ref.object.sha}`);
  const entries = await Promise.all(CANDIDATE_FILES.map(async (path) => [
    path,
    await readRepositoryJson(fetcher, token, path, BASE_BRANCH)
  ] as const));
  const files = Object.fromEntries(entries) as Record<string, unknown>;
  const manifest = files['content/curriculum/release.json'] as JsonObject | undefined;
  if (!manifest || typeof manifest.id !== 'string') throw new Error('The canonical curriculum release manifest is missing its release ID.');
  const snapshot = await createCanonicalSnapshot(files);
  return { commitSha: ref.object.sha, treeSha: commit.tree.sha, releaseId: manifest.id, contentSha256: snapshot.sha256 };
}

function isRecord(value: unknown): value is JsonObject {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

async function validateCandidateAndApproval(
  database: D1Database,
  actor: { userId: string; email: string },
  candidateId: string
): Promise<{ bundle: JsonObject; contentSha256: string }> {
  const candidate = await getCurriculumCmsReleaseCandidate(database, candidateId);
  if (!candidate) throw new Error('The requested curriculum release candidate does not exist.');
  let bundleValue: unknown;
  try { bundleValue = JSON.parse(candidate.bundleJson) as unknown; }
  catch { throw new Error('The stored curriculum release candidate is not valid JSON.'); }
  if (!isRecord(bundleValue) || bundleValue.schemaVersion !== 2 ||
    bundleValue.kind !== 'guitarlab-curriculum-release-candidate' ||
    typeof bundleValue.baseReleaseId !== 'string' || bundleValue.baseReleaseId !== candidate.summary.baseReleaseId ||
    typeof bundleValue.candidateReleaseId !== 'string' || bundleValue.candidateReleaseId !== candidate.summary.candidateReleaseId ||
    typeof bundleValue.candidateVersion !== 'string' || bundleValue.candidateVersion !== candidate.summary.candidateVersion ||
    typeof bundleValue.summary !== 'string' || typeof bundleValue.baseContentSha256 !== 'string' ||
    !/^[a-f0-9]{64}$/.test(bundleValue.baseContentSha256) ||
    !Array.isArray(bundleValue.sourceRevisionIds) ||
    !bundleValue.sourceRevisionIds.every((id) => typeof id === 'string') ||
    !isRecord(bundleValue.files)) {
    throw new Error('This candidate uses an older or unsupported bundle format. Prepare a fresh candidate before creating a GitHub proposal.');
  }
  const bundle = bundleValue as JsonObject & {
    baseReleaseId: string;
    candidateReleaseId: string;
    candidateVersion: string;
    summary: string;
    baseContentSha256: string;
    sourceRevisionIds: string[];
    files: Record<string, unknown>;
  };
  const fileNames = Object.keys(bundle.files).sort();
  if (fileNames.length !== CANDIDATE_FILES.length ||
    CANDIDATE_FILES.some((path) => !Object.prototype.hasOwnProperty.call(bundle.files, path))) {
    throw new Error('The release candidate does not contain the exact approved canonical curriculum file set.');
  }
  for (const path of CANDIDATE_FILES) {
    const file = bundle.files[path];
    if (typeof file !== 'string') throw new Error(`The release candidate file ${path} is malformed.`);
    try { JSON.parse(file); } catch { throw new Error(`The release candidate file ${path} is not valid JSON.`); }
  }
  const bundleSnapshot = await createCanonicalSnapshot(bundle);
  if (bundleSnapshot.sha256 !== candidate.summary.contentSha256) {
    throw new Error('The stored release candidate fingerprint does not match its bundle.');
  }

  const revisionIds = bundle.sourceRevisionIds as string[];
  if (revisionIds.length !== candidate.summary.sourceRevisionIds.length ||
    revisionIds.some((id, index) => id !== candidate.summary.sourceRevisionIds[index])) {
    throw new Error('The candidate bundle and stored source-revision index do not match.');
  }
  if (revisionIds.length === 0 || revisionIds.length > 300 || new Set(revisionIds).size !== revisionIds.length) {
    throw new Error('The release candidate revision set is empty, too large or contains duplicates.');
  }
  const placeholders = revisionIds.map(() => '?').join(',');
  const revisionRows = await database.prepare(
    `SELECT r.id AS revisionId,r.revision_number AS revisionNumber,r.content_json AS contentJson,
       r.content_sha256 AS contentSha256,r.schema_version AS schemaVersion,r.author_user_id AS authorUserId,
       d.id AS draftId,d.title AS draftTitle,d.status AS draftStatus,d.current_revision_id AS currentRevisionId
     FROM curriculum_cms_revisions r INNER JOIN curriculum_cms_drafts d ON d.id=r.draft_id
     WHERE r.id IN (${placeholders})`
  ).bind(...revisionIds).all<Record<string, unknown>>();
  const rows = revisionRows.results ?? [];
  if (rows.length !== revisionIds.length) throw new Error('One or more candidate source revisions are no longer available.');
  const byId = new Map(rows.map((row) => [String(row.revisionId), row]));
  const revisions: ApprovedCurriculumRevision[] = [];
  for (const revisionId of revisionIds) {
    const row = byId.get(revisionId);
    if (!row || row.draftStatus !== 'approved' || row.currentRevisionId !== revisionId) {
      throw new Error(`Source revision ${revisionId} is no longer the current approved revision. Prepare a new candidate.`);
    }
    let content: unknown;
    try { content = JSON.parse(String(row.contentJson)) as unknown; }
    catch { throw new Error(`Source revision ${revisionId} contains malformed JSON.`); }
    const fingerprint = await createCanonicalSnapshot(content);
    if (fingerprint.sha256 !== String(row.contentSha256)) throw new Error(`Source revision ${revisionId} failed its fingerprint check.`);
    revisions.push({
      draftId: String(row.draftId), draftTitle: String(row.draftTitle), revisionId,
      revisionNumber: Number(row.revisionNumber), contentJson: String(row.contentJson),
      contentSha256: String(row.contentSha256), schemaVersion: Number(row.schemaVersion)
    });
    if (String(row.authorUserId) === actor.userId) {
      throw new Error('A release manager cannot publish a candidate containing their own authored revision.');
    }
  }

  const eventsResult = await database.prepare(
    `SELECT revision_id AS revisionId,event_type AS eventType,
       assigned_reviewer_user_id AS assignedReviewerUserId,actor_user_id AS actorUserId,rowid AS sequence
     FROM curriculum_cms_workflow_events WHERE revision_id IN (${placeholders}) ORDER BY rowid ASC`
  ).bind(...revisionIds).all<Record<string, unknown>>();
  const state = new Map<string, { latestEvent: string; assignedReviewer: string | null; approver: string | null }>();
  for (const event of eventsResult.results ?? []) {
    const revisionId = String(event.revisionId);
    const current = state.get(revisionId) ?? { latestEvent: '', assignedReviewer: null, approver: null };
    const type = String(event.eventType);
    current.latestEvent = type;
    if (type === 'review_assigned') current.assignedReviewer = event.assignedReviewerUserId === null
      ? null : String(event.assignedReviewerUserId);
    if (type === 'approved') current.approver = String(event.actorUserId);
    else current.approver = null;
    state.set(revisionId, current);
  }
  for (const revisionId of revisionIds) {
    const review = state.get(revisionId);
    if (!review || review.latestEvent !== 'approved' || !review.approver ||
      !review.assignedReviewer || review.approver !== review.assignedReviewer) {
      throw new Error(`Source revision ${revisionId} no longer has a current approval from its assigned reviewer.`);
    }
    if (review.approver === actor.userId) {
      throw new Error('A release manager cannot publish a candidate they approved.');
    }
  }

  const rebuilt = await buildCurriculumCmsReleaseCandidate(revisions, String(bundle.summary));
  if (rebuilt.contentSha256 !== candidate.summary.contentSha256 ||
    rebuilt.baseContentSha256 !== bundle.baseContentSha256) {
    throw new Error('The candidate no longer matches the current canonical builder output. Prepare a fresh candidate.');
  }
  return { bundle, contentSha256: candidate.summary.contentSha256 };
}

async function getBranch(
  fetcher: Fetcher,
  token: string,
  branchName: string
): Promise<{ sha: string; message: string; parentSha: string | null } | null> {
  try {
    const ref = await requestJson<GitHubRef>(fetcher, token,
      `/repos/${REPOSITORY}/git/ref/heads/${encodeURIComponent(branchName)}`);
    const commit = await requestJson<GitHubCommit>(fetcher, token,
      `/repos/${REPOSITORY}/git/commits/${ref.object.sha}`);
    return { sha: ref.object.sha, message: commit.message, parentSha: commit.parents?.[0]?.sha ?? null };
  } catch (cause) {
    if ((cause as Partial<GitHubError>).status === 404) return null;
    throw cause;
  }
}

async function verifyRefFiles(
  fetcher: Fetcher,
  token: string,
  ref: string,
  bundle: JsonObject
): Promise<void> {
  const files = bundle.files as Record<string, string>;
  const entries = await Promise.all(CANDIDATE_FILES.map(async (path) => [
    path,
    await readRepositoryJson(fetcher, token, path, ref)
  ] as const));
  const actual = await createCanonicalSnapshot(Object.fromEntries(entries));
  const expected = await createCanonicalSnapshot(Object.fromEntries(
    CANDIDATE_FILES.map((path) => [path, JSON.parse(files[path]) as unknown])
  ));
  if (actual.sha256 !== expected.sha256) {
    throw new Error('The Git ref does not contain the exact immutable candidate files; refusing to verify publication.');
  }
}

async function createOrVerifyBranch(
  fetcher: Fetcher,
  token: string,
  branchName: string,
  base: { commitSha: string; treeSha: string },
  bundle: JsonObject,
  candidateId: string,
  contentSha256: string
): Promise<{ commitSha: string; baseCommitSha: string }> {
  const marker = `CMS candidate: ${candidateId}`;
  const fingerprintMarker = `Candidate SHA-256: ${contentSha256}`;
  const existing = await getBranch(fetcher, token, branchName);
  if (existing) {
    if (!existing.message.includes(marker) || !existing.message.includes(fingerprintMarker)) {
      throw new Error('A GitHub branch with the candidate branch name already exists but has a different commit identity.');
    }
    if (!existing.parentSha) throw new Error('The existing candidate branch has no verifiable base commit.');
    await verifyRefFiles(fetcher, token, branchName, bundle);
    return { commitSha: existing.sha, baseCommitSha: existing.parentSha };
  }

  const files = bundle.files as Record<string, string>;
  const blobs = await Promise.all(CANDIDATE_FILES.map(async (path) => {
    const blob = await requestJson<{ sha: string }>(fetcher, token, `/repos/${REPOSITORY}/git/blobs`, {
      method: 'POST',
      body: JSON.stringify({ content: encodeBase64(files[path]), encoding: 'base64' })
    });
    return { path, mode: '100644', type: 'blob', sha: blob.sha };
  }));
  const tree = await requestJson<{ sha: string }>(fetcher, token, `/repos/${REPOSITORY}/git/trees`, {
    method: 'POST',
    body: JSON.stringify({ base_tree: base.treeSha, tree: blobs })
  });
  const message = [
    `feat(curriculum): prepare ${String(bundle.candidateReleaseId)} release proposal`,
    '',
    marker,
    fingerprintMarker,
    `Base commit: ${base.commitSha}`
  ].join('\n');
  const commit = await requestJson<{ sha: string }>(fetcher, token, `/repos/${REPOSITORY}/git/commits`, {
    method: 'POST',
    body: JSON.stringify({ message, tree: tree.sha, parents: [base.commitSha] })
  });
  try {
    await requestJson(fetcher, token, `/repos/${REPOSITORY}/git/refs`, {
      method: 'POST',
      body: JSON.stringify({ ref: `refs/heads/${branchName}`, sha: commit.sha })
    });
    return { commitSha: commit.sha, baseCommitSha: base.commitSha };
  } catch (cause) {
    if ((cause as Partial<GitHubError>).status !== 422) throw cause;
    const raced = await getBranch(fetcher, token, branchName);
    if (!raced || !raced.parentSha || !raced.message.includes(marker) || !raced.message.includes(fingerprintMarker)) throw cause;
    await verifyRefFiles(fetcher, token, branchName, bundle);
    return { commitSha: raced.sha, baseCommitSha: raced.parentSha };
  }
}

async function findExistingPullRequest(
  fetcher: Fetcher,
  token: string,
  branchName: string
): Promise<GitHubPullRequest | null> {
  const query = new URLSearchParams({
    state: 'all',
    base: BASE_BRANCH,
    head: 'leenusdarnal:' + branchName,
    per_page: '100'
  });
  const pulls = await requestJson<GitHubPullRequest[]>(fetcher, token,
    `/repos/${REPOSITORY}/pulls?${query.toString()}`);
  return pulls[0] ?? null;
}

async function createPullRequest(
  fetcher: Fetcher,
  token: string,
  branchName: string,
  bundle: JsonObject,
  candidateId: string,
  contentSha256: string,
  baseCommitSha: string
): Promise<GitHubPullRequest> {
  const existing = await findExistingPullRequest(fetcher, token, branchName);
  if (existing) return existing;
  const revisionIds = (bundle.sourceRevisionIds as string[]).map((id) => `- \`${id}\``).join('\n');
  const body = [
    '## Validated curriculum release proposal',
    '',
    'This draft pull request was generated from an immutable, fully validated GuitarLab CMS release candidate.',
    '',
    `- Candidate: \`${candidateId}\``,
    `- Release: \`${String(bundle.candidateReleaseId)}\``,
    `- Base release: \`${String(bundle.baseReleaseId)}\``,
    `- Base commit: \`${baseCommitSha}\``,
    `- Candidate SHA-256: \`${contentSha256}\``,
    '',
    '### Approved source revisions',
    revisionIds,
    '',
    '### Required before merge',
    '- Review the complete curriculum diff and the source revision approvals.',
    '- Require the repository curriculum validation and application CI checks to pass.',
    '- Confirm this release proposal is still the intended current candidate.',
    '- Merge only through the repository review process.',
    '',
    '**Safety:** this workflow creates a draft PR only. It does not merge the PR, change the production Worker, provision a database, or deploy learner-facing content. The release manifest intentionally has no publication timestamp until the repository release process confirms publication.'
  ].join('\n');
  return requestJson<GitHubPullRequest>(fetcher, token, `/repos/${REPOSITORY}/pulls`, {
    method: 'POST',
    body: JSON.stringify({
      title: `feat(curriculum): ${String(bundle.candidateReleaseId)} release proposal`,
      head: branchName,
      base: BASE_BRANCH,
      body,
      draft: true,
      maintainer_can_modify: true
    })
  });
}

function mapPublication(row: Record<string, unknown>): CurriculumCmsPublicationSummary {
  return {
    candidateId: String(row.candidateId),
    status: String(row.status) as CurriculumCmsPublicationSummary['status'],
    branchName: String(row.branchName),
    baseCommitSha: row.baseCommitSha == null ? null : String(row.baseCommitSha),
    commitSha: row.commitSha == null ? null : String(row.commitSha),
    pullRequestNumber: row.pullRequestNumber == null ? null : Number(row.pullRequestNumber),
    pullRequestUrl: row.pullRequestUrl == null ? null : String(row.pullRequestUrl),
    error: row.errorMessage == null ? null : String(row.errorMessage),
    updatedAt: Number(row.updatedAt),
    verification: row.verifiedMergeCommitSha == null ? null : {
      mergeCommitSha: String(row.verifiedMergeCommitSha),
      mergedAt: String(row.verifiedMergedAt),
      verifiedAt: Number(row.verifiedAt),
      contentSha256: String(row.verifiedContentSha256)
    }
  };
}

const publicationSelect = `SELECT p.candidate_id AS candidateId,p.status,p.branch_name AS branchName,
  p.base_commit_sha AS baseCommitSha,p.commit_sha AS commitSha,p.pull_request_number AS pullRequestNumber,
  p.pull_request_url AS pullRequestUrl,p.error_message AS errorMessage,p.updated_at AS updatedAt,
  v.merge_commit_sha AS verifiedMergeCommitSha,v.merged_at AS verifiedMergedAt,
  v.verified_at AS verifiedAt,v.content_sha256 AS verifiedContentSha256
  FROM curriculum_cms_publications p
  LEFT JOIN curriculum_cms_publication_verifications v ON v.candidate_id=p.candidate_id`;

export async function getCurriculumCmsPublication(
  database: D1Database,
  candidateId: string
): Promise<CurriculumCmsPublicationSummary | null> {
  const row = await database.prepare(`${publicationSelect} WHERE p.candidate_id=? LIMIT 1`)
    .bind(candidateId).first<Record<string, unknown>>();
  return row ? mapPublication(row) : null;
}

export async function listCurriculumCmsPublications(
  database: D1Database,
  candidateIds: string[]
): Promise<Map<string, CurriculumCmsPublicationSummary>> {
  if (candidateIds.length === 0) return new Map();
  if (candidateIds.length > 100 || candidateIds.some((id) => !id || id.length > 80)) {
    throw new RangeError('Publication lookup must contain at most 100 valid candidate IDs.');
  }
  const placeholders = candidateIds.map(() => '?').join(',');
  const result = await database.prepare(`${publicationSelect} WHERE p.candidate_id IN (${placeholders})`)
    .bind(...candidateIds).all<Record<string, unknown>>();
  return new Map((result.results ?? []).map((row) => {
    const publication = mapPublication(row);
    return [publication.candidateId, publication] as const;
  }));
}

async function appendPublicationAudit(
  database: D1Database,
  actor: { userId: string; email: string },
  candidateId: string,
  action: string,
  reason: string,
  metadata: JsonObject
): Promise<void> {
  const snapshot = await createCanonicalSnapshot(metadata);
  const result = await database.prepare(`INSERT INTO curriculum_cms_audit_events
    (id,actor_user_id,actor_email_snapshot,action,target_type,target_id,reason,metadata_json,created_at)
    VALUES (?,?,?,?,?,?,?,?,?)`)
    .bind(crypto.randomUUID(), actor.userId, actor.email, action,
      'curriculum_release_candidate', candidateId, reason.slice(0, 2000), snapshot.json, Date.now()).run();
  if (result.meta?.changes !== 1) throw new Error('The GitHub publication audit event could not be recorded.');
}

async function acquirePublicationLease(
  database: D1Database,
  actor: { userId: string; email: string },
  candidateId: string,
  leaseToken: string,
  branchName: string
): Promise<CurriculumCmsPublicationSummary | null> {
  const now = Date.now();
  const leaseUntil = now + 5 * 60 * 1000;
  const inserted = await database.prepare(`INSERT OR IGNORE INTO curriculum_cms_publications
    (candidate_id,status,branch_name,lease_token,lease_expires_at,actor_user_id,actor_email_snapshot,created_at,updated_at)
    VALUES (?,'preparing',?,?,?, ?,?,?,?)`)
    .bind(candidateId, branchName, leaseToken, leaseUntil, actor.userId, actor.email, now, now).run();
  if (inserted.meta?.changes !== 1) {
    await database.prepare(`UPDATE curriculum_cms_publications SET status='preparing',
      lease_token=?,lease_expires_at=?,actor_user_id=?,actor_email_snapshot=?,error_message=NULL,updated_at=?
      WHERE candidate_id=? AND (status='failed' OR (status='preparing' AND lease_expires_at < ?))`)
      .bind(leaseToken, leaseUntil, actor.userId, actor.email, now, candidateId, now).run();
  }
  const row = await database.prepare(`${publicationSelect} WHERE p.candidate_id=? LIMIT 1`)
    .bind(candidateId).first<Record<string, unknown>>();
  if (!row) throw new Error('The publication attempt could not be reserved.');
  const publication = mapPublication(row);
  const lease = await database.prepare('SELECT lease_token AS leaseToken FROM curriculum_cms_publications WHERE candidate_id=?')
    .bind(candidateId).first<{ leaseToken: string | null }>();
  if (publication.status === 'pr_open' || publication.status === 'pr_closed') return publication;
  if (publication.status !== 'preparing' || lease?.leaseToken !== leaseToken) {
    throw new Error('Another release publication attempt is already in progress. Wait for it to finish before retrying.');
  }
  await appendPublicationAudit(database, actor, candidateId, 'release.github_proposal_started',
    'Create a draft GitHub pull request from a validated curriculum candidate.',
    { branchName, leaseUntil });
  return null;
}

async function finishPublication(
  database: D1Database,
  actor: { userId: string; email: string },
  candidateId: string,
  leaseToken: string,
  result: { status: 'pr_open' | 'pr_closed'; branchName: string; baseCommitSha: string; commitSha: string; pull: GitHubPullRequest }
): Promise<CurriculumCmsPublicationSummary> {
  const now = Date.now();
  const metadata = {
    branchName: result.branchName,
    baseCommitSha: result.baseCommitSha,
    commitSha: result.commitSha,
    pullRequestNumber: result.pull.number,
    pullRequestUrl: result.pull.html_url,
    status: result.status
  };
  const metadataJson = (await createCanonicalSnapshot(metadata)).json;
  const results = await database.batch([
    database.prepare(`UPDATE curriculum_cms_publications SET status=?,
      base_commit_sha=?,commit_sha=?,pull_request_number=?,pull_request_url=?,lease_token=NULL,
      lease_expires_at=NULL,error_message=NULL,updated_at=?
      WHERE candidate_id=? AND status='preparing' AND lease_token=?`)
      .bind(result.status, result.baseCommitSha, result.commitSha, result.pull.number,
        result.pull.html_url, now, candidateId, leaseToken),
    database.prepare(`INSERT INTO curriculum_cms_audit_events
      (id,actor_user_id,actor_email_snapshot,action,target_type,target_id,reason,metadata_json,created_at)
      SELECT ?,?,?,?,?,?,?,?,? WHERE EXISTS (
        SELECT 1 FROM curriculum_cms_publications
        WHERE candidate_id=? AND status=? AND commit_sha=? AND pull_request_number=?
      )`)
      .bind(crypto.randomUUID(), actor.userId, actor.email, 'release.github_proposal_created',
        'curriculum_release_candidate', candidateId,
        'Created a draft GitHub pull request; no merge or deployment was performed.',
        metadataJson, now, candidateId, result.status, result.commitSha, result.pull.number)
  ]);
  if (results.length !== 2 || results.some((entry) => entry.meta?.changes !== 1)) {
    throw new Error('The GitHub proposal and its CMS audit event could not be committed atomically.');
  }
  const publication = await getCurriculumCmsPublication(database, candidateId);
  if (!publication) throw new Error('The completed GitHub proposal could not be read back.');
  return publication;
}

async function failPublication(
  database: D1Database,
  actor: { userId: string; email: string },
  candidateId: string,
  leaseToken: string,
  cause: unknown
): Promise<void> {
  const message = (cause instanceof Error ? cause.message : 'Unknown GitHub publication failure').slice(0, 1800);
  const now = Date.now();
  const metadataJson = (await createCanonicalSnapshot({ error: message })).json;
  const results = await database.batch([
    database.prepare(`UPDATE curriculum_cms_publications SET status='failed',lease_token=NULL,
      lease_expires_at=NULL,error_message=?,updated_at=?
      WHERE candidate_id=? AND status='preparing' AND lease_token=?`)
      .bind(message, now, candidateId, leaseToken),
    database.prepare(`INSERT INTO curriculum_cms_audit_events
      (id,actor_user_id,actor_email_snapshot,action,target_type,target_id,reason,metadata_json,created_at)
      SELECT ?,?,?,?,?,?,?,?,? WHERE EXISTS (
        SELECT 1 FROM curriculum_cms_publications
        WHERE candidate_id=? AND status='failed' AND error_message=?
      )`)
      .bind(crypto.randomUUID(), actor.userId, actor.email, 'release.github_proposal_failed',
        'curriculum_release_candidate', candidateId,
        'GitHub proposal creation failed; the immutable CMS candidate remains unchanged.',
        metadataJson, now, candidateId, message)
  ]);
  if (results.length !== 2 || results.some((entry) => entry.meta?.changes !== 1)) {
    throw new Error('The failed GitHub proposal state and its CMS audit event could not be committed atomically.');
  }
}

export function normalizeReleaseActorIdentity(actor: { userId: string; email: string }): { userId: string; email: string } {
  const userId = actor.userId.trim();
  const email = actor.email.trim().toLowerCase();
  if (!userId || userId.length > 128 || !/^(?!.*\.\.)[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320) {
    throw new TypeError('A verified release manager identity is required.');
  }
  return { userId, email };
}

export function assertMergedPullRequestIdentity(
  pull: GitHubPullRequest,
  expected: { pullRequestNumber: number; branchName: string; commitSha: string; candidateId: string; contentSha256: string }
): { mergeCommitSha: string; mergedAt: string } {
  if (pull.number !== expected.pullRequestNumber || pull.state !== 'closed' || pull.merged !== true || !pull.merged_at) {
    throw new Error('The GitHub pull request has not been merged; no publication verification was recorded.');
  }
  if (pull.base?.ref !== BASE_BRANCH || pull.head?.ref !== expected.branchName || pull.head?.sha !== expected.commitSha) {
    throw new Error('The merged pull request base, candidate branch or exact candidate commit does not match the CMS publication record.');
  }
  if (!pull.body?.includes('Candidate: `'+expected.candidateId+'`') || !pull.body.includes('Candidate SHA-256: `'+expected.contentSha256+'`')) {
    throw new Error('The merged pull request does not contain the expected immutable candidate identity.');
  }
  const mergeCommitSha = pull.merge_commit_sha ?? '';
  if (!/^[a-f0-9]{40}$/i.test(mergeCommitSha)) throw new Error('GitHub did not provide a valid merge commit for the publication.');
  return { mergeCommitSha, mergedAt: pull.merged_at };
}

export async function reconcileCurriculumCmsGitHubPublication(input: {
  database: D1Database;
  actor: { userId: string; email: string };
  candidateId: string;
  githubApp: GitHubAppPublicationConfig;
  fetcher?: Fetcher;
}): Promise<CurriculumCmsPublicationSummary> {
  const candidateId = input.candidateId.trim();
  if (!candidateId || candidateId.length > 80) throw new TypeError('A valid release candidate ID is required.');
  const actor = normalizeReleaseActorIdentity(input.actor);
  const publication = await getCurriculumCmsPublication(input.database, candidateId);
  if (!publication || !publication.pullRequestNumber || !publication.commitSha || !publication.baseCommitSha || !['pr_open','pr_closed'].includes(publication.status)) {
    throw new Error('This candidate has no completed GitHub proposal to reconcile.');
  }
  if (publication.verification) return publication;
  const candidate = await getCurriculumCmsReleaseCandidate(input.database, candidateId);
  if (!candidate) throw new Error('The immutable CMS release candidate no longer exists.');
  let bundleValue: unknown;
  try { bundleValue = JSON.parse(candidate.bundleJson) as unknown; } catch { throw new Error('The stored release candidate bundle is malformed.'); }
  if (!isRecord(bundleValue) || bundleValue.schemaVersion !== 2 || bundleValue.candidateReleaseId !== candidate.summary.candidateReleaseId || !isRecord(bundleValue.files)) {
    throw new Error('The release candidate bundle is not eligible for merge verification.');
  }
  const files = bundleValue.files as Record<string, unknown>;
  if (CANDIDATE_FILES.some((path) => typeof files[path] !== 'string') || Object.keys(files).length !== CANDIDATE_FILES.length) {
    throw new Error('The release candidate does not contain the exact canonical curriculum file set.');
  }
  const config = validateGitHubAppPublicationConfig(input.githubApp);
  const fetcher = input.fetcher ?? fetch;
  const token = await createInstallationToken(config, fetcher);
  const pull = await requestJson<GitHubPullRequest>(fetcher, token, `/repos/${REPOSITORY}/pulls/${publication.pullRequestNumber}`);
  const identity = assertMergedPullRequestIdentity(pull, {
    pullRequestNumber: publication.pullRequestNumber, branchName: publication.branchName, commitSha: publication.commitSha,
    candidateId, contentSha256: candidate.summary.contentSha256
  });
  const comparison = await requestJson<{ status: string }>(fetcher, token, `/repos/${REPOSITORY}/compare/${identity.mergeCommitSha}...${BASE_BRANCH}`);
  if (!['ahead','identical'].includes(comparison.status)) throw new Error('The verified merge commit is not an ancestor of the current main branch.');
  await verifyRefFiles(fetcher, token, identity.mergeCommitSha, bundleValue);
  const now = Date.now();
  const verificationId = crypto.randomUUID();
  const metadata = { pullRequestNumber: publication.pullRequestNumber, mergeCommitSha: identity.mergeCommitSha, mergedAt: identity.mergedAt, verifiedAt: now, contentSha256: candidate.summary.contentSha256 };
  const metadataJson = (await createCanonicalSnapshot(metadata)).json;
  const results = await input.database.batch([
    input.database.prepare(`INSERT OR IGNORE INTO curriculum_cms_publication_verifications
      (id,candidate_id,pull_request_number,merge_commit_sha,merged_at,verified_at,content_sha256,actor_user_id,actor_email_snapshot,created_at)
      VALUES (?,?,?,?,?,?,?,?,?,?)`).bind(verificationId,candidateId,publication.pullRequestNumber,identity.mergeCommitSha,identity.mergedAt,now,candidate.summary.contentSha256,actor.userId,actor.email,now),
    input.database.prepare(`INSERT INTO curriculum_cms_audit_events
      (id,actor_user_id,actor_email_snapshot,action,target_type,target_id,reason,metadata_json,created_at)
      SELECT ?,?,?,?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM curriculum_cms_publication_verifications WHERE id=?)`)
      .bind(crypto.randomUUID(),actor.userId,actor.email,'release.github_merge_verified','curriculum_release_candidate',candidateId,
        'Verified the merged GitHub commit contains the exact immutable curriculum candidate.',metadataJson,now,verificationId)
  ]);
  if (results[0]?.meta?.changes !== 1) {
    const refreshed = await getCurriculumCmsPublication(input.database,candidateId);
    if (refreshed?.verification) return refreshed;
    throw new Error('The immutable publication verification record could not be created.');
  }
  if (results[1]?.meta?.changes !== 1) throw new Error('The publication verification and its audit event could not be committed atomically.');
  const verified = await getCurriculumCmsPublication(input.database,candidateId);
  if (!verified?.verification) throw new Error('The verified publication could not be read back.');
  return verified;
}

export async function createCurriculumCmsGitHubProposal(input: {
  database: D1Database;
  actor: { userId: string; email: string };
  candidateId: string;
  githubApp: GitHubAppPublicationConfig;
  fetcher?: Fetcher;
}): Promise<CurriculumCmsPublicationSummary> {
  const candidateId = input.candidateId.trim();
  if (!candidateId || candidateId.length > 80) throw new TypeError('A valid release candidate ID is required.');
  const actor = normalizeReleaseActorIdentity(input.actor);
  const config = validateGitHubAppPublicationConfig(input.githubApp);
  const fetcher = input.fetcher ?? fetch;
  const { bundle, contentSha256 } = await validateCandidateAndApproval(input.database, actor, candidateId);
  const branchName = `curriculum/cms-${candidateId}`;
  const leaseToken = crypto.randomUUID();
  const existing = await acquirePublicationLease(input.database, actor, candidateId, leaseToken, branchName);
  if (existing) return existing;

  try {
    const token = await createInstallationToken(config, fetcher);
    const base = await readCurrentBase(fetcher, token);
    if (base.releaseId !== String(bundle.baseReleaseId)) {
      throw new Error(`The canonical Git release changed from ${String(bundle.baseReleaseId)} to ${base.releaseId}. Prepare a new candidate against the current main branch.`);
    }
    if (base.contentSha256 !== String(bundle.baseContentSha256)) {
      throw new Error('The canonical curriculum files on main changed after this candidate was prepared. Prepare a fresh candidate.');
    }
    const branch = await createOrVerifyBranch(fetcher, token, branchName, base, bundle,
      candidateId, contentSha256);
    const pull = await createPullRequest(fetcher, token, branchName, bundle, candidateId,
      contentSha256, branch.baseCommitSha);
    const status = pull.state === 'open' && !pull.merged_at ? 'pr_open' : 'pr_closed';
    return await finishPublication(input.database, actor, candidateId, leaseToken, {
      status, branchName, baseCommitSha: branch.baseCommitSha, commitSha: branch.commitSha, pull
    });
  } catch (cause) {
    await failPublication(input.database, actor, candidateId, leaseToken, cause);
    throw cause;
  }
}
