import { describe, expect, it } from 'vitest';
import year1Outline from '../../../content/curriculum/year-1.json';
import year2Outline from '../../../content/curriculum/year-2.json';
import year3Outline from '../../../content/curriculum/year-3-specialisations.json';
import year1Lessons from '../../../content/curriculum/year-1-lessons.json';
import year2Lessons from '../../../content/curriculum/year-2-lessons.json';
import year3Lessons from '../../../content/curriculum/year-3-specialisation-lessons.json';
import year1DashboardIndex from '../../../content/curriculum/year-1-dashboard-index.json';
import skillCatalog from '../../../content/curriculum/skill-catalog.json';
import skillAssessmentProfiles from '../../../content/curriculum/skill-assessment-profiles.json';
import releaseManifest from '../../../content/curriculum/release.json';
import practiceTaxonomy from '../../../content/curriculum/practice-taxonomy.json';
import {
  validateCurriculum
} from './curriculum-validation.mjs';
import { validatePracticeTaxonomy } from './curriculum-validation-practice.mjs';

const curriculumInput = () => ({
  year1Outline: structuredClone(year1Outline),
  year2Outline: structuredClone(year2Outline),
  year3Outline: structuredClone(year3Outline),
  year1Lessons: structuredClone(year1Lessons),
  year2Lessons: structuredClone(year2Lessons),
  year3Lessons: structuredClone(year3Lessons),
  year1DashboardIndex: structuredClone(year1DashboardIndex),
  skillCatalog: structuredClone(skillCatalog),
  skillAssessmentProfiles: structuredClone(skillAssessmentProfiles),
  releaseManifest: structuredClone(releaseManifest)
});

const taxonomyInput = () => ({
  releaseManifest: structuredClone(releaseManifest),
  taxonomy: structuredClone(practiceTaxonomy),
  year1Lessons: structuredClone(year1Lessons),
  year2Lessons: structuredClone(year2Lessons),
  year3Lessons: structuredClone(year3Lessons)
});

describe('shared curriculum validation', () => {
  it('accepts the current complete canonical curriculum', () => {
    expect(validateCurriculum(curriculumInput()).failures).toEqual([]);
  });

  it('rejects duplicate stable lesson IDs', () => {
    const input = curriculumInput();
    input.year1Lessons.lessons[1].id = input.year1Lessons.lessons[0].id;

    expect(validateCurriculum(input).failures).toContain(
      'Year 1 lessons: duplicate lesson IDs'
    );
  });

  it('rejects a stale Year 1 dashboard index', () => {
    const input = curriculumInput();
    input.year1DashboardIndex.lessons[0].title = 'Stale title';

    expect(validateCurriculum(input).failures).toContain(
      'Year 1 dashboard index is stale; run npm run curriculum:index'
    );
  });
});

describe('shared practice-taxonomy validation', () => {
  it('accepts the current canonical taxonomy and lesson set', () => {
    expect(validatePracticeTaxonomy(taxonomyInput())).toEqual([]);
  });

  it('rejects source evidence that is not an exact authored excerpt', () => {
    const input = taxonomyInput();
    input.taxonomy.exerciseScopes[0].sourceEvidence = 'Invented evidence';

    expect(validatePracticeTaxonomy(input).some((issue) =>
      issue.includes('source evidence must be an exact excerpt')
    )).toBe(true);
  });
});
