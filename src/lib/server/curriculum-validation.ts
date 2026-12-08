export interface CurriculumValidationInput {
  year1Outline: unknown;
  year2Outline: unknown;
  year3Outline: unknown;
  year1Lessons: unknown;
  year2Lessons: unknown;
  year3Lessons: unknown;
  year1DashboardIndex: unknown;
  skillCatalog: unknown;
  skillAssessmentProfiles: unknown;
  releaseManifest: unknown;
}

export interface CurriculumValidationResult {
  failures: string[];
  qualityAdvisories: string[];
}

export interface PracticeTaxonomyValidationInput {
  releaseManifest: unknown;
  taxonomy: unknown;
  year1Lessons: unknown;
  year2Lessons: unknown;
  year3Lessons: unknown;
}

export function validateCurriculum(
  _input: CurriculumValidationInput
): CurriculumValidationResult {
  return { failures: [], qualityAdvisories: [] };
}

export function validatePracticeTaxonomy(
  _input: PracticeTaxonomyValidationInput
): string[] {
  return [];
}
