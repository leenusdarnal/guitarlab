import { describe, expect, it } from 'vitest';
import { getLessonOpenChords, getStandardTuningVisualRows, QUARTER_NOTE_BEATS } from './visual-learning';

describe('visual learning lesson data', () => {
  it('uses standard tuning in visible string order from high E to low E', () => {
    const rows = getStandardTuningVisualRows();
    expect(rows).toEqual([
      { stringNumber: 1, pitch: 'E4' },
      { stringNumber: 2, pitch: 'B3' },
      { stringNumber: 3, pitch: 'G3' },
      { stringNumber: 4, pitch: 'D3' },
      { stringNumber: 5, pitch: 'A2' },
      { stringNumber: 6, pitch: 'E2' }
    ]);
    expect(rows.map((row) => row.stringNumber)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('shows four discrete quarter-note beats', () => {
    expect(QUARTER_NOTE_BEATS).toEqual([1, 2, 3, 4]);
  });
});


describe('lesson visual chord mapping', () => {
  it('uses the chord shapes named in the authored Year 1 lessons', () => {
    const ids = (lessonId: string) => getLessonOpenChords(lessonId).map((chord) => chord.id);
    expect(ids('y1-w03-lesson')).toEqual(['e-minor']);
    expect(ids('y1-w04-lesson')).toEqual(['e-minor', 'g-major']);
    expect(ids('y1-w05-lesson')).toEqual(['a-major', 'd-major', 'e-major']);
    expect(ids('y1-w06-lesson')).toEqual(['e-minor', 'g-major', 'd-major', 'a-major']);
    expect(ids('y1-w09-lesson')).toEqual(['c-major', 'a-minor', 'd-minor']);
    expect(ids('y1-w02-lesson')).toEqual([]);
  });
});
