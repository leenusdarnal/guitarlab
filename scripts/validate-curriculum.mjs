#!/usr/bin/env node
/**
 * Dependency-free integrity checks for GuitarLab's authored curriculum.
 * Run from repository root: node scripts/validate-curriculum.mjs
 */
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { validateCurriculum } from "../src/lib/server/curriculum-validation.mjs";
const root = process.cwd();
const readJson = async (path) => JSON.parse(await readFile(resolve(root, path), "utf8"));
const [
  year1Outline, year2Outline, year3Outline, year1Lessons, year2Lessons,
  year3Lessons, year1DashboardIndex, skillCatalog, skillAssessmentProfiles, releaseManifest
] = await Promise.all([
  readJson("content/curriculum/year-1.json"),
  readJson("content/curriculum/year-2.json"),
  readJson("content/curriculum/year-3-specialisations.json"),
  readJson("content/curriculum/year-1-lessons.json"),
  readJson("content/curriculum/year-2-lessons.json"),
  readJson("content/curriculum/year-3-specialisation-lessons.json"),
  readJson("content/curriculum/year-1-dashboard-index.json"),
  readJson("content/curriculum/skill-catalog.json"),
  readJson("content/curriculum/skill-assessment-profiles.json"),
  readJson("content/curriculum/release.json")
]);
const { failures, qualityAdvisories } = validateCurriculum({
  year1Outline, year2Outline, year3Outline, year1Lessons, year2Lessons,
  year3Lessons, year1DashboardIndex, skillCatalog, skillAssessmentProfiles, releaseManifest
});
if (failures.length) {
  console.error(`Curriculum validation failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log("Curriculum validation passed: 52 Year 1 + 52 Year 2 + 48 Year 3 lessons.");
}
if (qualityAdvisories.length) {
  console.warn("Curriculum quality advisory (non-blocking):");
  for (const advisory of qualityAdvisories) console.warn(`- ${advisory}`);
  console.warn("These signals require human review; they do not fail curriculum validation.");
}
