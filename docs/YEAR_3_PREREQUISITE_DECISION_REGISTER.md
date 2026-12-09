# Year 3 prerequisite decision register

**Status:** Candidate review register only; no new prerequisites are approved or enforced.
**Baseline:** `curriculum-v1.0.17`, PR #304 merged at `0321e747bc22167e6afd7024eb0cff6eb7de3f59`.
**Scope:** 48 Year 3 specialist lessons across four 12-week routes.

## Decision rules

- The lesson contract defines `prerequisites` as lesson IDs. An empty array means no hard gate; it does not prove the learner has no useful prior knowledge.
- A lesson earlier in the sequence is not automatically a prerequisite. Use a hard dependency only where the later lesson cannot reasonably be attempted without the earlier learning.
- A candidate below is generated only because it shares one or more mapped skill IDs with the current lesson. Shared mapping is a review hint, not proof of dependency.
- Recommended refreshers must remain non-blocking. The Year 3 route-readiness diagnostic is formative and must not use previous learner history or block access.
- All candidate links require instructor review. This register does not change any `prerequisites` arrays or learner progress.

## Route-by-route decisions

### rock-blues · Week 01 — Technique reset
- Lesson ID: `y3-rock-blues-w01-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `instrument.tuning`, `instrument.posture`
- Existing refresh guidance: Core rhythm, clean fretting and basic chord/scale awareness as relevant to the selected specialisation.
- Candidate review references (not approved prerequisites):
  - `y1-w01-lesson` — Meet your guitar; shared mapping: `instrument.tuning`, `instrument.posture`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 02 — Pentatonic across neck
- Lesson ID: `y3-rock-blues-w02-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `lead.major-scale`, `lead.pentatonic`
- Existing refresh guidance: Core rhythm, clean fretting and basic chord/scale awareness as relevant to the selected specialisation.
- Candidate review references (not approved prerequisites):
  - `y2-w44-lesson` — Jazz blues; shared mapping: `lead.pentatonic`
  - `y2-w21-lesson` — Blues turnaround; shared mapping: `lead.pentatonic`
  - `y2-w20-lesson` — Bends and vibrato; shared mapping: `lead.pentatonic`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 03 — Bends to pitch
- Lesson ID: `y3-rock-blues-w03-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `lead.pentatonic`, `lead.phrasing`, `technique.bends`
- Existing refresh guidance: Core rhythm, clean fretting and basic chord/scale awareness as relevant to the selected specialisation.
- Candidate review references (not approved prerequisites):
  - `y3-rock-blues-w02-lesson` — Pentatonic across neck; shared mapping: `lead.pentatonic`
  - `y2-w49-lesson` — Arrangement, dynamics and style comparison; shared mapping: `lead.phrasing`
  - `y2-w48-lesson` — Write a solo chorus; shared mapping: `lead.phrasing`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 04 — Legato control
- Lesson ID: `y3-rock-blues-w04-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `technique.alternate-picking`, `technique.string-crossing`, `technique.legato`
- Existing refresh guidance: Core rhythm, clean fretting and basic chord/scale awareness as relevant to the selected specialisation.
- Candidate review references (not approved prerequisites):
  - `y1-w31-lesson` — Hammer-ons and pull-offs; shared mapping: `technique.alternate-picking`, `technique.string-crossing`, `technique.legato`
  - `y1-w15-lesson` — Pick control and clean tone; shared mapping: `technique.alternate-picking`, `technique.string-crossing`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 05 — Blues shuffle arrangement
- Lesson ID: `y3-rock-blues-w05-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `rhythm.pulse`, `rhythm.subdivision`, `rhythm.strumming`, `rhythm.muting`, `arrangement.song-form`
- Existing refresh guidance: Use a comfortable guitar setup and standard tuning. Retrieve A minor pentatonic notes A–C–D–E–G, the neighbouring box connection, target-pitch bends and controlled legato from the previous Rock & Blues lessons.
- Candidate review references (not approved prerequisites):
  - `y2-w49-lesson` — Arrangement, dynamics and style comparison; shared mapping: `arrangement.song-form`
  - `y2-w48-lesson` — Write a solo chorus; shared mapping: `arrangement.song-form`
  - `y2-w43-lesson` — Jazz melody phrasing; shared mapping: `arrangement.song-form`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 06 — Quarter review: lead tone
- Lesson ID: `y3-rock-blues-w06-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `lead.pentatonic`, `lead.phrasing`, `technique.bends`, `technique.legato`, `technique.alternate-picking`, `rhythm.pulse`, `performance.recording`, `performance.recovery`
- Existing refresh guidance: Use a comfortable guitar setup and standard tuning. Retrieve A minor pentatonic notes A–C–D–E–G, the neighbouring box connection, target-pitch bends and controlled legato from the previous Rock & Blues lessons.
- Candidate review references (not approved prerequisites):
  - `y3-rock-blues-w05-lesson` — Blues shuffle arrangement; shared mapping: `rhythm.pulse`
  - `y3-rock-blues-w04-lesson` — Legato control; shared mapping: `technique.alternate-picking`, `technique.legato`
  - `y3-rock-blues-w03-lesson` — Bends to pitch; shared mapping: `lead.pentatonic`, `lead.phrasing`, `technique.bends`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 07 — Chord-tone soloing
- Lesson ID: `y3-rock-blues-w07-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.seventh-chords`, `harmony.voice-leading`, `lead.phrasing`, `lead.pentatonic`
- Existing refresh guidance: Use a comfortable guitar setup and standard tuning. Retrieve A minor pentatonic notes A–C–D–E–G, the neighbouring box connection, target-pitch bends and controlled legato from the previous Rock & Blues lessons.
- Candidate review references (not approved prerequisites):
  - `y3-rock-blues-w06-lesson` — Quarter review: lead tone; shared mapping: `lead.pentatonic`, `lead.phrasing`
  - `y3-rock-blues-w03-lesson` — Bends to pitch; shared mapping: `lead.pentatonic`, `lead.phrasing`
  - `y3-rock-blues-w02-lesson` — Pentatonic across neck; shared mapping: `lead.pentatonic`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 08 — Riff construction
- Lesson ID: `y3-rock-blues-w08-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `lead.phrasing`, `lead.pentatonic`, `rhythm.muting`, `rhythm.pulse`, `arrangement.song-form`
- Existing refresh guidance: Use a comfortable guitar setup and standard tuning. Retrieve A minor pentatonic notes A–C–D–E–G, the neighbouring box connection, target-pitch bends and controlled legato from the previous Rock & Blues lessons.
- Candidate review references (not approved prerequisites):
  - `y3-rock-blues-w07-lesson` — Chord-tone soloing; shared mapping: `lead.phrasing`, `lead.pentatonic`
  - `y3-rock-blues-w06-lesson` — Quarter review: lead tone; shared mapping: `lead.pentatonic`, `lead.phrasing`, `rhythm.pulse`
  - `y3-rock-blues-w05-lesson` — Blues shuffle arrangement; shared mapping: `rhythm.pulse`, `rhythm.muting`, `arrangement.song-form`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 09 — Modal colour
- Lesson ID: `y3-rock-blues-w09-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `lead.major-scale`, `lead.pentatonic`, `harmony.seventh-chords`, `lead.phrasing`
- Existing refresh guidance: Use a comfortable guitar setup and standard tuning. Retrieve A minor pentatonic notes A–C–D–E–G, the neighbouring box connection, target-pitch bends and controlled legato from the previous Rock & Blues lessons.
- Candidate review references (not approved prerequisites):
  - `y3-rock-blues-w08-lesson` — Riff construction; shared mapping: `lead.phrasing`, `lead.pentatonic`
  - `y3-rock-blues-w07-lesson` — Chord-tone soloing; shared mapping: `harmony.seventh-chords`, `lead.phrasing`, `lead.pentatonic`
  - `y3-rock-blues-w06-lesson` — Quarter review: lead tone; shared mapping: `lead.pentatonic`, `lead.phrasing`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 10 — Phrasing and silence
- Lesson ID: `y3-rock-blues-w10-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `lead.phrasing`, `rhythm.muting`, `rhythm.pulse`, `ear.rhythm`
- Existing refresh guidance: Use a comfortable guitar setup and standard tuning. Retrieve A minor pentatonic notes A–C–D–E–G, the neighbouring box connection, target-pitch bends and controlled legato from the previous Rock & Blues lessons.
- Candidate review references (not approved prerequisites):
  - `y3-rock-blues-w09-lesson` — Modal colour; shared mapping: `lead.phrasing`
  - `y3-rock-blues-w08-lesson` — Riff construction; shared mapping: `lead.phrasing`, `rhythm.muting`, `rhythm.pulse`
  - `y3-rock-blues-w07-lesson` — Chord-tone soloing; shared mapping: `lead.phrasing`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 11 — Performance arrangement
- Lesson ID: `y3-rock-blues-w11-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `arrangement.song-form`, `repertoire.song-learning`, `performance.recording`, `performance.recovery`
- Existing refresh guidance: Use a comfortable guitar setup and standard tuning. Retrieve A minor pentatonic notes A–C–D–E–G, the neighbouring box connection, target-pitch bends and controlled legato from the previous Rock & Blues lessons.
- Candidate review references (not approved prerequisites):
  - `y3-rock-blues-w08-lesson` — Riff construction; shared mapping: `arrangement.song-form`
  - `y3-rock-blues-w06-lesson` — Quarter review: lead tone; shared mapping: `performance.recording`, `performance.recovery`
  - `y3-rock-blues-w05-lesson` — Blues shuffle arrangement; shared mapping: `arrangement.song-form`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### rock-blues · Week 12 — Path capstone
- Lesson ID: `y3-rock-blues-w12-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `arrangement.song-form`, `repertoire.song-learning`, `performance.recording`, `performance.recovery`, `lead.phrasing`, `lead.pentatonic`, `rhythm.pulse`, `harmony.seventh-chords`, `technique.bends`, `technique.legato`
- Existing refresh guidance: Use a comfortable guitar setup and standard tuning. Retrieve A minor pentatonic notes A–C–D–E–G, the neighbouring box connection, target-pitch bends and controlled legato from the previous Rock & Blues lessons.
- Candidate review references (not approved prerequisites):
  - `y3-rock-blues-w11-lesson` — Performance arrangement; shared mapping: `arrangement.song-form`, `repertoire.song-learning`, `performance.recording`, `performance.recovery`
  - `y3-rock-blues-w10-lesson` — Phrasing and silence; shared mapping: `lead.phrasing`, `rhythm.pulse`
  - `y3-rock-blues-w09-lesson` — Modal colour; shared mapping: `lead.pentatonic`, `harmony.seventh-chords`, `lead.phrasing`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 01 — Right-hand independence
- Lesson ID: `y3-fingerstyle-acoustic-w01-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `fingerstyle.thumb-independence`, `fingerstyle.patterns`, `instrument.posture`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y2-w25-lesson` — Fingerstyle melody balance; shared mapping: `fingerstyle.thumb-independence`, `fingerstyle.patterns`
  - `y2-w24-lesson` — Fingerstyle pattern changes; shared mapping: `fingerstyle.thumb-independence`, `fingerstyle.patterns`
  - `y2-w23-lesson` — Fingerstyle bass independence; shared mapping: `fingerstyle.thumb-independence`, `fingerstyle.patterns`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 02 — Arpeggio consistency
- Lesson ID: `y3-fingerstyle-acoustic-w02-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `fingerstyle.patterns`, `fingerstyle.thumb-independence`, `rhythm.pulse`, `rhythm.subdivision`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w01-lesson` — Right-hand independence; shared mapping: `fingerstyle.thumb-independence`, `fingerstyle.patterns`
  - `y2-w42-lesson` — Bossa nova foundation; shared mapping: `rhythm.pulse`, `rhythm.subdivision`
  - `y2-w40-lesson` — Jazz swing comping; shared mapping: `rhythm.pulse`, `rhythm.subdivision`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 03 — Alternating bass
- Lesson ID: `y3-fingerstyle-acoustic-w03-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `fingerstyle.thumb-independence`, `fingerstyle.patterns`, `rhythm.pulse`, `rhythm.muting`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w02-lesson` — Arpeggio consistency; shared mapping: `fingerstyle.patterns`, `fingerstyle.thumb-independence`, `rhythm.pulse`
  - `y3-fingerstyle-acoustic-w01-lesson` — Right-hand independence; shared mapping: `fingerstyle.thumb-independence`, `fingerstyle.patterns`
  - `y2-w42-lesson` — Bossa nova foundation; shared mapping: `rhythm.pulse`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 04 — Chord melody basics
- Lesson ID: `y3-fingerstyle-acoustic-w04-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.open-chords`, `harmony.voice-leading`, `fingerstyle.patterns`, `lead.phrasing`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w03-lesson` — Alternating bass; shared mapping: `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w02-lesson` — Arpeggio consistency; shared mapping: `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w01-lesson` — Right-hand independence; shared mapping: `fingerstyle.patterns`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 05 — Sus and add9 colour
- Lesson ID: `y3-fingerstyle-acoustic-w05-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.open-chords`, `harmony.triads`, `harmony.voice-leading`, `fingerstyle.patterns`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w04-lesson` — Chord melody basics; shared mapping: `harmony.open-chords`, `harmony.voice-leading`, `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w03-lesson` — Alternating bass; shared mapping: `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w02-lesson` — Arpeggio consistency; shared mapping: `fingerstyle.patterns`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 06 — Quarter review: acoustic tone
- Lesson ID: `y3-fingerstyle-acoustic-w06-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `performance.recording`, `performance.recovery`, `repertoire.song-learning`, `fingerstyle.patterns`, `fingerstyle.thumb-independence`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w05-lesson` — Sus and add9 colour; shared mapping: `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w04-lesson` — Chord melody basics; shared mapping: `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w03-lesson` — Alternating bass; shared mapping: `fingerstyle.thumb-independence`, `fingerstyle.patterns`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 07 — Percussive accompaniment
- Lesson ID: `y3-fingerstyle-acoustic-w07-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `rhythm.pulse`, `rhythm.subdivision`, `rhythm.muting`, `rhythm.strumming`, `fingerstyle.patterns`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w06-lesson` — Quarter review: acoustic tone; shared mapping: `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w05-lesson` — Sus and add9 colour; shared mapping: `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w04-lesson` — Chord melody basics; shared mapping: `fingerstyle.patterns`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 08 — Moving bass lines
- Lesson ID: `y3-fingerstyle-acoustic-w08-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `fingerstyle.thumb-independence`, `fingerstyle.patterns`, `harmony.voice-leading`, `harmony.transitions`, `rhythm.pulse`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w07-lesson` — Percussive accompaniment; shared mapping: `rhythm.pulse`, `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w06-lesson` — Quarter review: acoustic tone; shared mapping: `fingerstyle.patterns`, `fingerstyle.thumb-independence`
  - `y3-fingerstyle-acoustic-w05-lesson` — Sus and add9 colour; shared mapping: `harmony.voice-leading`, `fingerstyle.patterns`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 09 — Arrange a melody
- Lesson ID: `y3-fingerstyle-acoustic-w09-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `arrangement.song-form`, `lead.phrasing`, `ear.pitch`, `fingerstyle.patterns`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w08-lesson` — Moving bass lines; shared mapping: `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w07-lesson` — Percussive accompaniment; shared mapping: `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w06-lesson` — Quarter review: acoustic tone; shared mapping: `fingerstyle.patterns`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 10 — Open-string colour
- Lesson ID: `y3-fingerstyle-acoustic-w10-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `fretboard.string-map`, `harmony.open-chords`, `harmony.voice-leading`, `fingerstyle.patterns`, `ear.intervals`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w09-lesson` — Arrange a melody; shared mapping: `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w08-lesson` — Moving bass lines; shared mapping: `fingerstyle.patterns`, `harmony.voice-leading`
  - `y3-fingerstyle-acoustic-w07-lesson` — Percussive accompaniment; shared mapping: `fingerstyle.patterns`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 11 — Dynamic arc
- Lesson ID: `y3-fingerstyle-acoustic-w11-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `arrangement.song-form`, `lead.phrasing`, `rhythm.pulse`, `performance.recording`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w09-lesson` — Arrange a melody; shared mapping: `arrangement.song-form`, `lead.phrasing`
  - `y3-fingerstyle-acoustic-w08-lesson` — Moving bass lines; shared mapping: `rhythm.pulse`
  - `y3-fingerstyle-acoustic-w07-lesson` — Percussive accompaniment; shared mapping: `rhythm.pulse`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### fingerstyle-acoustic · Week 12 — Path capstone
- Lesson ID: `y3-fingerstyle-acoustic-w12-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `arrangement.song-form`, `repertoire.song-learning`, `fingerstyle.thumb-independence`, `fingerstyle.patterns`, `harmony.open-chords`, `harmony.voice-leading`, `rhythm.pulse`, `rhythm.muting`, `performance.recording`, `performance.recovery`, `lead.phrasing`
- Existing refresh guidance: Use a comfortable playing position and standard tuning; check each string before using the stated fret locations. Retrieve the prior week's picking-hand or harmony idea, but prioritise the current week's clearly stated musical target.
- Candidate review references (not approved prerequisites):
  - `y3-fingerstyle-acoustic-w11-lesson` — Dynamic arc; shared mapping: `arrangement.song-form`, `lead.phrasing`, `rhythm.pulse`, `performance.recording`
  - `y3-fingerstyle-acoustic-w10-lesson` — Open-string colour; shared mapping: `harmony.open-chords`, `harmony.voice-leading`, `fingerstyle.patterns`
  - `y3-fingerstyle-acoustic-w09-lesson` — Arrange a melody; shared mapping: `arrangement.song-form`, `lead.phrasing`, `fingerstyle.patterns`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 01 — Jazz chord grips
- Lesson ID: `y3-jazz-harmony-w01-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.seventh-chords`, `harmony.voice-leading`
- Existing refresh guidance: Core rhythm, clean fretting and basic chord/scale awareness as relevant to the selected specialisation.
- Candidate review references (not approved prerequisites):
  - `y2-w46-lesson` — Practice architecture; shared mapping: `harmony.voice-leading`
  - `y2-w41-lesson` — Jazz ii-V-I voice leading; shared mapping: `harmony.voice-leading`
  - `y2-w36-lesson` — Build seventh chords; shared mapping: `harmony.seventh-chords`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 02 — Swing subdivision
- Lesson ID: `y3-jazz-harmony-w02-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `rhythm.pulse`, `rhythm.subdivision`
- Existing refresh guidance: Core rhythm, clean fretting and basic chord/scale awareness as relevant to the selected specialisation.
- Candidate review references (not approved prerequisites):
  - `y2-w42-lesson` — Bossa nova foundation; shared mapping: `rhythm.pulse`, `rhythm.subdivision`
  - `y2-w40-lesson` — Jazz swing comping; shared mapping: `rhythm.pulse`, `rhythm.subdivision`
  - `y2-w26-lesson` — Percussive and muted accents; shared mapping: `rhythm.pulse`, `rhythm.subdivision`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 03 — Guide tones
- Lesson ID: `y3-jazz-harmony-w03-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.voice-leading`, `harmony.seventh-chords`
- Existing refresh guidance: Core rhythm, clean fretting and basic chord/scale awareness as relevant to the selected specialisation.
- Candidate review references (not approved prerequisites):
  - `y3-jazz-harmony-w01-lesson` — Jazz chord grips; shared mapping: `harmony.seventh-chords`, `harmony.voice-leading`
  - `y2-w46-lesson` — Practice architecture; shared mapping: `harmony.voice-leading`
  - `y2-w41-lesson` — Jazz ii-V-I voice leading; shared mapping: `harmony.voice-leading`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 04 — ii-V-I in two keys
- Lesson ID: `y3-jazz-harmony-w04-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.seventh-chords`, `harmony.voice-leading`
- Existing refresh guidance: Core rhythm, clean fretting and basic chord/scale awareness as relevant to the selected specialisation.
- Candidate review references (not approved prerequisites):
  - `y3-jazz-harmony-w03-lesson` — Guide tones; shared mapping: `harmony.voice-leading`, `harmony.seventh-chords`
  - `y3-jazz-harmony-w01-lesson` — Jazz chord grips; shared mapping: `harmony.seventh-chords`, `harmony.voice-leading`
  - `y2-w46-lesson` — Practice architecture; shared mapping: `harmony.voice-leading`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 05 — Chord extensions
- Lesson ID: `y3-jazz-harmony-w05-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.seventh-chords`, `harmony.voice-leading`
- Existing refresh guidance: None.
- Candidate review references (not approved prerequisites):
  - `y3-jazz-harmony-w04-lesson` — ii-V-I in two keys; shared mapping: `harmony.seventh-chords`, `harmony.voice-leading`
  - `y3-jazz-harmony-w03-lesson` — Guide tones; shared mapping: `harmony.voice-leading`, `harmony.seventh-chords`
  - `y3-jazz-harmony-w01-lesson` — Jazz chord grips; shared mapping: `harmony.seventh-chords`, `harmony.voice-leading`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 06 — Quarter review: jazz comp
- Lesson ID: `y3-jazz-harmony-w06-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `repertoire.song-learning`, `performance.recording`, `performance.recovery`
- Existing refresh guidance: None.
- Candidate review references (not approved prerequisites):
  - `y2-w52-lesson` — Year 2 mock exam and next-path plan; shared mapping: `repertoire.song-learning`, `performance.recording`, `performance.recovery`
  - `y2-w51-lesson` — Rehearsal, stamina and a 3-piece set; shared mapping: `repertoire.song-learning`, `performance.recording`, `performance.recovery`
  - `y2-w50-lesson` — Recording craft; shared mapping: `repertoire.song-learning`, `performance.recording`, `performance.recovery`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 07 — Bossa pattern
- Lesson ID: `y3-jazz-harmony-w07-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `rhythm.pulse`, `rhythm.subdivision`, `rhythm.strumming`
- Existing refresh guidance: None.
- Candidate review references (not approved prerequisites):
  - `y3-jazz-harmony-w02-lesson` — Swing subdivision; shared mapping: `rhythm.pulse`, `rhythm.subdivision`
  - `y2-w42-lesson` — Bossa nova foundation; shared mapping: `rhythm.pulse`, `rhythm.subdivision`, `rhythm.strumming`
  - `y2-w40-lesson` — Jazz swing comping; shared mapping: `rhythm.pulse`, `rhythm.subdivision`, `rhythm.strumming`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 08 — Jazz blues form
- Lesson ID: `y3-jazz-harmony-w08-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `arrangement.song-form`, `lead.pentatonic`, `lead.phrasing`
- Existing refresh guidance: None.
- Candidate review references (not approved prerequisites):
  - `y2-w49-lesson` — Arrangement, dynamics and style comparison; shared mapping: `arrangement.song-form`, `lead.phrasing`
  - `y2-w48-lesson` — Write a solo chorus; shared mapping: `arrangement.song-form`, `lead.phrasing`
  - `y2-w44-lesson` — Jazz blues; shared mapping: `lead.pentatonic`, `lead.phrasing`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 09 — Chord-tone soloing
- Lesson ID: `y3-jazz-harmony-w09-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.seventh-chords`, `harmony.voice-leading`, `lead.phrasing`
- Existing refresh guidance: Jazz chord quality and guide-tone movement from Weeks 1–4. Chord extensions and the ii–V–I progressions from Weeks 4–5. The 12-bar form and harmonic listening from Week 8.
- Candidate review references (not approved prerequisites):
  - `y3-jazz-harmony-w08-lesson` — Jazz blues form; shared mapping: `lead.phrasing`
  - `y3-jazz-harmony-w05-lesson` — Chord extensions; shared mapping: `harmony.seventh-chords`, `harmony.voice-leading`
  - `y3-jazz-harmony-w04-lesson` — ii-V-I in two keys; shared mapping: `harmony.seventh-chords`, `harmony.voice-leading`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 10 — Tune learning workflow
- Lesson ID: `y3-jazz-harmony-w10-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `ear.melody-transcription`, `ear.rhythm`, `repertoire.song-learning`
- Existing refresh guidance: The listening, pitch and rhythm exercises from earlier musicianship work. Jazz chord symbols and guide-tone awareness from Weeks 1–9. Short-fragment learning and recall rather than continuous follow-along.
- Candidate review references (not approved prerequisites):
  - `y3-jazz-harmony-w06-lesson` — Quarter review: jazz comp; shared mapping: `repertoire.song-learning`
  - `y2-w52-lesson` — Year 2 mock exam and next-path plan; shared mapping: `repertoire.song-learning`
  - `y2-w51-lesson` — Rehearsal, stamina and a 3-piece set; shared mapping: `repertoire.song-learning`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 11 — Reharmonisation
- Lesson ID: `y3-jazz-harmony-w11-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.seventh-chords`, `harmony.voice-leading`
- Existing refresh guidance: Seventh-chord spelling and extensions from Weeks 1 and 5. Guide-tone movement and ii–V–I voice leading from Weeks 3–4. Chord-tone targets from Week 9.
- Candidate review references (not approved prerequisites):
  - `y3-jazz-harmony-w09-lesson` — Chord-tone soloing; shared mapping: `harmony.seventh-chords`, `harmony.voice-leading`
  - `y3-jazz-harmony-w05-lesson` — Chord extensions; shared mapping: `harmony.seventh-chords`, `harmony.voice-leading`
  - `y3-jazz-harmony-w04-lesson` — ii-V-I in two keys; shared mapping: `harmony.seventh-chords`, `harmony.voice-leading`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### jazz-harmony · Week 12 — Path capstone
- Lesson ID: `y3-jazz-harmony-w12-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `repertoire.song-learning`, `performance.recording`, `performance.recovery`, `harmony.seventh-chords`, `lead.phrasing`
- Existing refresh guidance: Jazz chord grips, swing/subdivision and guide tones from Weeks 1–3. ii–V–I, extensions, comping, bossa and jazz blues from Weeks 4–8. Chord-tone soloing and reharmonisation decisions from Weeks 9 and 11.
- Candidate review references (not approved prerequisites):
  - `y3-jazz-harmony-w11-lesson` — Reharmonisation; shared mapping: `harmony.seventh-chords`
  - `y3-jazz-harmony-w10-lesson` — Tune learning workflow; shared mapping: `repertoire.song-learning`
  - `y3-jazz-harmony-w09-lesson` — Chord-tone soloing; shared mapping: `harmony.seventh-chords`, `lead.phrasing`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 01 — Listening journal
- Lesson ID: `y3-all-round-musician-w01-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `ear.rhythm`, `arrangement.song-form`
- Existing refresh guidance: Basic steady-pulse listening and the ability to describe a repeated phrase. Any prior experience comparing melody, bass and accompaniment roles.
- Candidate review references (not approved prerequisites):
  - `y2-w49-lesson` — Arrangement, dynamics and style comparison; shared mapping: `arrangement.song-form`
  - `y2-w48-lesson` — Write a solo chorus; shared mapping: `arrangement.song-form`
  - `y2-w47-lesson` — Transcribe a phrase; shared mapping: `ear.rhythm`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 02 — Ear intervals
- Lesson ID: `y3-all-round-musician-w02-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `ear.intervals`, `ear.pitch`
- Existing refresh guidance: The listening-journal habit of separating observation from interpretation. Basic pitch matching or the ability to establish a reference note.
- Candidate review references (not approved prerequisites):
  - `y2-w47-lesson` — Transcribe a phrase; shared mapping: `ear.pitch`, `ear.intervals`
  - `y2-w35-lesson` — Music theory: intervals; shared mapping: `ear.intervals`
  - `y2-w32-lesson` — Learn by ear: melody; shared mapping: `ear.pitch`, `ear.intervals`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 03 — Sight reading routine
- Lesson ID: `y3-all-round-musician-w03-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `notation.tab`, `rhythm.pulse`, `performance.recovery`
- Existing refresh guidance: Basic TAB line orientation and standard tuning. Quarter-note pulse and the ability to count four beats per bar.
- Candidate review references (not approved prerequisites):
  - `y2-w52-lesson` — Year 2 mock exam and next-path plan; shared mapping: `performance.recovery`
  - `y2-w51-lesson` — Rehearsal, stamina and a 3-piece set; shared mapping: `performance.recovery`
  - `y2-w50-lesson` — Recording craft; shared mapping: `performance.recovery`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 04 — Harmony analysis
- Lesson ID: `y3-all-round-musician-w04-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.triads`, `harmony.voice-leading`
- Existing refresh guidance: Major-scale note order and basic triad construction. Chord qualities and the ability to name roots in a key.
- Candidate review references (not approved prerequisites):
  - `y2-w46-lesson` — Practice architecture; shared mapping: `harmony.triads`, `harmony.voice-leading`
  - `y2-w41-lesson` — Jazz ii-V-I voice leading; shared mapping: `harmony.voice-leading`
  - `y2-w05-lesson` — Minor triad inversions; shared mapping: `harmony.triads`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 05 — Transposition
- Lesson ID: `y3-all-round-musician-w05-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `fretboard.string-map`, `harmony.triads`
- Existing refresh guidance: Natural-note locations and semitone movement on the fretboard. Major/minor triad spelling and Roman-numeral functions from Week 4.
- Candidate review references (not approved prerequisites):
  - `y3-all-round-musician-w04-lesson` — Harmony analysis; shared mapping: `harmony.triads`
  - `y2-w46-lesson` — Practice architecture; shared mapping: `harmony.triads`
  - `y2-w14-lesson` — Position changes; shared mapping: `fretboard.string-map`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 06 — Quarter review: musicianship
- Lesson ID: `y3-all-round-musician-w06-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `ear.rhythm`, `notation.tab`, `harmony.triads`
- Existing refresh guidance: Listening journal and interval work from Weeks 1–2. TAB sight-reading routine from Week 3. Triad analysis from Week 4 and transposition from Week 5.
- Candidate review references (not approved prerequisites):
  - `y3-all-round-musician-w05-lesson` — Transposition; shared mapping: `harmony.triads`
  - `y3-all-round-musician-w04-lesson` — Harmony analysis; shared mapping: `harmony.triads`
  - `y3-all-round-musician-w03-lesson` — Sight reading routine; shared mapping: `notation.tab`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 07 — Arranging texture
- Lesson ID: `y3-all-round-musician-w07-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `arrangement.song-form`, `fingerstyle.patterns`, `rhythm.strumming`
- Existing refresh guidance: Listening-journal observations about texture and register from Week 1. Basic chord changes, steady pulse and a simple fingerstyle pattern.
- Candidate review references (not approved prerequisites):
  - `y3-all-round-musician-w01-lesson` — Listening journal; shared mapping: `arrangement.song-form`
  - `y2-w49-lesson` — Arrangement, dynamics and style comparison; shared mapping: `arrangement.song-form`
  - `y2-w48-lesson` — Write a solo chorus; shared mapping: `arrangement.song-form`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 08 — Recording feedback
- Lesson ID: `y3-all-round-musician-w08-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `performance.recording`
- Existing refresh guidance: A short repertoire passage with a clear start and ending. The listening-journal distinction between observation and interpretation.
- Candidate review references (not approved prerequisites):
  - `y2-w52-lesson` — Year 2 mock exam and next-path plan; shared mapping: `performance.recording`
  - `y2-w51-lesson` — Rehearsal, stamina and a 3-piece set; shared mapping: `performance.recording`
  - `y2-w50-lesson` — Recording craft; shared mapping: `performance.recording`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 09 — Songwriting form
- Lesson ID: `y3-all-round-musician-w09-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `arrangement.song-form`, `lead.phrasing`
- Existing refresh guidance: Listening-journal form maps from Week 1. Harmony analysis and texture arrangement from Weeks 4 and 7.
- Candidate review references (not approved prerequisites):
  - `y3-all-round-musician-w07-lesson` — Arranging texture; shared mapping: `arrangement.song-form`
  - `y3-all-round-musician-w01-lesson` — Listening journal; shared mapping: `arrangement.song-form`
  - `y2-w49-lesson` — Arrangement, dynamics and style comparison; shared mapping: `arrangement.song-form`, `lead.phrasing`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 10 — Ensemble preparation
- Lesson ID: `y3-all-round-musician-w10-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `rhythm.pulse`, `performance.recovery`, `repertoire.song-learning`
- Existing refresh guidance: Steady pulse and rhythmic subdivision from earlier practice. Song form and arrangement sections from Weeks 1 and 9. Recording/review process from Week 8 where available.
- Candidate review references (not approved prerequisites):
  - `y3-all-round-musician-w03-lesson` — Sight reading routine; shared mapping: `rhythm.pulse`, `performance.recovery`
  - `y2-w52-lesson` — Year 2 mock exam and next-path plan; shared mapping: `repertoire.song-learning`, `performance.recovery`
  - `y2-w51-lesson` — Rehearsal, stamina and a 3-piece set; shared mapping: `repertoire.song-learning`, `performance.recovery`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 11 — Teaching a skill
- Lesson ID: `y3-all-round-musician-w11-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `harmony.triads`
- Existing refresh guidance: Triad construction and inversion concepts from earlier harmony study. Fretboard note locations on the G, B and high-E strings.
- Candidate review references (not approved prerequisites):
  - `y3-all-round-musician-w06-lesson` — Quarter review: musicianship; shared mapping: `harmony.triads`
  - `y3-all-round-musician-w05-lesson` — Transposition; shared mapping: `harmony.triads`
  - `y3-all-round-musician-w04-lesson` — Harmony analysis; shared mapping: `harmony.triads`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

### all-round-musician · Week 12 — Path capstone
- Lesson ID: `y3-all-round-musician-w12-lesson`
- Current hard prerequisites: None (empty array).
- Mapped skills: `arrangement.song-form`, `repertoire.song-learning`, `performance.recording`, `performance.recovery`
- Existing refresh guidance: Listening journal, interval work and TAB reading from Weeks 1–3. Harmony analysis, transposition and musicianship review from Weeks 4–6. Arranging texture, recording feedback, songwriting form, ensemble preparation and teaching sequence from Weeks 7–11.
- Candidate review references (not approved prerequisites):
  - `y3-all-round-musician-w10-lesson` — Ensemble preparation; shared mapping: `performance.recovery`, `repertoire.song-learning`
  - `y3-all-round-musician-w09-lesson` — Songwriting form; shared mapping: `arrangement.song-form`
  - `y3-all-round-musician-w08-lesson` — Recording feedback; shared mapping: `performance.recording`
- Reviewer disposition: **Pending** — decide hard prerequisite / optional refresher / no dependency and cite lesson evidence.

## Current decision summary

- 48 / 48 Year 3 lessons currently have empty formal prerequisite arrays.
- The route-readiness panel provides essential foundations and optional enrichment for each specialisation, but it is not a replacement for lesson-level dependency decisions.
- No prerequisite edge has been promoted based solely on week order or shared skill mapping.
- Next review pass: inspect each candidate against the later lesson's objectives, demonstration, exercises and success criteria; replace generic `priorTopicsToRefresh` text with precise retrieval tasks where appropriate.

**Acceptance:** Every lesson receives a documented owner decision; any approved graph is valid, acyclic, understandable and non-punitive. Existing learner evidence remains untouched.