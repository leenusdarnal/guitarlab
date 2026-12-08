import year1OutlineSource from '../../../../content/curriculum/year-1.json';
import year1DashboardIndexSource from '../../../../content/curriculum/year-1-dashboard-index.json';
import year2OutlineSource from '../../../../content/curriculum/year-2.json';
import year3OutlineSource from '../../../../content/curriculum/year-3-specialisations.json';
import year1LessonsSource from '../../../../content/curriculum/year-1-lessons.json';
import year2LessonsSource from '../../../../content/curriculum/year-2-lessons.json';
import year3LessonsSource from '../../../../content/curriculum/year-3-specialisation-lessons.json';
import skillCatalogSource from '../../../../content/curriculum/skill-catalog.json';
import skillAssessmentProfilesSource from '../../../../content/curriculum/skill-assessment-profiles.json';
import practiceTaxonomySource from '../../../../content/curriculum/practice-taxonomy.json';
import releaseManifestSource from '../../../../content/curriculum/release.json';
import { validateCurriculum } from '../curriculum-validation.mjs';
import { validatePracticeTaxonomy } from '../curriculum-validation-practice.mjs';
import { createCanonicalSnapshot, validateCmsActor, validateLessonDraft } from './domain';

type Lesson = { id: string; [key: string]: unknown };
type LessonDataset = { lessons: Lesson[]; [key: string]: unknown };
type JsonRecord = Record<string, unknown>;

export interface ApprovedCurriculumRevision {
  draftId: string;
  draftTitle: string;
  revisionId: string;
  revisionNumber: number;
  contentJson: string;
  contentSha256: string;
  schemaVersion: number;
}

export interface CurriculumReleaseBundle {
  schemaVersion: 2;
  kind: 'guitarlab-curriculum-release-candidate';
  baseContentSha256: string;
  baseReleaseId: string;
  candidateReleaseId: string;
  candidateVersion: string;
  summary: string;
  sourceRevisionIds: string[];
  files: Record<string, string>;
}

export interface BuiltCurriculumReleaseCandidate {
  baseReleaseId: string;
  candidateReleaseId: string;
  candidateVersion: string;
  contentSha256: string;
  baseContentSha256: string;
  sourceRevisionIds: string[];
  validationAdvisories: string[];
  bundleJson: string;
}

export interface CurriculumCmsReleaseCandidateSummary {
  id: string;
  baseReleaseId: string;
  candidateReleaseId: string;
  candidateVersion: string;
  contentSha256: string;
  sourceRevisionIds: string[];
  createdByEmail: string;
  createdAt: number;
}

export async function compressCurriculumReleaseBundle(bundleJson: string): Promise<ArrayBuffer> {
  const stream = new Blob([bundleJson]).stream().pipeThrough(new CompressionStream('gzip'));
  return new Response(stream).arrayBuffer();
}

export async function decompressCurriculumReleaseBundle(bundleGzip: ArrayBuffer): Promise<string> {
  const stream = new Blob([bundleGzip]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream).text();
}

function readBundleBuffer(value: unknown): ArrayBuffer {
  if (value instanceof ArrayBuffer) return value;
  if (value instanceof Uint8Array) {
    return value.buffer.slice(value.byteOffset, value.byteOffset + value.byteLength) as ArrayBuffer;
  }
  throw new Error('Curriculum CMS returned an invalid compressed release bundle.');
}

function cloneJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function nextPatchVersion(value: unknown): string {
  if (typeof value !== 'string') throw new Error('The current curriculum release has no valid semantic version.');
  const parts = value.split('.');
  if (parts.length !== 3 || parts.some((part) => !/^(0|[1-9][0-9]*)$/.test(part))) {
    throw new Error('The current curriculum release version must use MAJOR.MINOR.PATCH.');
  }
  const numbers = parts.map(Number);
  if (!numbers.every(Number.isSafeInteger) || !Number.isSafeInteger(numbers[2] + 1)) {
    throw new Error('The current curriculum release version is outside the supported range.');
  }
  return `${numbers[0]}.${numbers[1]}.${numbers[2] + 1}`;
}

function replaceApprovedLessons(
  revisions: ApprovedCurriculumRevision[],
  datasets: LessonDataset[]
): void {
  const seenLessonIds = new Set<string>();
  for (const revision of revisions) {
    let content: unknown;
    try {
      content = JSON.parse(revision.contentJson) as unknown;
    } catch {
      throw new Error(`Approved revision ${revision.revisionId} contains invalid JSON.`);
    }
    if (!content || typeof content !== 'object' || Array.isArray(content) ||
      typeof (content as JsonRecord).id !== 'string') {
      throw new Error(`Approved revision ${revision.revisionId} is not a lesson object with a stable ID.`);
    }
    const lessonId = (content as JsonRecord).id as string;
    if (seenLessonIds.has(lessonId)) throw new Error(`More than one approved revision targets lesson ${lessonId}.`);
    seenLessonIds.add(lessonId);
    const issues = validateLessonDraft(content);
    if (issues.length) throw new Error(`Approved lesson ${lessonId} fails the canonical lesson schema: ${issues.slice(0, 8).join(' ')}`);
    const matches = datasets.flatMap((dataset, datasetIndex) =>
      dataset.lessons.flatMap((lesson, lessonIndex) =>
        lesson.id === lessonId ? [{ datasetIndex, lessonIndex }] : []
      )
    );
    if (matches.length !== 1) {
      throw new Error(`Approved lesson ${lessonId} must match exactly one canonical lesson; found ${matches.length}.`);
    }
    const match = matches[0];
    if (!match) throw new Error(`Approved lesson ${lessonId} could not be resolved to a canonical dataset.`);
    const { datasetIndex, lessonIndex } = match;
    datasets[datasetIndex].lessons[lessonIndex] = content as Lesson;
  }
}

export async function buildCurriculumCmsReleaseCandidate(
  revisions: ApprovedCurriculumRevision[],
  summaryInput: string
): Promise<BuiltCurriculumReleaseCandidate> {
  const summary = summaryInput.trim();
  if (!summary || summary.length > 2000) throw new TypeError('Release summary must contain 1–2000 characters.');
  if (revisions.length === 0) throw new Error('There are no currently approved curriculum revisions to include.');

  const baseManifest = cloneJson(releaseManifestSource) as JsonRecord;
  const baseReleaseId = String(baseManifest.id ?? '');
  if (!baseReleaseId) throw new Error('The canonical curriculum release ID is missing.');
  const candidateVersion = nextPatchVersion(baseManifest.version);
  const candidateReleaseId = `curriculum-v${candidateVersion}`;

  const year1Outline = cloneJson(year1OutlineSource) as JsonRecord;
  const datasets: [LessonDataset, LessonDataset, LessonDataset] = [
    cloneJson(year1LessonsSource) as LessonDataset,
    cloneJson(year2LessonsSource) as LessonDataset,
    cloneJson(year3LessonsSource) as LessonDataset
  ];
  const revisionIds = revisions.map((revision) => revision.revisionId);
  if (new Set(revisionIds).size !== revisionIds.length) throw new Error('The approved revision set contains duplicate revision IDs.');
  const baseFiles: Record<string, unknown> = {
    'content/curriculum/year-1-lessons.json': year1LessonsSource,
    'content/curriculum/year-1-dashboard-index.json': year1DashboardIndexSource,
    'content/curriculum/year-2-lessons.json': year2LessonsSource,
    'content/curriculum/year-3-specialisation-lessons.json': year3LessonsSource,
    'content/curriculum/release.json': releaseManifestSource,
    'content/curriculum/skill-catalog.json': skillCatalogSource,
    'content/curriculum/skill-assessment-profiles.json': skillAssessmentProfilesSource,
    'content/curriculum/practice-taxonomy.json': practiceTaxonomySource
  };
  const baseSnapshot = await createCanonicalSnapshot(baseFiles);

  for (const revision of revisions) {
    if (revision.schemaVersion !== 1) throw new Error(`Revision ${revision.revisionId} uses an unsupported lesson schema version.`);
    let content: unknown;
    try {
      content = JSON.parse(revision.contentJson) as unknown;
    } catch {
      throw new Error(`Approved revision ${revision.revisionId} contains invalid JSON.`);
    }
    const snapshot = await createCanonicalSnapshot(content);
    if (snapshot.sha256 !== revision.contentSha256) {
      throw new Error(`Revision ${revision.revisionId} failed its stored SHA-256 fingerprint check.`);
    }
  }
  replaceApprovedLessons(revisions, datasets);

  const candidateManifest = { ...baseManifest };
  delete candidateManifest.publishedAt;
  candidateManifest.id = candidateReleaseId;
  candidateManifest.version = candidateVersion;
  candidateManifest.parentReleaseId = baseReleaseId;
  candidateManifest.changeType = 'content_patch';
  candidateManifest.summary = summary;

  const skillCatalog = cloneJson(skillCatalogSource) as JsonRecord;
  const skillAssessmentProfiles = cloneJson(skillAssessmentProfilesSource) as JsonRecord;
  const practiceTaxonomy = cloneJson(practiceTaxonomySource) as JsonRecord;
  const compatibility = candidateManifest.compatibility as JsonRecord | undefined;
  if (compatibility) compatibility.learnerHistory = `Preserve all learner evidence and progress under prior releases. New progress is recorded against ${candidateReleaseId}; no automatic migration or mastery carry-forward is performed.`;
  skillCatalog.curriculumReleaseId = candidateReleaseId;
  skillAssessmentProfiles.curriculumReleaseId = candidateReleaseId;
  practiceTaxonomy.curriculumReleaseId = candidateReleaseId;

  const [year1Lessons, year2Lessons, year3Lessons] = datasets;
  const year1DashboardIndex = {
    schemaVersion: 1,
    outlineVersion: year1Outline.version,
    contentVersion: year1Lessons.version,
    phases: year1Outline.phases,
    lessons: year1Lessons.lessons.map((lesson) => ({
      id: lesson.id,
      week: lesson.week,
      title: lesson.title,
      focus: lesson.focus,
      estimatedMinutes: lesson.estimatedMinutes,
      skillIds: [...(lesson.skillIds as string[])]
    }))
  };
  const validation = validateCurriculum({
    year1Outline,
    year2Outline: cloneJson(year2OutlineSource),
    year3Outline: cloneJson(year3OutlineSource),
    year1Lessons,
    year2Lessons,
    year3Lessons,
    year1DashboardIndex,
    skillCatalog,
    skillAssessmentProfiles,
    releaseManifest: candidateManifest
  });
  const taxonomyFailures = validatePracticeTaxonomy({
    releaseManifest: candidateManifest,
    taxonomy: practiceTaxonomy,
    year1Lessons,
    year2Lessons,
    year3Lessons
  });
  const failures = [...validation.failures, ...taxonomyFailures];
  if (failures.length) {
    throw new Error(`Candidate curriculum validation failed (${failures.length} issue(s)): ${failures.slice(0, 12).join(' ')}`);
  }

  const newline = String.fromCharCode(10);
  const files: Record<string, string> = {
    'content/curriculum/year-1-lessons.json': JSON.stringify(year1Lessons, null, 2) + newline,
    'content/curriculum/year-1-dashboard-index.json': JSON.stringify(year1DashboardIndex, null, 2) + newline,
    'content/curriculum/year-2-lessons.json': JSON.stringify(year2Lessons, null, 2) + newline,
    'content/curriculum/year-3-specialisation-lessons.json': JSON.stringify(year3Lessons, null, 2) + newline,
    'content/curriculum/release.json': JSON.stringify(candidateManifest, null, 2) + newline,
    'content/curriculum/skill-catalog.json': JSON.stringify(skillCatalog, null, 2) + newline,
    'content/curriculum/skill-assessment-profiles.json': JSON.stringify(skillAssessmentProfiles, null, 2) + newline,
    'content/curriculum/practice-taxonomy.json': JSON.stringify(practiceTaxonomy, null, 2) + newline
  };
  const bundle: CurriculumReleaseBundle = {
    schemaVersion: 2,
    kind: 'guitarlab-curriculum-release-candidate',
    baseContentSha256: baseSnapshot.sha256,
    baseReleaseId,
    candidateReleaseId,
    candidateVersion,
    summary,
    sourceRevisionIds: revisionIds,
    files
  };
  const canonical = await createCanonicalSnapshot(bundle);
  return {
    baseReleaseId,
    candidateReleaseId,
    candidateVersion,
    contentSha256: canonical.sha256,
    baseContentSha256: baseSnapshot.sha256,
    sourceRevisionIds: revisionIds,
    validationAdvisories: validation.qualityAdvisories,
    bundleJson: canonical.json
  };
}

function mapCandidate(row: Record<string, unknown>): CurriculumCmsReleaseCandidateSummary {
  let sourceRevisionIds: unknown;
  try {
    sourceRevisionIds = JSON.parse(String(row.sourceRevisionIdsJson)) as unknown;
  } catch {
    throw new Error('Curriculum CMS returned malformed release candidate revision metadata.');
  }
  if (!Array.isArray(sourceRevisionIds) || !sourceRevisionIds.every((id) => typeof id === 'string')) {
    throw new Error('Curriculum CMS returned malformed release candidate revision metadata.');
  }
  return {
    id: String(row.id),
    baseReleaseId: String(row.baseReleaseId),
    candidateReleaseId: String(row.candidateReleaseId),
    candidateVersion: String(row.candidateVersion),
    contentSha256: String(row.contentSha256),
    sourceRevisionIds,
    createdByEmail: String(row.createdByEmail),
    createdAt: Number(row.createdAt)
  };
}

export async function createCurriculumCmsReleaseCandidate(input: {
  database: D1Database;
  actor: { userId: string; email: string };
  summary: string;
}): Promise<CurriculumCmsReleaseCandidateSummary> {
  const actor = validateCmsActor(input.actor);
  const approved = await input.database.prepare(
    `SELECT d.id AS draftId, d.title AS draftTitle, r.id AS revisionId,
       r.revision_number AS revisionNumber, r.content_json AS contentJson,
       r.content_sha256 AS contentSha256, r.schema_version AS schemaVersion
     FROM curriculum_cms_drafts AS d
     INNER JOIN curriculum_cms_revisions AS r ON r.id = d.current_revision_id AND r.draft_id = d.id
     WHERE d.status = 'approved'
       AND EXISTS (
         SELECT 1 FROM curriculum_cms_workflow_events AS decision
         WHERE decision.draft_id = d.id AND decision.revision_id = r.id
           AND decision.event_type = 'approved'
           AND NOT EXISTS (
             SELECT 1 FROM curriculum_cms_workflow_events AS newer
             WHERE newer.revision_id = decision.revision_id
               AND (newer.created_at > decision.created_at
                 OR (newer.created_at = decision.created_at AND newer.rowid > decision.rowid))
           )
       )
     ORDER BY r.created_at ASC, r.rowid ASC`
  ).all<ApprovedCurriculumRevision>();
  const revisions = (approved.results ?? []).map((row) => ({
    draftId: String(row.draftId),
    draftTitle: String(row.draftTitle),
    revisionId: String(row.revisionId),
    revisionNumber: Number(row.revisionNumber),
    contentJson: String(row.contentJson),
    contentSha256: String(row.contentSha256),
    schemaVersion: Number(row.schemaVersion)
  }));
  const built = await buildCurriculumCmsReleaseCandidate(revisions, input.summary);
  const bundleGzip = await compressCurriculumReleaseBundle(built.bundleJson);
  if (bundleGzip.byteLength > 1_500_000) {
    throw new Error('The compressed release bundle exceeds the safe CMS storage limit. Split the candidate into smaller approved batches.');
  }
  const id = crypto.randomUUID();
  const now = Date.now();
  const auditId = crypto.randomUUID();
  const results = await input.database.batch([
    input.database.prepare(`INSERT INTO curriculum_cms_release_candidates
      (id,base_release_id,candidate_release_id,candidate_version,content_sha256,
       source_revision_ids_json,bundle_gzip,actor_user_id,actor_email_snapshot,created_at)
      VALUES (?,?,?,?,?,?,?,?,?,?)`)
      .bind(id, built.baseReleaseId, built.candidateReleaseId, built.candidateVersion,
        built.contentSha256, JSON.stringify(built.sourceRevisionIds), bundleGzip,
        actor.userId, actor.email, now),
    input.database.prepare(`INSERT INTO curriculum_cms_audit_events
      (id,actor_user_id,actor_email_snapshot,action,target_type,target_id,reason,metadata_json,created_at)
      SELECT ?,?,?,?,?,?,?,?,? WHERE EXISTS (
        SELECT 1 FROM curriculum_cms_release_candidates WHERE id=? AND content_sha256=?)`)
      .bind(auditId, actor.userId, actor.email, 'release.candidate_prepared',
        'curriculum_release_candidate', id, input.summary.trim(),
        JSON.stringify({ candidateReleaseId: built.candidateReleaseId, contentSha256: built.contentSha256,
          sourceRevisionIds: built.sourceRevisionIds, validationAdvisories: built.validationAdvisories }),
        now, id, built.contentSha256)
  ]);
  if (results.length !== 2 || results.some((result) => result.meta?.changes !== 1)) {
    throw new Error('The release candidate and its audit event could not be committed atomically.');
  }
  return {
    id,
    baseReleaseId: built.baseReleaseId,
    candidateReleaseId: built.candidateReleaseId,
    candidateVersion: built.candidateVersion,
    contentSha256: built.contentSha256,
    sourceRevisionIds: built.sourceRevisionIds,
    createdByEmail: actor.email,
    createdAt: now
  };
}

export async function listCurriculumCmsReleaseCandidates(
  database: D1Database,
  limit = 25
): Promise<CurriculumCmsReleaseCandidateSummary[]> {
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new RangeError('Release candidate page size must be between 1 and 100.');
  const result = await database.prepare(
    `SELECT id,base_release_id AS baseReleaseId,candidate_release_id AS candidateReleaseId,
       candidate_version AS candidateVersion,content_sha256 AS contentSha256,
       source_revision_ids_json AS sourceRevisionIdsJson,actor_email_snapshot AS createdByEmail,
       created_at AS createdAt
     FROM curriculum_cms_release_candidates ORDER BY created_at DESC,rowid DESC LIMIT ?`
  ).bind(limit).all<Record<string, unknown>>();
  return (result.results ?? []).map(mapCandidate);
}

export async function getCurriculumCmsReleaseCandidate(
  database: D1Database,
  id: string
): Promise<{ summary: CurriculumCmsReleaseCandidateSummary; bundleJson: string } | null> {
  const candidateId = id.trim();
  if (!candidateId || candidateId.length > 80) return null;
  const row = await database.prepare(
    `SELECT id,base_release_id AS baseReleaseId,candidate_release_id AS candidateReleaseId,
       candidate_version AS candidateVersion,content_sha256 AS contentSha256,
       source_revision_ids_json AS sourceRevisionIdsJson,actor_email_snapshot AS createdByEmail,
       created_at AS createdAt,bundle_gzip AS bundleGzip
     FROM curriculum_cms_release_candidates WHERE id=? LIMIT 1`
  ).bind(candidateId).first<Record<string, unknown>>();
  if (!row) return null;
  const bundleJson = await decompressCurriculumReleaseBundle(readBundleBuffer(row.bundleGzip));
  const snapshot = await createCanonicalSnapshot(JSON.parse(bundleJson) as unknown);
  if (snapshot.sha256 !== String(row.contentSha256)) throw new Error('Stored release candidate fingerprint verification failed.');
  return { summary: mapCandidate(row), bundleJson };
}
