const CMS_ROLES = ['super_admin','curriculum_admin','editor','instructor_reviewer','release_manager','read_only_auditor'] as const;
export type CurriculumCmsRole = (typeof CMS_ROLES)[number];
export interface CmsActor { userId: string; email: string }
export interface CanonicalSnapshot { json: string; sha256: string }
export function isCurriculumCmsRole(value: unknown): value is CurriculumCmsRole {
  return typeof value === 'string' && CMS_ROLES.includes(value as CurriculumCmsRole);
}
function normalize(value: unknown, seen: Set<object>): unknown {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return value;
  if (typeof value === 'number') { if (!Number.isFinite(value)) throw new TypeError('Curriculum snapshots cannot contain non-finite numbers.'); return value; }
  if (Array.isArray(value)) {
    if (seen.has(value)) throw new TypeError('Curriculum snapshots cannot contain circular references.');
    seen.add(value); const result=value.map((item)=>normalize(item,seen)); seen.delete(value); return result;
  }
  if (typeof value === 'object') {
    const record=value as Record<string,unknown>;
    if (seen.has(record)) throw new TypeError('Curriculum snapshots cannot contain circular references.');
    seen.add(record); const result:Record<string,unknown>={};
    for(const key of Object.keys(record).sort()) {
      const item=record[key];
      if(item===undefined || typeof item==='function' || typeof item==='symbol' || typeof item==='bigint') throw new TypeError('Curriculum snapshot contains a non-JSON-safe field.');
      result[key]=normalize(item,seen);
    }
    seen.delete(record); return result;
  }
  throw new TypeError('Curriculum snapshots must contain only JSON-compatible values.');
}
export function canonicalizeCurriculumSnapshot(value: unknown): string { return JSON.stringify(normalize(value,new Set())); }
export async function fingerprintCurriculumSnapshot(json: string): Promise<string> {
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(json));
  return Array.from(new Uint8Array(digest),(byte)=>byte.toString(16).padStart(2,'0')).join('');
}
export async function createCanonicalSnapshot(value: unknown): Promise<CanonicalSnapshot> {
  const json=canonicalizeCurriculumSnapshot(value); return {json,sha256:await fingerprintCurriculumSnapshot(json)};
}
export function validateCmsActor(actor: CmsActor): CmsActor {
  const userId=actor.userId.trim(); const email=actor.email.trim().toLowerCase();
  if(!userId || userId.length>128) throw new TypeError('Authenticated CMS actor ID is invalid.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>320) throw new TypeError('Authenticated CMS actor email is invalid.');
  return {userId,email};
}
export function validateChangeSummary(summary: string): string {
  const value=summary.trim(); if(!value || value.length>2000) throw new TypeError('Revision change summary must contain 1–2000 characters.');
  return value;
}
export const REQUIRED_LESSON_FIELDS = [
  'id','curriculumId','curriculumWeekId','week','route','title','focus','estimatedMinutes',
  'learningObjectives','prerequisites','explanation','demonstrationOrReference','lessonBlocks',
  'exercises','musicalApplication','successCriteria','commonMistakesAndCorrections',
  'accessibleAlternative','retrievalPrompt','nextReviewSuggestion','practiceOptions',
  'instructorNotes','checkpoint','skillIds','workedExamples'
] as const;
export function validateLessonDraft(value: unknown): string[] {
  if(!value || typeof value!=='object' || Array.isArray(value)) return ['Lesson content must be a JSON object.'];
  const lesson=value as Record<string,unknown>;
  const issues=REQUIRED_LESSON_FIELDS.filter((field)=>!(field in lesson)).map((field)=>`Missing required field: ${field}`);
  for(const field of ['id','curriculumId','curriculumWeekId','route','title','focus','checkpoint','accessibleAlternative']) {
    if(typeof lesson[field]!=='string' || !(lesson[field] as string).trim()) issues.push(`Expected a non-empty string for ${field}.`);
  }
  if(!Number.isInteger(lesson.week) || Number(lesson.week)<1 || Number(lesson.week)>52) issues.push('week must be an integer from 1 to 52.');
  if(!Number.isInteger(lesson.estimatedMinutes) || Number(lesson.estimatedMinutes)<1 || Number(lesson.estimatedMinutes)>180) issues.push('estimatedMinutes must be an integer from 1 to 180.');
  const minimums:Record<string,number>={learningObjectives:2,lessonBlocks:4,exercises:3,successCriteria:3,commonMistakesAndCorrections:1,retrievalPrompt:2,skillIds:1,workedExamples:1};
  for(const [field,min] of Object.entries(minimums)) if(!Array.isArray(lesson[field]) || (lesson[field] as unknown[]).length<min) issues.push(`${field} must be an array with at least ${min} item(s).`);
  if(!Array.isArray(lesson.prerequisites)) issues.push('prerequisites must be an array.');
  return issues;
}
