const CMS_ROLES = ['super_admin','curriculum_admin','editor','instructor_reviewer','release_manager','read_only_auditor'] as const;
export type CurriculumCmsRole = (typeof CMS_ROLES)[number];
export interface CmsActor { userId: string; email: string }
export interface CanonicalSnapshot { json: string; sha256: string }
export function isCurriculumCmsRole(value: unknown): value is CurriculumCmsRole {
  return typeof value === 'string' && CMS_ROLES.includes(value as CurriculumCmsRole);
}
function normalize(value: unknown, seen: Set<object>): unknown {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return value;
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new TypeError('Curriculum snapshots cannot contain non-finite numbers.');
    return value;
  }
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
export function canonicalizeCurriculumSnapshot(value: unknown): string {
  return JSON.stringify(normalize(value,new Set()));
}
export async function fingerprintCurriculumSnapshot(json: string): Promise<string> {
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(json));
  return Array.from(new Uint8Array(digest),(byte)=>byte.toString(16).padStart(2,'0')).join('');
}
export async function createCanonicalSnapshot(value: unknown): Promise<CanonicalSnapshot> {
  const json=canonicalizeCurriculumSnapshot(value);
  return {json,sha256:await fingerprintCurriculumSnapshot(json)};
}
export function validateCmsActor(actor: CmsActor): CmsActor {
  const userId=actor.userId.trim(); const email=actor.email.trim().toLowerCase();
  if(!userId || userId.length>128) throw new TypeError('Authenticated CMS actor ID is invalid.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>320) throw new TypeError('Authenticated CMS actor email is invalid.');
  return {userId,email};
}
export function validateChangeSummary(summary: string): string {
  const value=summary.trim();
  if(!value || value.length>2000) throw new TypeError('Revision change summary must contain 1–2000 characters.');
  return value;
}
