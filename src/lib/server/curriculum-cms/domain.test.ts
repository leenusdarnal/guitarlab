import { describe, expect, it } from 'vitest';
import { canonicalizeCurriculumSnapshot, createCanonicalSnapshot, fingerprintCurriculumSnapshot, isCurriculumCmsRole, validateCmsActor, validateChangeSummary } from './domain';

describe('curriculum CMS domain', () => {
  it('sorts object keys recursively while preserving array order', () => {
    expect(canonicalizeCurriculumSnapshot({z:1,nested:{b:2,a:1},list:[2,1]}))
      .toBe('{"list":[2,1],"nested":{"a":1,"b":2},"z":1}');
  });
  it('fingerprints equivalent snapshots identically', async () => {
    const a=await createCanonicalSnapshot({title:'Intervals',id:'lesson-1'});
    const b=await createCanonicalSnapshot({id:'lesson-1',title:'Intervals'});
    expect(a.json).toBe(b.json); expect(a.sha256).toBe(b.sha256);
    expect(a.sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(await fingerprintCurriculumSnapshot(a.json)).toBe(a.sha256);
  });
  it('rejects circular and non-JSON-safe values', () => {
    const circular: Record<string,unknown>={}; circular.self=circular;
    expect(()=>canonicalizeCurriculumSnapshot(circular)).toThrow(/circular/);
    expect(()=>canonicalizeCurriculumSnapshot({score:Number.NaN})).toThrow(/non-finite/);
    expect(()=>canonicalizeCurriculumSnapshot({value:undefined})).toThrow(/JSON-safe/);
  });
  it('accepts only the declared CMS roles', () => {
    expect(isCurriculumCmsRole('super_admin')).toBe(true);
    expect(isCurriculumCmsRole('editor')).toBe(true);
    expect(isCurriculumCmsRole('instructor')).toBe(false);
  });
  it('normalizes and validates the server-derived actor', () => {
    expect(validateCmsActor({userId:' admin-1 ',email:'ADMIN@EXAMPLE.COM '}))
      .toEqual({userId:'admin-1',email:'admin@example.com'});
    expect(()=>validateCmsActor({userId:'',email:'admin@example.com'})).toThrow(/ID/);
    expect(()=>validateCmsActor({userId:'admin',email:'bad'})).toThrow(/email/);
  });
  it('requires bounded revision summaries', () => {
    expect(validateChangeSummary(' revise lesson ')).toBe('revise lesson');
    expect(()=>validateChangeSummary(' ')).toThrow(/summary/);
    expect(()=>validateChangeSummary('x'.repeat(2001))).toThrow(/summary/);
  });
});
