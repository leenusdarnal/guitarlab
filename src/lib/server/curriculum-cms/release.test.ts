import { describe, expect, it } from 'vitest';
import year1Lessons from '../../../../content/curriculum/year-1-lessons.json';
import releaseManifest from '../../../../content/curriculum/release.json';
import { createCanonicalSnapshot } from './domain';
import { buildCurriculumCmsReleaseCandidate, compressCurriculumReleaseBundle, decompressCurriculumReleaseBundle } from './release';

const firstLesson = (year1Lessons as { lessons: Array<Record<string, unknown> & { id: string }> }).lessons[0]!;
const [releaseMajor, releaseMinor, releasePatch] = releaseManifest.version.split('.').map(Number);
const nextReleaseVersion = `${releaseMajor}.${releaseMinor}.${releasePatch + 1}`;

async function revision(overrides: Partial<{
  revisionId: string;
  contentJson: string;
  contentSha256: string;
  schemaVersion: number;
}> = {}) {
  const contentJson = JSON.stringify(firstLesson);
  const snapshot = await createCanonicalSnapshot(firstLesson);
  return {
    draftId: 'draft-1',
    draftTitle: 'Year 1 lesson',
    revisionId: 'revision-1',
    revisionNumber: 1,
    contentJson,
    contentSha256: snapshot.sha256,
    schemaVersion: 1,
    ...overrides
  };
}

describe('curriculum CMS release candidate assembly', () => {
  it('builds a complete, validated candidate bundle from an approved canonical lesson revision', async () => {
    const built = await buildCurriculumCmsReleaseCandidate([await revision()], 'Prepare approved lesson updates');
    const bundle = JSON.parse(built.bundleJson) as {
      schemaVersion: number;
      kind: string;
      baseContentSha256: string;
      baseReleaseId: string;
      candidateReleaseId: string;
      candidateVersion: string;
      sourceRevisionIds: string[];
      files: Record<string, string>;
    };
    expect(built.baseReleaseId).toBe(releaseManifest.id);
    expect(built.candidateVersion).toBe(nextReleaseVersion);
    expect(built.candidateReleaseId).toBe(`curriculum-v${nextReleaseVersion}`);
    expect(bundle.schemaVersion).toBe(2);
    expect(bundle.kind).toBe('guitarlab-curriculum-release-candidate');
    expect(bundle.baseContentSha256).toMatch(/^[a-f0-9]{64}$/);
    expect(built.baseContentSha256).toBe(bundle.baseContentSha256);
    expect(bundle.sourceRevisionIds).toEqual(['revision-1']);
    const manifest = JSON.parse(bundle.files['content/curriculum/release.json']) as { publishedAt?: string };
    expect(manifest.publishedAt).toBeUndefined();
    const dashboardIndex = JSON.parse(bundle.files['content/curriculum/year-1-dashboard-index.json']) as { lessons: Array<{ id: string }> };
    expect(dashboardIndex.lessons[0]?.id).toBe(firstLesson.id);
    expect(Object.keys(bundle.files)).toEqual(expect.arrayContaining([
      'content/curriculum/year-1-lessons.json',
      'content/curriculum/year-1-dashboard-index.json',
      'content/curriculum/year-2-lessons.json',
      'content/curriculum/year-3-specialisation-lessons.json',
      'content/curriculum/release.json',
      'content/curriculum/skill-catalog.json',
      'content/curriculum/skill-assessment-profiles.json',
      'content/curriculum/practice-taxonomy.json'
    ]));
    expect(built.contentSha256).toMatch(/^[a-f0-9]{64}$/);
  });

  it('round-trips immutable candidate bundles through gzip storage', async () => {
    const built = await buildCurriculumCmsReleaseCandidate([await revision()], 'Compression check');
    const compressed = await compressCurriculumReleaseBundle(built.bundleJson);
    expect(compressed.byteLength).toBeLessThan(new TextEncoder().encode(built.bundleJson).byteLength);
    expect(await decompressCurriculumReleaseBundle(compressed)).toBe(built.bundleJson);
  });

  it('rejects empty candidate sets and malformed summaries', async () => {
    await expect(buildCurriculumCmsReleaseCandidate([], 'Nothing approved')).rejects.toThrow(/no currently approved/i);
    await expect(buildCurriculumCmsReleaseCandidate([await revision()], '  ')).rejects.toThrow(/summary/i);
  });

  it('rejects a revision whose stored fingerprint does not match its immutable snapshot', async () => {
    await expect(buildCurriculumCmsReleaseCandidate([
      await revision({ contentSha256: '0'.repeat(64) })
    ], 'Fingerprint check')).rejects.toThrow(/fingerprint/i);
  });

  it('rejects duplicate revisions and two revisions targeting the same stable lesson ID', async () => {
    const first = await revision();
    await expect(buildCurriculumCmsReleaseCandidate([first, first], 'Duplicate revision')).rejects.toThrow(/duplicate revision/i);
    const second = await revision({ revisionId: 'revision-2' });
    await expect(buildCurriculumCmsReleaseCandidate([first, second], 'Duplicate lesson')).rejects.toThrow(/more than one approved revision/i);
  });

  it('rejects approved drafts that do not map to exactly one canonical lesson', async () => {
    const content = { ...firstLesson, id: 'unknown-lesson-id' };
    const contentJson = JSON.stringify(content);
    const snapshot = await createCanonicalSnapshot(content);
    await expect(buildCurriculumCmsReleaseCandidate([
      await revision({ contentJson, contentSha256: snapshot.sha256 })
    ], 'Unknown lesson')).rejects.toThrow(/exactly one canonical lesson/i);
  });

  it('rejects malformed lesson content before building a candidate', async () => {
    const content = { id: firstLesson.id };
    const contentJson = JSON.stringify(content);
    const snapshot = await createCanonicalSnapshot(content);
    await expect(buildCurriculumCmsReleaseCandidate([
      await revision({ contentJson, contentSha256: snapshot.sha256 })
    ], 'Invalid lesson')).rejects.toThrow(/canonical lesson schema/i);
  });
});
