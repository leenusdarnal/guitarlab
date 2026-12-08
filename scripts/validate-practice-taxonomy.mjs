#!/usr/bin/env node
/**
 * Validate versioned authored exercise taxonomies against source lessons.
 * Run from repository root: node scripts/validate-practice-taxonomy.mjs
 */
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { validatePracticeTaxonomy } from "../src/lib/server/curriculum-validation-practice.mjs";
const root = process.cwd();
const readJson = async (path) => JSON.parse(await readFile(resolve(root, path), "utf8"));
const [releaseManifest, taxonomy, year1Lessons, year2Lessons, year3Lessons] = await Promise.all([
  readJson("content/curriculum/release.json"),
  readJson("content/curriculum/practice-taxonomy.json"),
  readJson("content/curriculum/year-1-lessons.json"),
  readJson("content/curriculum/year-2-lessons.json"),
  readJson("content/curriculum/year-3-specialisation-lessons.json")
]);
const failures = validatePracticeTaxonomy({ releaseManifest, taxonomy, year1Lessons, year2Lessons, year3Lessons });
if (failures.length) {
  console.error(`Practice taxonomy validation failed with ${failures.length} issue(s):`);
  for (const message of failures) console.error(`- ${message}`);
  process.exitCode = 1;
} else {
  console.log(`Practice taxonomy validation passed: ${taxonomy.exerciseScopes.length} current exercise scopes and ${(taxonomy.previousVersions ?? []).length} retained historical version(s).`);
}
