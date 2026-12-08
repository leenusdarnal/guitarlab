import lessonSchema from '../../../../content/curriculum/lesson.schema.json';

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
interface JsonSchema {
  type?: string | string[];
  required?: string[];
  properties?: Record<string, JsonSchema>;
  items?: JsonSchema;
  oneOf?: JsonSchema[];
  enum?: unknown[];
  minLength?: number;
  minItems?: number;
  uniqueItems?: boolean;
  minimum?: number;
  maximum?: number;
  exclusiveMinimum?: number;
  additionalProperties?: boolean | JsonSchema;
  $schema?: string;
  $id?: string;
  title?: string;
}

const LESSON_SCHEMA = lessonSchema as unknown as JsonSchema;
const SUPPORTED_SCHEMA_KEYS = new Set([
  'type', 'required', 'properties', 'items', 'oneOf', 'enum', 'minLength',
  'minItems', 'uniqueItems', 'minimum', 'maximum', 'exclusiveMinimum',
  'additionalProperties', '$schema', '$id', 'title'
]);

function assertSupportedSchema(schema: JsonSchema, path = '$schema'): void {
  for (const key of Object.keys(schema)) {
    if (!SUPPORTED_SCHEMA_KEYS.has(key)) throw new Error(`Unsupported lesson JSON Schema keyword: ${path}.${key}`);
  }
  for (const [key, child] of Object.entries(schema.properties ?? {})) assertSupportedSchema(child, `${path}.properties.${key}`);
  if (schema.items) assertSupportedSchema(schema.items, `${path}.items`);
  if (schema.additionalProperties && typeof schema.additionalProperties === 'object') assertSupportedSchema(schema.additionalProperties, `${path}.additionalProperties`);
  for (const [index, child] of (schema.oneOf ?? []).entries()) assertSupportedSchema(child, `${path}.oneOf[${index}]`);
}
assertSupportedSchema(LESSON_SCHEMA);

export const REQUIRED_LESSON_FIELDS = LESSON_SCHEMA.required ?? [];

function isJsonObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function matchesJsonType(value: unknown, type: string): boolean {
  switch (type) {
    case 'null': return value === null;
    case 'object': return isJsonObject(value);
    case 'array': return Array.isArray(value);
    case 'string': return typeof value === 'string';
    case 'boolean': return typeof value === 'boolean';
    case 'integer': return typeof value === 'number' && Number.isInteger(value);
    case 'number': return typeof value === 'number' && Number.isFinite(value);
    default: throw new Error(`Unsupported lesson JSON Schema type: ${type}`);
  }
}

function schemaErrors(value: unknown, schema: JsonSchema, path: string, issues: string[]): void {
  if (issues.length >= 100) return;
  if (schema.type) {
    const types = Array.isArray(schema.type) ? schema.type : [schema.type];
    if (!types.some((type) => matchesJsonType(value, type))) {
      issues.push(`${path}: expected ${types.join(' or ')}.`);
      return;
    }
  }
  if (schema.enum && !schema.enum.some((candidate) => JSON.stringify(candidate) === JSON.stringify(value))) {
    issues.push(`${path}: value is not one of the allowed values.`);
  }
  if (typeof value === 'string' && schema.minLength !== undefined && Array.from(value).length < schema.minLength) {
    issues.push(`${path}: must contain at least ${schema.minLength} character(s).`);
  }
  if (typeof value === 'number') {
    if (schema.minimum !== undefined && value < schema.minimum) issues.push(`${path}: must be at least ${schema.minimum}.`);
    if (schema.maximum !== undefined && value > schema.maximum) issues.push(`${path}: must be at most ${schema.maximum}.`);
    if (schema.exclusiveMinimum !== undefined && value <= schema.exclusiveMinimum) issues.push(`${path}: must be greater than ${schema.exclusiveMinimum}.`);
  }
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) issues.push(`${path}: must contain at least ${schema.minItems} item(s).`);
    if (schema.uniqueItems) {
      const canonical = value.map((item) => canonicalizeCurriculumSnapshot(item));
      if (new Set(canonical).size !== canonical.length) issues.push(`${path}: items must be unique.`);
    }
    if (schema.items) value.forEach((item, index) => schemaErrors(item, schema.items!, `${path}[${index}]`, issues));
  }
  if (isJsonObject(value)) {
    for (const field of schema.required ?? []) {
      if (!Object.prototype.hasOwnProperty.call(value, field)) issues.push(`${path}.${field}: is required.`);
    }
    const properties = schema.properties ?? {};
    for (const [field, childSchema] of Object.entries(properties)) {
      if (Object.prototype.hasOwnProperty.call(value, field)) schemaErrors(value[field], childSchema, `${path}.${field}`, issues);
    }
    for (const [field, fieldValue] of Object.entries(value)) {
      if (Object.prototype.hasOwnProperty.call(properties, field)) continue;
      if (schema.additionalProperties === false) issues.push(`${path}.${field}: additional property is not allowed.`);
      else if (schema.additionalProperties && typeof schema.additionalProperties === 'object') {
        schemaErrors(fieldValue, schema.additionalProperties, `${path}.${field}`, issues);
      }
    }
  }
  if (schema.oneOf) {
    const matches = schema.oneOf.filter((candidate) => {
      const branchIssues: string[] = [];
      schemaErrors(value, candidate, path, branchIssues);
      return branchIssues.length === 0;
    }).length;
    if (matches !== 1) issues.push(`${path}: must match exactly one allowed schema.`);
  }
}

export function validateLessonDraft(value: unknown): string[] {
  if (!isJsonObject(value)) return ['$: lesson content must be a JSON object.'];
  const issues: string[] = [];
  schemaErrors(value, LESSON_SCHEMA, '$', issues);
  if (issues.length >= 100) issues.push('Additional validation errors omitted.');
  return issues;
}

export interface CurriculumRevisionDiffEntry {
  path: string;
  kind: 'added' | 'removed' | 'changed';
  before: string;
  after: string;
}
export interface CurriculumRevisionDiff {
  changes: CurriculumRevisionDiffEntry[];
  truncated: boolean;
}
const MAX_REVISION_DIFF_ENTRIES = 200;
function displayDiffValue(value: unknown): string {
  if (value === undefined) return '(not present)';
  const serialized = JSON.stringify(value, null, 2) ?? String(value);
  return serialized.length > 500 ? `${serialized.slice(0, 497)}…` : serialized;
}
export function diffCurriculumSnapshots(before: unknown, after: unknown): CurriculumRevisionDiff {
  const changes: CurriculumRevisionDiffEntry[] = [];
  let truncated = false;
  const add = (entry: CurriculumRevisionDiffEntry) => {
    if (changes.length >= MAX_REVISION_DIFF_ENTRIES) { truncated = true; return; }
    changes.push(entry);
  };
  const visit = (left: unknown, right: unknown, path: string): void => {
    if (canonicalizeCurriculumSnapshot(left) === canonicalizeCurriculumSnapshot(right)) return;
    if (isJsonObject(left) && isJsonObject(right)) {
      const keys = [...new Set([...Object.keys(left), ...Object.keys(right)])].sort();
      for (const key of keys) {
        const hasLeft = Object.prototype.hasOwnProperty.call(left, key);
        const hasRight = Object.prototype.hasOwnProperty.call(right, key);
        const childPath = `${path}.${key.replaceAll('.', '\\.').replaceAll('\\\\', '\\\\\\\\')}`;
        if (!hasLeft) add({ path: childPath, kind: 'added', before: displayDiffValue(undefined), after: displayDiffValue(right[key]) });
        else if (!hasRight) add({ path: childPath, kind: 'removed', before: displayDiffValue(left[key]), after: displayDiffValue(undefined) });
        else visit(left[key], right[key], childPath);
        if (truncated) return;
      }
      return;
    }
    add({ path, kind: 'changed', before: displayDiffValue(left), after: displayDiffValue(right) });
  };
  visit(before, after, '$');
  return { changes, truncated };
}
