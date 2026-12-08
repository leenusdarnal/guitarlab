import { describe, expect, it } from 'vitest';

const curriculumValidatorUrl = new URL('./curriculum-validation.mjs', import.meta.url).href;
const practiceValidatorUrl = new URL('./curriculum-validation-practice.mjs', import.meta.url).href;
const curriculumValidators = await import(/* @vite-ignore */ curriculumValidatorUrl).catch(() => null) as
  | { validateCurriculum?: unknown }
  | null;
const practiceValidators = await import(/* @vite-ignore */ practiceValidatorUrl).catch(() => null) as
  | { validatePracticeTaxonomy?: unknown }
  | null;

describe('shared curriculum validation API', () => {
  it('exports a pure curriculum validator for Node scripts and the Worker', () => {
    expect(curriculumValidators).not.toBeNull();
    expect(typeof curriculumValidators?.validateCurriculum).toBe('function');
  });

  it('exports a pure practice-taxonomy validator for Node scripts and the Worker', () => {
    expect(practiceValidators).not.toBeNull();
    expect(typeof practiceValidators?.validatePracticeTaxonomy).toBe('function');
  });
});
