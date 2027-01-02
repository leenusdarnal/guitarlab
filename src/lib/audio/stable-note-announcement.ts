import type { StableNoteUpdate } from './stable-note-tracker';

/**
 * Convert only stable note-state transitions into concise live-region copy.
 * Per-frame frequency, confidence and cents changes remain visual telemetry.
 */
export function describeStableNoteAnnouncement(
  update: Pick<StableNoteUpdate, 'event' | 'note'>
): string | null {
  switch (update.event) {
    case 'note-on':
      return update.note ? `Detected ${update.note.noteName}.` : null;
    case 'note-change':
      return update.note ? `Note changed to ${update.note.noteName}.` : null;
    case 'note-off':
      return 'No stable note is being detected.';
    default:
      return null;
  }
}
