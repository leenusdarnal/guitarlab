#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = JSON.parse(await readFile('content/curriculum/year-1-lessons.json', 'utf8'));
const expectedWeeks = [5,6,8,9,10,12,13,14,18,19,21,22,24,25,27,28,29,30,31,32,33,34,35,36,38,39,40,41,42,43,44,46,47,48,49,50,51,52];
const affected = source.lessons.filter((lesson) => expectedWeeks.includes(lesson.week));
assert.equal(source.lessons.length, 52, 'Year 1 must keep all 52 lessons');
assert.deepEqual(affected.map((lesson) => lesson.week).sort((a,b) => a-b), expectedWeeks, 'The remediation week set must remain complete');
assert.equal(source.version, '1.0.5', 'Year 1 content version must be 1.0.5');

const genericObjective = 'Apply the target in a complete musical example, then identify and correct one specific note, timing, transition or form error.';
const genericCriteria = new Set([
'Intended notes are audible and controlled; pulse, subdivision, rests and bar changes remain clear and correctly placed.',
'Uses economical movement and only necessary pressure; pauses and resets if pain, numbness or tingling occurs.',
'Identifies one specific unclear note, timing error or transition and makes a targeted correction without being told exactly what to change.',
'Completes the musical application without step-by-step prompts and explains how the target skill contributes to the musical result.'
]);
const genericExerciseChecks = new Set([
'The learner states the target accurately, recalls the relevant reference information and identifies an observable success check before playing.',
'The learner completes the musical example with the intended sequence/form and audible target feature, maintains or recovers the pulse, and identifies one evidence-based correction.',
'The learner recalls the task without prompts, identifies a specific observation from the attempt and records one measurable next target.'
]);
const genericRetrieval = new Set([
'What exact note, chord, string/fret, subdivision or form detail must remain correct?',
'What did you listen for to judge the attempt?',
'What one correction will you test next?'
]);
const genericMistakes = new Set([
'Starting too quickly and losing note clarity, timing or the intended sequence.',
'Playing through an unclear note or missed transition without identifying its cause.',
'Changing several features at once, so the source of improvement is unclear.',
'Using unnecessary pressure or large movements.'
]);
for (const lesson of affected) {
  assert.notEqual(lesson.learningObjectives[2], genericObjective, 'Week ' + lesson.week + ': generic transfer objective remains');
  assert.equal(lesson.successCriteria.filter((item) => genericCriteria.has(item.criterion)).length, 0, 'Week ' + lesson.week + ': generic lesson criterion remains');
  assert.equal(lesson.exercises.filter((item) => genericExerciseChecks.has(item.successCriterion)).length, 0, 'Week ' + lesson.week + ': generic exercise check remains');
  assert.equal(lesson.retrievalPrompt.filter((prompt) => genericRetrieval.has(prompt)).length, 0, 'Week ' + lesson.week + ': generic retrieval prompt remains');
  assert.equal(lesson.commonMistakesAndCorrections.some((item) => genericMistakes.has(item.mistake)), false, 'Week ' + lesson.week + ': generic mistake remains');
  assert.equal(lesson.commonMistakesAndCorrections.some((item) => item.correction.startsWith('Reduce the tempo below ') || item.correction.startsWith('Stop at the next musical boundary, isolate the exact') || item.correction.startsWith('Keep the task constant and change one variable per attempt:') || item.correction.startsWith('Release excess tension, keep fingers close to the strings')), false, 'Week ' + lesson.week + ': generic correction remains');
}
const lessonIds = source.lessons.map((lesson) => lesson.id);
const exerciseIds = source.lessons.flatMap((lesson) => lesson.exercises.map((exercise) => exercise.id));
assert.equal(new Set(lessonIds).size, 52, 'Lesson IDs must remain unique');
assert.equal(new Set(exerciseIds).size, exerciseIds.length, 'Exercise IDs must remain unique');
assert.equal(new Set(affected.map((lesson) => lesson.learningObjectives[2])).size, 38, 'Each transfer objective must be lesson-specific');
assert.equal(new Set(affected.flatMap((lesson) => lesson.successCriteria.slice(-4).map((item) => item.criterion))).size, 152, 'All replacement criteria must be task-specific');
assert.equal(new Set(affected.flatMap((lesson) => lesson.retrievalPrompt.slice(0,3))).size, 114, 'All retrieval prompts must be task-specific');
assert.equal(new Set(affected.flatMap((lesson) => lesson.commonMistakesAndCorrections.map((item) => item.mistake))).size, 152, 'All correction entries must be task-specific');
console.log('Year 1 second-pass authoring validated: 38 lessons, stable IDs, 152 criteria, 114 retrieval prompts and 152 task-specific corrections.');
