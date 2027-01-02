import { STANDARD_GUITAR_TUNING } from './fretboard';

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
