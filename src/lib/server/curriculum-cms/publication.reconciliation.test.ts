import { beforeAll, describe, expect, it } from 'vitest';
import { reconcileCurriculumCmsGitHubPublication } from './publication';
import { createCanonicalSnapshot } from './domain';
import { compressCurriculumReleaseBundle } from './release';

const candidateId = 'candidate-reconciliation-test';
const branchName = 'curriculum/cms-candidate-reconciliation-test';
const candidateCommit = 'a'.repeat(40);
const baseCommit = 'b'.repeat(40);
const mergeCommit = 'c'.repeat(40);
const pullRequestNumber = 42;
const filePaths = [
  'content/curriculum/year-1-lessons.json',
  'content/curriculum/year-1-dashboard-index.json',
  'content/curriculum/year-2-lessons.json',
  'content/curriculum/year-3-specialisation-lessons.json',
  'content/curriculum/release.json',
  'content/curriculum/skill-catalog.json',
  'content/curriculum/skill-assessment-profiles.json',
  'content/curriculum/practice-taxonomy.json'
] as const;

let githubApp: { appId: string; installationId: string; privateKey: string };

function toBase64(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function toPem(bytes: Uint8Array): string {
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('');
  const encoded = btoa(binary);
  return '-----BEGIN PRIVATE KEY-----\n' +
    (encoded.match(/.{1,64}/g) ?? []).join('\n') +
    '\n-----END PRIVATE KEY-----';
}

beforeAll(async () => {
  const pair = await crypto.subtle.generateKey({
    name: 'RSASSA-PKCS1-v1_5',
    modulusLength: 2048,
    publicExponent: new Uint8Array([1, 0, 1]),
    hash: 'SHA-256'
  }, true, ['sign', 'verify']);
  githubApp = {
    appId: '123456',
    installationId: '654321',
    privateKey: toPem(new Uint8Array(await crypto.subtle.exportKey('pkcs8', pair.privateKey)))
  };
});

class ReconciliationDatabase {
  verification: {
    mergeCommitSha: string;
    mergedAt: string;
    verifiedAt: number;
    contentSha256: string;
  } | null = null;
  batchCalls = 0;
  auditRows = 0;
  failAtomicBatch = false;

  constructor(
    readonly candidateRow: Record<string, unknown>,
    readonly publicationRow: Record<string, unknown>
  ) {}

  prepare(sql: string) {
    const statement = {
      bind: () => statement,
      first: async <T>() => {
        if (sql.includes('FROM curriculum_cms_release_candidates')) {
          return this.candidateRow as T;
        }
        if (sql.includes('FROM curriculum_cms_publications p')) {
          return {
            ...this.publicationRow,
            verifiedMergeCommitSha: this.verification?.mergeCommitSha ?? null,
            verifiedMergedAt: this.verification?.mergedAt ?? null,
            verifiedAt: this.verification?.verifiedAt ?? null,
            verifiedContentSha256: this.verification?.contentSha256 ?? null
          } as T;
        }
        return null;
      }
    };
    return statement;
  }

  async batch() {
    this.batchCalls += 1;
    if (this.failAtomicBatch) {
      return [{ meta: { changes: 0 } }, { meta: { changes: 0 } }];
    }
    this.verification = {
      mergeCommitSha: mergeCommit,
      mergedAt: '2026-12-08T18:35:40Z',
      verifiedAt: 1_800_000_000_000,
      contentSha256: String(this.candidateRow.contentSha256)
    };
    this.auditRows += 1;
    return [{ meta: { changes: 1 } }, { meta: { changes: 1 } }];
  }
}

async function makeFixture(options: {
  compareStatus?: string;
  alteredPath?: string;
  invalidPull?: 'not-merged' | 'wrong-commit' | 'wrong-base' | 'wrong-number' | 'wrong-branch' | 'wrong-candidate' | 'wrong-fingerprint' | 'wrong-merge-sha' | 'missing-merged-at';
  failAtomicBatch?: boolean;
} = {}) {
  const files = Object.fromEntries(filePaths.map((path, index) => [
    path,
    JSON.stringify({ canonicalPath: path, fixtureVersion: index + 1 }) + '\n'
  ]));
  const bundle = {
    schemaVersion: 2,
    kind: 'guitarlab-curriculum-release-candidate',
    baseContentSha256: 'd'.repeat(64),
    baseReleaseId: 'curriculum-v1.0.0',
    candidateReleaseId: 'curriculum-v1.0.1',
    candidateVersion: '1.0.1',
    summary: 'Integration-test candidate',
    sourceRevisionIds: ['revision-test-1'],
    files
  };
  const bundleJson = (await createCanonicalSnapshot(bundle)).json;
  const contentSha256 = (await createCanonicalSnapshot(JSON.parse(bundleJson) as unknown)).sha256;
  const bundleGzip = await compressCurriculumReleaseBundle(bundleJson);
  const candidateRow = {
    id: candidateId,
    baseReleaseId: bundle.baseReleaseId,
    candidateReleaseId: bundle.candidateReleaseId,
    candidateVersion: bundle.candidateVersion,
    contentSha256,
    sourceRevisionIdsJson: JSON.stringify(bundle.sourceRevisionIds),
    createdByEmail: 'author@example.com',
    createdAt: 1_800_000_000_000,
    bundleGzip
  };
  const publicationRow = {
    candidateId,
    status: 'pr_open',
    branchName,
    baseCommitSha: baseCommit,
    commitSha: candidateCommit,
    pullRequestNumber,
    pullRequestUrl: 'https://github.com/leenusdarnal/guitarlab/pull/42',
    errorMessage: null,
    updatedAt: 1_800_000_000_000
  };
  const database = new ReconciliationDatabase(candidateRow, publicationRow);
  database.failAtomicBatch = options.failAtomicBatch ?? false;

  const pull = {
    number: options.invalidPull === 'wrong-number' ? pullRequestNumber + 1 : pullRequestNumber,
    html_url: publicationRow.pullRequestUrl,
    state: 'closed',
    merged: options.invalidPull === 'not-merged' ? false : true,
    merged_at: options.invalidPull === 'not-merged' || options.invalidPull === 'missing-merged-at' ? null : '2026-12-08T18:35:40Z',
    merge_commit_sha: options.invalidPull === 'wrong-merge-sha' ? 'not-a-valid-merge-sha' : mergeCommit,
    draft: false,
    body: options.invalidPull === 'wrong-candidate'
      ? 'Candidate: `different-candidate`\nCandidate SHA-256: `' + contentSha256 + '`'
      : options.invalidPull === 'wrong-fingerprint'
        ? 'Candidate: `' + candidateId + '`\nCandidate SHA-256: `' + 'e'.repeat(64) + '`'
        : 'Candidate: `' + candidateId + '`\nCandidate SHA-256: `' + contentSha256 + '`',
    head: {
      ref: options.invalidPull === 'wrong-branch' ? 'curriculum/other-candidate' : branchName,
      sha: options.invalidPull === 'wrong-commit' ? 'e'.repeat(40) : candidateCommit
    },
    base: { ref: options.invalidPull === 'wrong-base' ? 'release' : 'main' }
  };

  const requests: string[] = [];
  const fetcher = (async (input: RequestInfo | URL) => {
    const url = String(input);
    requests.push(url);
    const pathname = new URL(url).pathname;
    if (pathname.endsWith('/access_tokens')) {
      return Response.json({ token: 'installation-token' });
    }
    if (pathname.endsWith('/pulls/' + pullRequestNumber)) {
      return Response.json(pull);
    }
    if (pathname.includes('/compare/')) {
      return Response.json({ status: options.compareStatus ?? 'ahead' });
    }
    if (pathname.includes('/contents/')) {
      const path = decodeURIComponent(pathname.split('/contents/')[1] ?? '');
      const actual = path === options.alteredPath
        ? JSON.stringify({ tampered: true })
        : files[path];
      if (typeof actual !== 'string') return new Response('Not found', { status: 404 });
      return Response.json({ encoding: 'base64', content: toBase64(actual) });
    }
    return new Response('Unexpected GitHub request', { status: 500 });
  }) as typeof fetch;

  return {
    database,
    fetcher,
    requests,
    contentSha256,
    input: {
      database: database as unknown as D1Database,
      actor: { userId: 'release-manager-1', email: ' Release.Manager+cms@example.com ' },
      candidateId,
      githubApp,
      fetcher
    }
  };
}

describe('GitHub merge reconciliation service', () => {
  it('verifies the exact merged candidate and atomically records verification plus audit', async () => {
    const fixture = await makeFixture();
    const result = await reconcileCurriculumCmsGitHubPublication(fixture.input);

    expect(result.status).toBe('pr_open');
    expect(result.verification).toEqual({
      mergeCommitSha: mergeCommit,
      mergedAt: '2026-12-08T18:35:40Z',
      verifiedAt: 1_800_000_000_000,
      contentSha256: fixture.contentSha256
    });
    expect(fixture.database.batchCalls).toBe(1);
    expect(fixture.database.auditRows).toBe(1);
    expect(fixture.requests.filter((url) => url.includes('/contents/'))).toHaveLength(8);
  });

  it.each(['behind', 'diverged', 'unknown'] as const)(
    'rejects a merge commit that is not proven to be an ancestor of current main (%s)', async (compareStatus) => {
      const fixture = await makeFixture({ compareStatus });
      await expect(reconcileCurriculumCmsGitHubPublication(fixture.input))
        .rejects.toThrow(/not an ancestor/i);
      expect(fixture.database.batchCalls).toBe(0);
    }
  );

  it('rejects any canonical file mismatch at the merge commit', async () => {
    const fixture = await makeFixture({ alteredPath: filePaths[3] });
    await expect(reconcileCurriculumCmsGitHubPublication(fixture.input))
      .rejects.toThrow(/exact immutable candidate files/i);
    expect(fixture.database.batchCalls).toBe(0);
  });

  it.each([
    ['unmerged PR', 'not-merged'],
    ['different candidate commit', 'wrong-commit'],
    ['wrong base branch', 'wrong-base'],
    ['wrong pull request number', 'wrong-number'],
    ['wrong candidate branch', 'wrong-branch'],
    ['wrong candidate marker', 'wrong-candidate'],
    ['wrong candidate fingerprint', 'wrong-fingerprint'],
    ['malformed merge commit SHA', 'wrong-merge-sha'],
    ['missing merge timestamp', 'missing-merged-at']
  ] as const)('rejects PR identity mismatch: %s', async (_label, invalidPull) => {
    const fixture = await makeFixture({ invalidPull });
    await expect(reconcileCurriculumCmsGitHubPublication(fixture.input)).rejects.toThrow();
    expect(fixture.database.batchCalls).toBe(0);
  });

  it('does not leave a verification record when the paired audit write fails atomically', async () => {
    const fixture = await makeFixture({ failAtomicBatch: true });
    await expect(reconcileCurriculumCmsGitHubPublication(fixture.input))
      .rejects.toThrow(/verification record could not be created/i);
    expect(fixture.database.verification).toBeNull();
    expect(fixture.database.auditRows).toBe(0);
  });

  it('returns the immutable stored verification on retry without contacting GitHub again', async () => {
    const fixture = await makeFixture();
    const first = await reconcileCurriculumCmsGitHubPublication(fixture.input);
    const requestCount = fixture.requests.length;
    const second = await reconcileCurriculumCmsGitHubPublication(fixture.input);

    expect(second.verification).toEqual(first.verification);
    expect(fixture.requests).toHaveLength(requestCount);
    expect(fixture.database.batchCalls).toBe(1);
  });
});
