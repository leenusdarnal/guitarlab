import { describe, expect, it } from 'vitest';
import type { PitchEstimate } from './pitch-estimator';
import type { StableNote } from './stable-note-tracker';
import { StableNoteTracker } from './stable-note-tracker';
import { describeStableNoteAnnouncement } from './stable-note-announcement';

const a4: StableNote = {
  midiNote: 69,
  noteName: 'A4',
  frequencyHz: 440,
  confidence: 0.97
};

function detected(frequencyHz: number, confidence = 0.97): PitchEstimate {
  return { status: 'detected', frequencyHz, confidence, rms: 0.2 };
}

const silence: PitchEstimate = { status: 'silence', confidence: 0, rms: 0 };

describe('stable note live-region announcements', () => {
  it('does not announce candidates or per-frame updates to an active note', () => {
    expect(
      describeStableNoteAnnouncement({ event: null, note: null })
    ).toBeNull();

    expect(
      describeStableNoteAnnouncement({ event: null, note: a4 })
    ).toBeNull();
  });

  it('announces a note only after the tracker confirms note-on', () => {
    expect(
      describeStableNoteAnnouncement({ event: 'note-on', note: a4 })
    ).toBe('Detected A4.');
  });

  it('announces a confirmed note change succinctly', () => {
    const aSharp4: StableNote = {
      ...a4,
      midiNote: 70,
      noteName: 'A♯4',
      frequencyHz: 466.16
    };

    expect(
      describeStableNoteAnnouncement({
        event: 'note-change',
        note: aSharp4
      })
    ).toBe('Note changed to A♯4.');
  });

  it('announces note release once when the stable note is lost', () => {
    expect(
      describeStableNoteAnnouncement({ event: 'note-off', note: null })
    ).toBe('No stable note is being detected.');
  });

  it('fails closed for malformed note-on and note-change events', () => {
    expect(
      describeStableNoteAnnouncement({ event: 'note-on', note: null })
    ).toBeNull();
    expect(
      describeStableNoteAnnouncement({ event: 'note-change', note: null })
    ).toBeNull();
  });
});

describe('stable note tracker announcement integration', () => {
  it('announces only confirmed note transitions, not candidates or sustained frames', () => {
    const tracker = new StableNoteTracker({
      confirmationFrames: 3,
      releaseFrames: 2
    });
    const announce = (estimate: PitchEstimate, timestampMs: number) =>
      describeStableNoteAnnouncement(tracker.update(estimate, timestampMs));

    expect(announce(detected(440), 0)).toBeNull();
    expect(announce(detected(440), 30)).toBeNull();
    expect(announce(detected(440), 60)).toBe('Detected A4.');

    // Frequency smoothing continues, but a sustained note creates no chatter.
    expect(announce(detected(441), 90)).toBeNull();

    // A different pitch must pass the tracker's confirmation threshold.
    expect(announce(detected(466.16), 120)).toBeNull();
    expect(announce(detected(466.16), 150)).toBeNull();
    expect(announce(detected(466.16), 180)).toBe('Note changed to A♯4.');

    // The stable note remains until the release threshold is reached.
    expect(announce(silence, 210)).toBeNull();
    expect(announce(silence, 240)).toBe('No stable note is being detected.');
  });
});
