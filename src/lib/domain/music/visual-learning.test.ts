import { describe, expect, it } from 'vitest';
import { getStandardTuningVisualRows, QUARTER_NOTE_BEATS } from './visual-learning';

describe('visual learning lesson data', () => {
  it('uses standard tuning in visible string order', () => {
    expect(getStandardTuningVisualRows()).toEqual([
      { stringNumber: 1, pitch: 'E4' },
      { stringNumber: 2, pitch: 'B3' },
      { stringNumber: 3, pitch: 'G3' },
      { stringNumber: 4, pitch: 'D3' },
      { stringNumber: 5, pitch: 'A2' },
      { stringNumber: 6, pitch: 'E2' }
    ]);
  });

  it('shows four discrete quarter-note beats', () => {
    expect(QUARTER_NOTE_BEATS).toEqual([1, 2, 3, 4]);
  });
});
