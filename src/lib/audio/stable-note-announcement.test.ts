import { describe, expect, it } from 'vitest';
import type { StableNote } from './stable-note-tracker';
import { describeStableNoteAnnouncement } from './stable-note-announcement';

const a4: StableNote = {
  midiNote: 69,
  noteName: 'A4',
  frequencyHz: 440,
  confidence: 0.97
};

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
