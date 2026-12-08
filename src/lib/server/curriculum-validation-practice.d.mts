export interface PracticeTaxonomyValidationInput {
  releaseManifest: unknown;
  taxonomy: unknown;
  year1Lessons: unknown;
  year2Lessons: unknown;
  year3Lessons: unknown;
}
export function validatePracticeTaxonomy(input: PracticeTaxonomyValidationInput): string[];
