import { describe, expect, it } from 'vitest';

const validatorUrl = new URL('./curriculum-validation.ts', import.meta.url).href;
const validators = await import(/* @vite-ignore */ validatorUrl).catch(() => null) as
  | {
      validateCurriculum?: unknown;
      validatePracticeTaxonomy?: unknown;
    }
  | null;

describe('shared curriculum validation API', () => {
  it('exports a pure curriculum validator for Node scripts and the Worker', () => {
    expect(validators).not.toBeNull();
    expect(typeof validators?.validateCurriculum).toBe('function');
  });

  it('exports a pure practice-taxonomy validator for Node scripts and the Worker', () => {
    expect(validators).not.toBeNull();
    expect(typeof validators?.validatePracticeTaxonomy).toBe('function');
  });
});
