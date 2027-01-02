import { STANDARD_GUITAR_TUNING } from './fretboard';
import { OPEN_CHORDS } from './chords';
import type { ChordDefinition } from './chords';

const OPEN_STRING_PITCHES: Readonly<Record<number, string>> = {
  6: 'E2',
  5: 'A2',
  4: 'D3',
  3: 'G3',
  2: 'B3',
  1: 'E4'
};

/** Standard-tuning rows in visual order, without duplicating fretboard pitch data. */
export function getStandardTuningVisualRows() {
  return [...STANDARD_GUITAR_TUNING.strings]
    .sort((left, right) => left.stringNumber - right.stringNumber)
    .map((string) => ({
      stringNumber: string.stringNumber,
      pitch: OPEN_STRING_PITCHES[string.stringNumber]
    }));
}

/** Four quarter-note events used by the Year 1 Week 1 rhythm visual. */
export const QUARTER_NOTE_BEATS = [1, 2, 3, 4] as const;


/** Curriculum lesson IDs mapped to the authored open-position chord examples. */
export const LESSON_OPEN_CHORD_IDS: Readonly<Record<string, readonly string[]>> = {
  'y1-w03-lesson': ['e-minor'],
  'y1-w04-lesson': ['e-minor', 'g-major'],
  'y1-w05-lesson': ['a-major', 'd-major', 'e-major'],
  'y1-w06-lesson': ['e-minor', 'g-major', 'd-major', 'a-major'],
  'y1-w09-lesson': ['c-major', 'a-minor', 'd-minor']
};

const OPEN_CHORDS_BY_ID = new Map(OPEN_CHORDS.map((chord) => [chord.id, chord]));

/** Reuse validated chord definitions for the exact shapes named in each Year 1 lesson. */
export function getLessonOpenChords(lessonId: string): readonly ChordDefinition[] {
  const chordIds = LESSON_OPEN_CHORD_IDS[lessonId] ?? [];
  return chordIds
    .map((chordId) => OPEN_CHORDS_BY_ID.get(chordId))
    .filter((chord): chord is ChordDefinition => chord !== undefined);
}
