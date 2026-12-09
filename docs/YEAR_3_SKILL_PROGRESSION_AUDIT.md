# Year 3 specialist skill progression audit

**Status:** Source-derived progression inventory; instructor / curriculum-owner decisions remain open.
**Baseline:** `curriculum-v1.0.17` at main merge `0321e747bc22167e6afd7024eb0cff6eb7de3f59` (PR #304).
**Scope:** 152 authored lessons, 35 stable skill IDs and 393 lesson-to-skill associations.

## Method and limits

- The matrix is generated from canonical lesson `skillIds` arrays and lesson metadata.
- “First mapped” means the earliest lesson that references a skill; it is **not** proof that the skill is introduced adequately there.
- Counts are mapping exposure, not number of successful practices, learner evidence, retention, mastery or instructor approval.
- All 152 lessons contain a retrieval prompt and musical application. Their existence does not prove that each prompt tests every mapped skill or that each application demonstrates transfer; those require content review.
- All 393 associations remain pending evidence-based review. Do not auto-approve mappings from lexical similarity or this inventory.
- No prerequisite arrays, stable IDs, learner records or assessment states are changed by this audit.

## Skill coverage matrix

| Stable skill ID | First mapped lesson | Mapped lessons | Stages | Route coverage | Review priority |
|---|---|---:|---|---|---|
| `arrangement.song-form` | Y1 W34 · Improvise with motifs | 21 | Y1, Y2, Y3 | Core, rock blues, fingerstyle acoustic, jazz harmony, all round musician | Standard — verify evidence |
| `ear.intervals` | Y1 W37 · Learn a melody by ear | 7 | Y1, Y2, Y3 | Core, fingerstyle acoustic, all round musician | Standard — verify evidence |
| `ear.melody-transcription` | Y1 W37 · Learn a melody by ear | 5 | Y1, Y2, Y3 | Core, jazz harmony | Review — limited repetition |
| `ear.pitch` | Y1 W37 · Learn a melody by ear | 6 | Y1, Y2, Y3 | Core, fingerstyle acoustic, all round musician | Review — limited repetition |
| `ear.rhythm` | Y1 W37 · Learn a melody by ear | 9 | Y1, Y2, Y3 | Core, rock blues, jazz harmony, all round musician | Standard — verify evidence |
| `fingerstyle.patterns` | Y1 W16 · Fingerstyle foundation | 16 | Y1, Y2, Y3 | Core, fingerstyle acoustic, all round musician | Standard — verify evidence |
| `fingerstyle.thumb-independence` | Y1 W16 · Fingerstyle foundation | 10 | Y1, Y2, Y3 | Core, fingerstyle acoustic | Standard — verify evidence |
| `fretboard.natural-notes` | Y1 W11 · Your first music map | 7 | Y1, Y2 | Core | Standard — verify evidence |
| `fretboard.octaves` | Y1 W25 · Find roots and octaves | 2 | Y1, Y2 | Core | High — sparse mapping |
| `fretboard.string-map` | Y1 W11 · Your first music map | 10 | Y1, Y2, Y3 | Core, fingerstyle acoustic, all round musician | Standard — verify evidence |
| `harmony.barre-chords` | Y1 W22 · Approach barre chords safely | 3 | Y1, Y2 | Core | High — sparse mapping |
| `harmony.open-chords` | Y1 W04 · First chord shapes | 19 | Y1, Y2, Y3 | Core, fingerstyle acoustic | Standard — verify evidence |
| `harmony.power-chords` | Y1 W21 · Movable power chords | 2 | Y1, Y2 | Core | High — sparse mapping |
| `harmony.seventh-chords` | Y1 W18 · Shell chords: roots and guide tones | 13 | Y1, Y2, Y3 | Core, rock blues, jazz harmony | Standard — verify evidence |
| `harmony.transitions` | Y1 W06 · First complete chord loop | 2 | Y1, Y3 | Core, fingerstyle acoustic | High — sparse mapping |
| `harmony.triads` | Y1 W09 · Add C, Am and Dm | 10 | Y1, Y2, Y3 | Core, fingerstyle acoustic, all round musician | Standard — verify evidence |
| `harmony.voice-leading` | Y1 W09 · Add C, Am and Dm | 18 | Y1, Y2, Y3 | Core, rock blues, fingerstyle acoustic, jazz harmony, all round musician | Standard — verify evidence |
| `instrument.fretting` | Y1 W02 · Clear single notes | 1 | Y1 | Core | High — sparse mapping |
| `instrument.posture` | Y1 W01 · Meet your guitar | 3 | Y1, Y3 | Core, rock blues, fingerstyle acoustic | High — sparse mapping |
| `instrument.tuning` | Y1 W01 · Meet your guitar | 2 | Y1, Y3 | Core, rock blues | High — sparse mapping |
| `lead.major-scale` | Y1 W17 · Build the major scale | 8 | Y1, Y2, Y3 | Core, rock blues | Standard — verify evidence |
| `lead.pentatonic` | Y1 W17 · Build the major scale | 21 | Y1, Y2, Y3 | Core, rock blues, jazz harmony | Standard — verify evidence |
| `lead.phrasing` | Y1 W19 · Your first 12-bar blues | 30 | Y1, Y2, Y3 | Core, rock blues, fingerstyle acoustic, jazz harmony, all round musician | Standard — verify evidence |
| `notation.tab` | Y1 W03 · Read guitar maps | 7 | Y1, Y3 | Core, all round musician | Standard — verify evidence |
| `performance.recording` | Y1 W12 · Quarter 1 review and recording | 28 | Y1, Y2, Y3 | Core, rock blues, fingerstyle acoustic, jazz harmony, all round musician | Standard — verify evidence |
| `performance.recovery` | Y1 W12 · Quarter 1 review and recording | 28 | Y1, Y2, Y3 | Core, rock blues, fingerstyle acoustic, jazz harmony, all round musician | Standard — verify evidence |
| `repertoire.song-learning` | Y1 W12 · Quarter 1 review and recording | 27 | Y1, Y2, Y3 | Core, rock blues, fingerstyle acoustic, jazz harmony, all round musician | Standard — verify evidence |
| `rhythm.muting` | Y1 W40 · Rock rhythm and muting | 9 | Y1, Y2, Y3 | Core, rock blues, fingerstyle acoustic | Standard — verify evidence |
| `rhythm.pulse` | Y1 W07 · Strum in time | 26 | Y1, Y2, Y3 | Core, rock blues, fingerstyle acoustic, jazz harmony, all round musician | Standard — verify evidence |
| `rhythm.strumming` | Y1 W07 · Strum in time | 11 | Y1, Y2, Y3 | Core, rock blues, fingerstyle acoustic, jazz harmony, all round musician | Standard — verify evidence |
| `rhythm.subdivision` | Y1 W07 · Strum in time | 16 | Y1, Y2, Y3 | Core, rock blues, fingerstyle acoustic, jazz harmony | Standard — verify evidence |
| `technique.alternate-picking` | Y1 W15 · Pick control and clean tone | 4 | Y1, Y3 | Core, rock blues | Review — limited repetition |
| `technique.bends` | Y1 W20 · Play with expression | 5 | Y1, Y2, Y3 | Core, rock blues | Review — limited repetition |
| `technique.legato` | Y1 W31 · Hammer-ons and pull-offs | 4 | Y1, Y3 | Core, rock blues | Review — limited repetition |
| `technique.string-crossing` | Y1 W15 · Pick control and clean tone | 3 | Y1, Y3 | Core, rock blues | High — sparse mapping |

## Per-skill lesson references

### `arrangement.song-form` — Song form and arrangement (21 mapped lessons)
- Y1 W34 · `y1-w34-lesson` — Improvise with motifs
- Y1 W38 · `y1-w38-lesson` — Songwriting and arrangement
- Y1 W48 · `y1-w48-lesson` — Compose a complete study
- Y1 W49 · `y1-w49-lesson` — Dynamics and articulation
- Y2 W27 · `y2-w27-lesson` — Arrange a folk piece
- Y2 W29 · `y2-w29-lesson` — Song form and sections
- Y2 W43 · `y2-w43-lesson` — Jazz melody phrasing
- Y2 W48 · `y2-w48-lesson` — Write a solo chorus
- Y2 W49 · `y2-w49-lesson` — Arrangement, dynamics and style comparison
- Y3 W05 · `y3-rock-blues-w05-lesson` — Blues shuffle arrangement [rock-blues]
- Y3 W08 · `y3-rock-blues-w08-lesson` — Riff construction [rock-blues]
- Y3 W11 · `y3-rock-blues-w11-lesson` — Performance arrangement [rock-blues]
- Y3 W12 · `y3-rock-blues-w12-lesson` — Path capstone [rock-blues]
- Y3 W09 · `y3-fingerstyle-acoustic-w09-lesson` — Arrange a melody [fingerstyle-acoustic]
- Y3 W11 · `y3-fingerstyle-acoustic-w11-lesson` — Dynamic arc [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]
- Y3 W08 · `y3-jazz-harmony-w08-lesson` — Jazz blues form [jazz-harmony]
- Y3 W01 · `y3-all-round-musician-w01-lesson` — Listening journal [all-round-musician]
- Y3 W07 · `y3-all-round-musician-w07-lesson` — Arranging texture [all-round-musician]
- Y3 W09 · `y3-all-round-musician-w09-lesson` — Songwriting form [all-round-musician]
- Y3 W12 · `y3-all-round-musician-w12-lesson` — Path capstone [all-round-musician]

### `ear.intervals` — Interval recognition (7 mapped lessons)
- Y1 W37 · `y1-w37-lesson` — Learn a melody by ear
- Y2 W31 · `y2-w31-lesson` — Learn by ear: bass
- Y2 W32 · `y2-w32-lesson` — Learn by ear: melody
- Y2 W35 · `y2-w35-lesson` — Music theory: intervals
- Y2 W47 · `y2-w47-lesson` — Transcribe a phrase
- Y3 W10 · `y3-fingerstyle-acoustic-w10-lesson` — Open-string colour [fingerstyle-acoustic]
- Y3 W02 · `y3-all-round-musician-w02-lesson` — Ear intervals [all-round-musician]

### `ear.melody-transcription` — Melody transcription by ear (5 mapped lessons)
- Y1 W37 · `y1-w37-lesson` — Learn a melody by ear
- Y2 W31 · `y2-w31-lesson` — Learn by ear: bass
- Y2 W32 · `y2-w32-lesson` — Learn by ear: melody
- Y2 W47 · `y2-w47-lesson` — Transcribe a phrase
- Y3 W10 · `y3-jazz-harmony-w10-lesson` — Tune learning workflow [jazz-harmony]

### `ear.pitch` — Pitch recognition and matching (6 mapped lessons)
- Y1 W37 · `y1-w37-lesson` — Learn a melody by ear
- Y2 W31 · `y2-w31-lesson` — Learn by ear: bass
- Y2 W32 · `y2-w32-lesson` — Learn by ear: melody
- Y2 W47 · `y2-w47-lesson` — Transcribe a phrase
- Y3 W09 · `y3-fingerstyle-acoustic-w09-lesson` — Arrange a melody [fingerstyle-acoustic]
- Y3 W02 · `y3-all-round-musician-w02-lesson` — Ear intervals [all-round-musician]

### `ear.rhythm` — Rhythm recognition by ear (9 mapped lessons)
- Y1 W37 · `y1-w37-lesson` — Learn a melody by ear
- Y2 W30 · `y2-w30-lesson` — Learn by ear: rhythm
- Y2 W31 · `y2-w31-lesson` — Learn by ear: bass
- Y2 W32 · `y2-w32-lesson` — Learn by ear: melody
- Y2 W47 · `y2-w47-lesson` — Transcribe a phrase
- Y3 W10 · `y3-rock-blues-w10-lesson` — Phrasing and silence [rock-blues]
- Y3 W10 · `y3-jazz-harmony-w10-lesson` — Tune learning workflow [jazz-harmony]
- Y3 W01 · `y3-all-round-musician-w01-lesson` — Listening journal [all-round-musician]
- Y3 W06 · `y3-all-round-musician-w06-lesson` — Quarter review: musicianship [all-round-musician]

### `fingerstyle.patterns` — Fingerstyle patterns (16 mapped lessons)
- Y1 W16 · `y1-w16-lesson` — Fingerstyle foundation
- Y2 W23 · `y2-w23-lesson` — Fingerstyle bass independence
- Y2 W24 · `y2-w24-lesson` — Fingerstyle pattern changes
- Y2 W25 · `y2-w25-lesson` — Fingerstyle melody balance
- Y3 W01 · `y3-fingerstyle-acoustic-w01-lesson` — Right-hand independence [fingerstyle-acoustic]
- Y3 W02 · `y3-fingerstyle-acoustic-w02-lesson` — Arpeggio consistency [fingerstyle-acoustic]
- Y3 W03 · `y3-fingerstyle-acoustic-w03-lesson` — Alternating bass [fingerstyle-acoustic]
- Y3 W04 · `y3-fingerstyle-acoustic-w04-lesson` — Chord melody basics [fingerstyle-acoustic]
- Y3 W05 · `y3-fingerstyle-acoustic-w05-lesson` — Sus and add9 colour [fingerstyle-acoustic]
- Y3 W06 · `y3-fingerstyle-acoustic-w06-lesson` — Quarter review: acoustic tone [fingerstyle-acoustic]
- Y3 W07 · `y3-fingerstyle-acoustic-w07-lesson` — Percussive accompaniment [fingerstyle-acoustic]
- Y3 W08 · `y3-fingerstyle-acoustic-w08-lesson` — Moving bass lines [fingerstyle-acoustic]
- Y3 W09 · `y3-fingerstyle-acoustic-w09-lesson` — Arrange a melody [fingerstyle-acoustic]
- Y3 W10 · `y3-fingerstyle-acoustic-w10-lesson` — Open-string colour [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]
- Y3 W07 · `y3-all-round-musician-w07-lesson` — Arranging texture [all-round-musician]

### `fingerstyle.thumb-independence` — Fingerstyle thumb independence (10 mapped lessons)
- Y1 W16 · `y1-w16-lesson` — Fingerstyle foundation
- Y2 W23 · `y2-w23-lesson` — Fingerstyle bass independence
- Y2 W24 · `y2-w24-lesson` — Fingerstyle pattern changes
- Y2 W25 · `y2-w25-lesson` — Fingerstyle melody balance
- Y3 W01 · `y3-fingerstyle-acoustic-w01-lesson` — Right-hand independence [fingerstyle-acoustic]
- Y3 W02 · `y3-fingerstyle-acoustic-w02-lesson` — Arpeggio consistency [fingerstyle-acoustic]
- Y3 W03 · `y3-fingerstyle-acoustic-w03-lesson` — Alternating bass [fingerstyle-acoustic]
- Y3 W06 · `y3-fingerstyle-acoustic-w06-lesson` — Quarter review: acoustic tone [fingerstyle-acoustic]
- Y3 W08 · `y3-fingerstyle-acoustic-w08-lesson` — Moving bass lines [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]

### `fretboard.natural-notes` — Natural notes on the fretboard (7 mapped lessons)
- Y1 W11 · `y1-w11-lesson` — Your first music map
- Y1 W25 · `y1-w25-lesson` — Find roots and octaves
- Y1 W28 · `y1-w28-lesson` — Capo and transposition
- Y1 W46 · `y1-w46-lesson` — Move between positions
- Y2 W01 · `y2-w01-lesson` — Fretboard map 1
- Y2 W03 · `y2-w03-lesson` — CAGED and advanced fretboard map
- Y2 W14 · `y2-w14-lesson` — Position changes

### `fretboard.octaves` — Fretboard octave shapes (2 mapped lessons)
- Y1 W25 · `y1-w25-lesson` — Find roots and octaves
- Y2 W02 · `y2-w02-lesson` — Fretboard map 2

### `fretboard.string-map` — String and fretboard mapping (10 mapped lessons)
- Y1 W11 · `y1-w11-lesson` — Your first music map
- Y1 W25 · `y1-w25-lesson` — Find roots and octaves
- Y1 W28 · `y1-w28-lesson` — Capo and transposition
- Y1 W46 · `y1-w46-lesson` — Move between positions
- Y2 W01 · `y2-w01-lesson` — Fretboard map 1
- Y2 W02 · `y2-w02-lesson` — Fretboard map 2
- Y2 W03 · `y2-w03-lesson` — CAGED and advanced fretboard map
- Y2 W14 · `y2-w14-lesson` — Position changes
- Y3 W10 · `y3-fingerstyle-acoustic-w10-lesson` — Open-string colour [fingerstyle-acoustic]
- Y3 W05 · `y3-all-round-musician-w05-lesson` — Transposition [all-round-musician]

### `harmony.barre-chords` — Barre chords (3 mapped lessons)
- Y1 W22 · `y1-w22-lesson` — Approach barre chords safely
- Y2 W09 · `y2-w09-lesson` — Barre chord refresh
- Y2 W10 · `y2-w10-lesson` — A-shape barre chords

### `harmony.open-chords` — Open chord shapes (19 mapped lessons)
- Y1 W04 · `y1-w04-lesson` — First chord shapes
- Y1 W05 · `y1-w05-lesson` — Open chords A, D and E
- Y1 W06 · `y1-w06-lesson` — First complete chord loop
- Y1 W27 · `y1-w27-lesson` — Chords in keys
- Y1 W29 · `y1-w29-lesson` — Suspended and seventh chords
- Y1 W35 · `y1-w35-lesson` — Arpeggios and chord tones
- Y1 W41 · `y1-w41-lesson` — Jazz chord grips
- Y1 W47 · `y1-w47-lesson` — Chord melody basics
- Y2 W05 · `y2-w05-lesson` — Minor triad inversions
- Y2 W07 · `y2-w07-lesson` — Power-chord accuracy
- Y2 W09 · `y2-w09-lesson` — Barre chord refresh
- Y2 W10 · `y2-w10-lesson` — A-shape barre chords
- Y2 W33 · `y2-w33-lesson` — Chord melody II
- Y2 W37 · `y2-w37-lesson` — Chord extensions
- Y2 W38 · `y2-w38-lesson` — Chord substitution
- Y3 W04 · `y3-fingerstyle-acoustic-w04-lesson` — Chord melody basics [fingerstyle-acoustic]
- Y3 W05 · `y3-fingerstyle-acoustic-w05-lesson` — Sus and add9 colour [fingerstyle-acoustic]
- Y3 W10 · `y3-fingerstyle-acoustic-w10-lesson` — Open-string colour [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]

### `harmony.power-chords` — Power chords (2 mapped lessons)
- Y1 W21 · `y1-w21-lesson` — Movable power chords
- Y2 W07 · `y2-w07-lesson` — Power-chord accuracy

### `harmony.seventh-chords` — Seventh chords (13 mapped lessons)
- Y1 W18 · `y1-w18-lesson` — Shell chords: roots and guide tones
- Y1 W29 · `y1-w29-lesson` — Suspended and seventh chords
- Y2 W36 · `y2-w36-lesson` — Build seventh chords
- Y3 W07 · `y3-rock-blues-w07-lesson` — Chord-tone soloing [rock-blues]
- Y3 W09 · `y3-rock-blues-w09-lesson` — Modal colour [rock-blues]
- Y3 W12 · `y3-rock-blues-w12-lesson` — Path capstone [rock-blues]
- Y3 W01 · `y3-jazz-harmony-w01-lesson` — Jazz chord grips [jazz-harmony]
- Y3 W03 · `y3-jazz-harmony-w03-lesson` — Guide tones [jazz-harmony]
- Y3 W04 · `y3-jazz-harmony-w04-lesson` — ii-V-I in two keys [jazz-harmony]
- Y3 W05 · `y3-jazz-harmony-w05-lesson` — Chord extensions [jazz-harmony]
- Y3 W09 · `y3-jazz-harmony-w09-lesson` — Chord-tone soloing [jazz-harmony]
- Y3 W11 · `y3-jazz-harmony-w11-lesson` — Reharmonisation [jazz-harmony]
- Y3 W12 · `y3-jazz-harmony-w12-lesson` — Path capstone [jazz-harmony]

### `harmony.transitions` — Chord transitions (2 mapped lessons)
- Y1 W06 · `y1-w06-lesson` — First complete chord loop
- Y3 W08 · `y3-fingerstyle-acoustic-w08-lesson` — Moving bass lines [fingerstyle-acoustic]

### `harmony.triads` — Triads and inversions (10 mapped lessons)
- Y1 W09 · `y1-w09-lesson` — Add C, Am and Dm
- Y1 W26 · `y1-w26-lesson` — Triads on the top strings
- Y2 W04 · `y2-w04-lesson` — Triad inversions
- Y2 W05 · `y2-w05-lesson` — Minor triad inversions
- Y2 W46 · `y2-w46-lesson` — Practice architecture
- Y3 W05 · `y3-fingerstyle-acoustic-w05-lesson` — Sus and add9 colour [fingerstyle-acoustic]
- Y3 W04 · `y3-all-round-musician-w04-lesson` — Harmony analysis [all-round-musician]
- Y3 W05 · `y3-all-round-musician-w05-lesson` — Transposition [all-round-musician]
- Y3 W06 · `y3-all-round-musician-w06-lesson` — Quarter review: musicianship [all-round-musician]
- Y3 W11 · `y3-all-round-musician-w11-lesson` — Teaching a skill [all-round-musician]

### `harmony.voice-leading` — Voice leading (18 mapped lessons)
- Y1 W09 · `y1-w09-lesson` — Add C, Am and Dm
- Y1 W18 · `y1-w18-lesson` — Shell chords: roots and guide tones
- Y1 W42 · `y1-w42-lesson` — The ii-V-I connection
- Y2 W41 · `y2-w41-lesson` — Jazz ii-V-I voice leading
- Y2 W46 · `y2-w46-lesson` — Practice architecture
- Y3 W07 · `y3-rock-blues-w07-lesson` — Chord-tone soloing [rock-blues]
- Y3 W04 · `y3-fingerstyle-acoustic-w04-lesson` — Chord melody basics [fingerstyle-acoustic]
- Y3 W05 · `y3-fingerstyle-acoustic-w05-lesson` — Sus and add9 colour [fingerstyle-acoustic]
- Y3 W08 · `y3-fingerstyle-acoustic-w08-lesson` — Moving bass lines [fingerstyle-acoustic]
- Y3 W10 · `y3-fingerstyle-acoustic-w10-lesson` — Open-string colour [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]
- Y3 W01 · `y3-jazz-harmony-w01-lesson` — Jazz chord grips [jazz-harmony]
- Y3 W03 · `y3-jazz-harmony-w03-lesson` — Guide tones [jazz-harmony]
- Y3 W04 · `y3-jazz-harmony-w04-lesson` — ii-V-I in two keys [jazz-harmony]
- Y3 W05 · `y3-jazz-harmony-w05-lesson` — Chord extensions [jazz-harmony]
- Y3 W09 · `y3-jazz-harmony-w09-lesson` — Chord-tone soloing [jazz-harmony]
- Y3 W11 · `y3-jazz-harmony-w11-lesson` — Reharmonisation [jazz-harmony]
- Y3 W04 · `y3-all-round-musician-w04-lesson` — Harmony analysis [all-round-musician]

### `instrument.fretting` — Clean single-note fretting (1 mapped lessons)
- Y1 W02 · `y1-w02-lesson` — Clear single notes

### `instrument.posture` — Instrument posture and setup (3 mapped lessons)
- Y1 W01 · `y1-w01-lesson` — Meet your guitar
- Y3 W01 · `y3-rock-blues-w01-lesson` — Technique reset [rock-blues]
- Y3 W01 · `y3-fingerstyle-acoustic-w01-lesson` — Right-hand independence [fingerstyle-acoustic]

### `instrument.tuning` — Instrument tuning (2 mapped lessons)
- Y1 W01 · `y1-w01-lesson` — Meet your guitar
- Y3 W01 · `y3-rock-blues-w01-lesson` — Technique reset [rock-blues]

### `lead.major-scale` — Major scale patterns (8 mapped lessons)
- Y1 W17 · `y1-w17-lesson` — Build the major scale
- Y1 W33 · `y1-w33-lesson` — Major pentatonic and phrasing
- Y1 W36 · `y1-w36-lesson` — Three notes per string
- Y2 W12 · `y2-w12-lesson` — Major scale position 1
- Y2 W13 · `y2-w13-lesson` — Scale sequences
- Y2 W15 · `y2-w15-lesson` — Major scale phrase-making
- Y3 W02 · `y3-rock-blues-w02-lesson` — Pentatonic across neck [rock-blues]
- Y3 W09 · `y3-rock-blues-w09-lesson` — Modal colour [rock-blues]

### `lead.pentatonic` — Pentatonic scale patterns (21 mapped lessons)
- Y1 W17 · `y1-w17-lesson` — Build the major scale
- Y1 W19 · `y1-w19-lesson` — Your first 12-bar blues
- Y1 W23 · `y1-w23-lesson` — Minor pentatonic box 1
- Y1 W33 · `y1-w33-lesson` — Major pentatonic and phrasing
- Y1 W36 · `y1-w36-lesson` — Three notes per string
- Y1 W39 · `y1-w39-lesson` — Blues turnarounds
- Y2 W12 · `y2-w12-lesson` — Major scale position 1
- Y2 W13 · `y2-w13-lesson` — Scale sequences
- Y2 W15 · `y2-w15-lesson` — Major scale phrase-making
- Y2 W19 · `y2-w19-lesson` — Blues lead vocabulary
- Y2 W20 · `y2-w20-lesson` — Bends and vibrato
- Y2 W21 · `y2-w21-lesson` — Blues turnaround
- Y2 W44 · `y2-w44-lesson` — Jazz blues
- Y3 W02 · `y3-rock-blues-w02-lesson` — Pentatonic across neck [rock-blues]
- Y3 W03 · `y3-rock-blues-w03-lesson` — Bends to pitch [rock-blues]
- Y3 W06 · `y3-rock-blues-w06-lesson` — Quarter review: lead tone [rock-blues]
- Y3 W07 · `y3-rock-blues-w07-lesson` — Chord-tone soloing [rock-blues]
- Y3 W08 · `y3-rock-blues-w08-lesson` — Riff construction [rock-blues]
- Y3 W09 · `y3-rock-blues-w09-lesson` — Modal colour [rock-blues]
- Y3 W12 · `y3-rock-blues-w12-lesson` — Path capstone [rock-blues]
- Y3 W08 · `y3-jazz-harmony-w08-lesson` — Jazz blues form [jazz-harmony]

### `lead.phrasing` — Melodic phrasing (30 mapped lessons)
- Y1 W19 · `y1-w19-lesson` — Your first 12-bar blues
- Y1 W20 · `y1-w20-lesson` — Play with expression
- Y1 W34 · `y1-w34-lesson` — Improvise with motifs
- Y1 W38 · `y1-w38-lesson` — Songwriting and arrangement
- Y1 W39 · `y1-w39-lesson` — Blues turnarounds
- Y1 W48 · `y1-w48-lesson` — Compose a complete study
- Y1 W49 · `y1-w49-lesson` — Dynamics and articulation
- Y2 W19 · `y2-w19-lesson` — Blues lead vocabulary
- Y2 W20 · `y2-w20-lesson` — Bends and vibrato
- Y2 W21 · `y2-w21-lesson` — Blues turnaround
- Y2 W27 · `y2-w27-lesson` — Arrange a folk piece
- Y2 W43 · `y2-w43-lesson` — Jazz melody phrasing
- Y2 W44 · `y2-w44-lesson` — Jazz blues
- Y2 W48 · `y2-w48-lesson` — Write a solo chorus
- Y2 W49 · `y2-w49-lesson` — Arrangement, dynamics and style comparison
- Y3 W03 · `y3-rock-blues-w03-lesson` — Bends to pitch [rock-blues]
- Y3 W06 · `y3-rock-blues-w06-lesson` — Quarter review: lead tone [rock-blues]
- Y3 W07 · `y3-rock-blues-w07-lesson` — Chord-tone soloing [rock-blues]
- Y3 W08 · `y3-rock-blues-w08-lesson` — Riff construction [rock-blues]
- Y3 W09 · `y3-rock-blues-w09-lesson` — Modal colour [rock-blues]
- Y3 W10 · `y3-rock-blues-w10-lesson` — Phrasing and silence [rock-blues]
- Y3 W12 · `y3-rock-blues-w12-lesson` — Path capstone [rock-blues]
- Y3 W04 · `y3-fingerstyle-acoustic-w04-lesson` — Chord melody basics [fingerstyle-acoustic]
- Y3 W09 · `y3-fingerstyle-acoustic-w09-lesson` — Arrange a melody [fingerstyle-acoustic]
- Y3 W11 · `y3-fingerstyle-acoustic-w11-lesson` — Dynamic arc [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]
- Y3 W08 · `y3-jazz-harmony-w08-lesson` — Jazz blues form [jazz-harmony]
- Y3 W09 · `y3-jazz-harmony-w09-lesson` — Chord-tone soloing [jazz-harmony]
- Y3 W12 · `y3-jazz-harmony-w12-lesson` — Path capstone [jazz-harmony]
- Y3 W09 · `y3-all-round-musician-w09-lesson` — Songwriting form [all-round-musician]

### `notation.tab` — Guitar tablature reading (7 mapped lessons)
- Y1 W03 · `y1-w03-lesson` — Read guitar maps
- Y1 W08 · `y1-w08-lesson` — Optional notation: strings 1 and 2
- Y1 W13 · `y1-w13-lesson` — Optional notation: strings 3 and 4
- Y1 W14 · `y1-w14-lesson` — Optional notation: low E and A landmarks
- Y1 W45 · `y1-w45-lesson` — Sight-read a melody in TAB
- Y3 W03 · `y3-all-round-musician-w03-lesson` — Sight reading routine [all-round-musician]
- Y3 W06 · `y3-all-round-musician-w06-lesson` — Quarter review: musicianship [all-round-musician]

### `performance.recording` — Recording and performance review (28 mapped lessons)
- Y1 W12 · `y1-w12-lesson` — Quarter 1 review and recording
- Y1 W24 · `y1-w24-lesson` — Half-year playing test
- Y1 W32 · `y1-w32-lesson` — Quarter 2 review
- Y1 W44 · `y1-w44-lesson` — Quarter 3 review
- Y1 W50 · `y1-w50-lesson` — Repertoire polishing
- Y1 W51 · `y1-w51-lesson` — Mock performance and transcription
- Y1 W52 · `y1-w52-lesson` — Year-end playing test
- Y2 W06 · `y2-w06-lesson` — Quarter review: fretboard
- Y2 W11 · `y2-w11-lesson` — Quarter review: rhythm guitar
- Y2 W16 · `y2-w16-lesson` — Quarter review: melody
- Y2 W22 · `y2-w22-lesson` — Quarter review: blues
- Y2 W28 · `y2-w28-lesson` — Quarter review: acoustic
- Y2 W34 · `y2-w34-lesson` — Quarter review: repertoire
- Y2 W39 · `y2-w39-lesson` — Quarter review: harmony
- Y2 W45 · `y2-w45-lesson` — Quarter review: jazz
- Y2 W50 · `y2-w50-lesson` — Recording craft
- Y2 W51 · `y2-w51-lesson` — Rehearsal, stamina and a 3-piece set
- Y2 W52 · `y2-w52-lesson` — Year 2 mock exam and next-path plan
- Y3 W06 · `y3-rock-blues-w06-lesson` — Quarter review: lead tone [rock-blues]
- Y3 W11 · `y3-rock-blues-w11-lesson` — Performance arrangement [rock-blues]
- Y3 W12 · `y3-rock-blues-w12-lesson` — Path capstone [rock-blues]
- Y3 W06 · `y3-fingerstyle-acoustic-w06-lesson` — Quarter review: acoustic tone [fingerstyle-acoustic]
- Y3 W11 · `y3-fingerstyle-acoustic-w11-lesson` — Dynamic arc [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]
- Y3 W06 · `y3-jazz-harmony-w06-lesson` — Quarter review: jazz comp [jazz-harmony]
- Y3 W12 · `y3-jazz-harmony-w12-lesson` — Path capstone [jazz-harmony]
- Y3 W08 · `y3-all-round-musician-w08-lesson` — Recording feedback [all-round-musician]
- Y3 W12 · `y3-all-round-musician-w12-lesson` — Path capstone [all-round-musician]

### `performance.recovery` — Performance recovery (28 mapped lessons)
- Y1 W12 · `y1-w12-lesson` — Quarter 1 review and recording
- Y1 W24 · `y1-w24-lesson` — Half-year playing test
- Y1 W32 · `y1-w32-lesson` — Quarter 2 review
- Y1 W44 · `y1-w44-lesson` — Quarter 3 review
- Y1 W50 · `y1-w50-lesson` — Repertoire polishing
- Y1 W51 · `y1-w51-lesson` — Mock performance and transcription
- Y1 W52 · `y1-w52-lesson` — Year-end playing test
- Y2 W06 · `y2-w06-lesson` — Quarter review: fretboard
- Y2 W11 · `y2-w11-lesson` — Quarter review: rhythm guitar
- Y2 W16 · `y2-w16-lesson` — Quarter review: melody
- Y2 W22 · `y2-w22-lesson` — Quarter review: blues
- Y2 W28 · `y2-w28-lesson` — Quarter review: acoustic
- Y2 W34 · `y2-w34-lesson` — Quarter review: repertoire
- Y2 W39 · `y2-w39-lesson` — Quarter review: harmony
- Y2 W45 · `y2-w45-lesson` — Quarter review: jazz
- Y2 W50 · `y2-w50-lesson` — Recording craft
- Y2 W51 · `y2-w51-lesson` — Rehearsal, stamina and a 3-piece set
- Y2 W52 · `y2-w52-lesson` — Year 2 mock exam and next-path plan
- Y3 W06 · `y3-rock-blues-w06-lesson` — Quarter review: lead tone [rock-blues]
- Y3 W11 · `y3-rock-blues-w11-lesson` — Performance arrangement [rock-blues]
- Y3 W12 · `y3-rock-blues-w12-lesson` — Path capstone [rock-blues]
- Y3 W06 · `y3-fingerstyle-acoustic-w06-lesson` — Quarter review: acoustic tone [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]
- Y3 W06 · `y3-jazz-harmony-w06-lesson` — Quarter review: jazz comp [jazz-harmony]
- Y3 W12 · `y3-jazz-harmony-w12-lesson` — Path capstone [jazz-harmony]
- Y3 W03 · `y3-all-round-musician-w03-lesson` — Sight reading routine [all-round-musician]
- Y3 W10 · `y3-all-round-musician-w10-lesson` — Ensemble preparation [all-round-musician]
- Y3 W12 · `y3-all-round-musician-w12-lesson` — Path capstone [all-round-musician]

### `repertoire.song-learning` — Song learning and repertoire (27 mapped lessons)
- Y1 W12 · `y1-w12-lesson` — Quarter 1 review and recording
- Y1 W24 · `y1-w24-lesson` — Half-year playing test
- Y1 W32 · `y1-w32-lesson` — Quarter 2 review
- Y1 W44 · `y1-w44-lesson` — Quarter 3 review
- Y1 W50 · `y1-w50-lesson` — Repertoire polishing
- Y1 W51 · `y1-w51-lesson` — Mock performance and transcription
- Y1 W52 · `y1-w52-lesson` — Year-end playing test
- Y2 W06 · `y2-w06-lesson` — Quarter review: fretboard
- Y2 W11 · `y2-w11-lesson` — Quarter review: rhythm guitar
- Y2 W16 · `y2-w16-lesson` — Quarter review: melody
- Y2 W22 · `y2-w22-lesson` — Quarter review: blues
- Y2 W28 · `y2-w28-lesson` — Quarter review: acoustic
- Y2 W34 · `y2-w34-lesson` — Quarter review: repertoire
- Y2 W39 · `y2-w39-lesson` — Quarter review: harmony
- Y2 W45 · `y2-w45-lesson` — Quarter review: jazz
- Y2 W50 · `y2-w50-lesson` — Recording craft
- Y2 W51 · `y2-w51-lesson` — Rehearsal, stamina and a 3-piece set
- Y2 W52 · `y2-w52-lesson` — Year 2 mock exam and next-path plan
- Y3 W11 · `y3-rock-blues-w11-lesson` — Performance arrangement [rock-blues]
- Y3 W12 · `y3-rock-blues-w12-lesson` — Path capstone [rock-blues]
- Y3 W06 · `y3-fingerstyle-acoustic-w06-lesson` — Quarter review: acoustic tone [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]
- Y3 W06 · `y3-jazz-harmony-w06-lesson` — Quarter review: jazz comp [jazz-harmony]
- Y3 W10 · `y3-jazz-harmony-w10-lesson` — Tune learning workflow [jazz-harmony]
- Y3 W12 · `y3-jazz-harmony-w12-lesson` — Path capstone [jazz-harmony]
- Y3 W10 · `y3-all-round-musician-w10-lesson` — Ensemble preparation [all-round-musician]
- Y3 W12 · `y3-all-round-musician-w12-lesson` — Path capstone [all-round-musician]

### `rhythm.muting` — Muting and rhythmic space (9 mapped lessons)
- Y1 W40 · `y1-w40-lesson` — Rock rhythm and muting
- Y2 W08 · `y2-w08-lesson` — Palm-muted groove
- Y2 W26 · `y2-w26-lesson` — Percussive and muted accents
- Y3 W05 · `y3-rock-blues-w05-lesson` — Blues shuffle arrangement [rock-blues]
- Y3 W08 · `y3-rock-blues-w08-lesson` — Riff construction [rock-blues]
- Y3 W10 · `y3-rock-blues-w10-lesson` — Phrasing and silence [rock-blues]
- Y3 W03 · `y3-fingerstyle-acoustic-w03-lesson` — Alternating bass [fingerstyle-acoustic]
- Y3 W07 · `y3-fingerstyle-acoustic-w07-lesson` — Percussive accompaniment [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]

### `rhythm.pulse` — Steady pulse (26 mapped lessons)
- Y1 W07 · `y1-w07-lesson` — Strum in time
- Y1 W10 · `y1-w10-lesson` — Make rhythm musical
- Y1 W30 · `y1-w30-lesson` — Sixteenth-note rhythm
- Y1 W40 · `y1-w40-lesson` — Rock rhythm and muting
- Y1 W43 · `y1-w43-lesson` — Comping styles
- Y2 W08 · `y2-w08-lesson` — Palm-muted groove
- Y2 W17 · `y2-w17-lesson` — Blues shuffle 1
- Y2 W18 · `y2-w18-lesson` — Blues shuffle 2
- Y2 W26 · `y2-w26-lesson` — Percussive and muted accents
- Y2 W40 · `y2-w40-lesson` — Jazz swing comping
- Y2 W42 · `y2-w42-lesson` — Bossa nova foundation
- Y3 W05 · `y3-rock-blues-w05-lesson` — Blues shuffle arrangement [rock-blues]
- Y3 W06 · `y3-rock-blues-w06-lesson` — Quarter review: lead tone [rock-blues]
- Y3 W08 · `y3-rock-blues-w08-lesson` — Riff construction [rock-blues]
- Y3 W10 · `y3-rock-blues-w10-lesson` — Phrasing and silence [rock-blues]
- Y3 W12 · `y3-rock-blues-w12-lesson` — Path capstone [rock-blues]
- Y3 W02 · `y3-fingerstyle-acoustic-w02-lesson` — Arpeggio consistency [fingerstyle-acoustic]
- Y3 W03 · `y3-fingerstyle-acoustic-w03-lesson` — Alternating bass [fingerstyle-acoustic]
- Y3 W07 · `y3-fingerstyle-acoustic-w07-lesson` — Percussive accompaniment [fingerstyle-acoustic]
- Y3 W08 · `y3-fingerstyle-acoustic-w08-lesson` — Moving bass lines [fingerstyle-acoustic]
- Y3 W11 · `y3-fingerstyle-acoustic-w11-lesson` — Dynamic arc [fingerstyle-acoustic]
- Y3 W12 · `y3-fingerstyle-acoustic-w12-lesson` — Path capstone [fingerstyle-acoustic]
- Y3 W02 · `y3-jazz-harmony-w02-lesson` — Swing subdivision [jazz-harmony]
- Y3 W07 · `y3-jazz-harmony-w07-lesson` — Bossa pattern [jazz-harmony]
- Y3 W03 · `y3-all-round-musician-w03-lesson` — Sight reading routine [all-round-musician]
- Y3 W10 · `y3-all-round-musician-w10-lesson` — Ensemble preparation [all-round-musician]

### `rhythm.strumming` — Strumming and comping patterns (11 mapped lessons)
- Y1 W07 · `y1-w07-lesson` — Strum in time
- Y1 W43 · `y1-w43-lesson` — Comping styles
- Y2 W08 · `y2-w08-lesson` — Palm-muted groove
- Y2 W17 · `y2-w17-lesson` — Blues shuffle 1
- Y2 W18 · `y2-w18-lesson` — Blues shuffle 2
- Y2 W40 · `y2-w40-lesson` — Jazz swing comping
- Y2 W42 · `y2-w42-lesson` — Bossa nova foundation
- Y3 W05 · `y3-rock-blues-w05-lesson` — Blues shuffle arrangement [rock-blues]
- Y3 W07 · `y3-fingerstyle-acoustic-w07-lesson` — Percussive accompaniment [fingerstyle-acoustic]
- Y3 W07 · `y3-jazz-harmony-w07-lesson` — Bossa pattern [jazz-harmony]
- Y3 W07 · `y3-all-round-musician-w07-lesson` — Arranging texture [all-round-musician]

### `rhythm.subdivision` — Rhythmic subdivision (16 mapped lessons)
- Y1 W07 · `y1-w07-lesson` — Strum in time
- Y1 W10 · `y1-w10-lesson` — Make rhythm musical
- Y1 W30 · `y1-w30-lesson` — Sixteenth-note rhythm
- Y1 W40 · `y1-w40-lesson` — Rock rhythm and muting
- Y1 W43 · `y1-w43-lesson` — Comping styles
- Y2 W08 · `y2-w08-lesson` — Palm-muted groove
- Y2 W17 · `y2-w17-lesson` — Blues shuffle 1
- Y2 W18 · `y2-w18-lesson` — Blues shuffle 2
- Y2 W26 · `y2-w26-lesson` — Percussive and muted accents
- Y2 W40 · `y2-w40-lesson` — Jazz swing comping
- Y2 W42 · `y2-w42-lesson` — Bossa nova foundation
- Y3 W05 · `y3-rock-blues-w05-lesson` — Blues shuffle arrangement [rock-blues]
- Y3 W02 · `y3-fingerstyle-acoustic-w02-lesson` — Arpeggio consistency [fingerstyle-acoustic]
- Y3 W07 · `y3-fingerstyle-acoustic-w07-lesson` — Percussive accompaniment [fingerstyle-acoustic]
- Y3 W02 · `y3-jazz-harmony-w02-lesson` — Swing subdivision [jazz-harmony]
- Y3 W07 · `y3-jazz-harmony-w07-lesson` — Bossa pattern [jazz-harmony]

### `technique.alternate-picking` — Alternate picking (4 mapped lessons)
- Y1 W15 · `y1-w15-lesson` — Pick control and clean tone
- Y1 W31 · `y1-w31-lesson` — Hammer-ons and pull-offs
- Y3 W04 · `y3-rock-blues-w04-lesson` — Legato control [rock-blues]
- Y3 W06 · `y3-rock-blues-w06-lesson` — Quarter review: lead tone [rock-blues]

### `technique.bends` — Pitch bends (5 mapped lessons)
- Y1 W20 · `y1-w20-lesson` — Play with expression
- Y2 W20 · `y2-w20-lesson` — Bends and vibrato
- Y3 W03 · `y3-rock-blues-w03-lesson` — Bends to pitch [rock-blues]
- Y3 W06 · `y3-rock-blues-w06-lesson` — Quarter review: lead tone [rock-blues]
- Y3 W12 · `y3-rock-blues-w12-lesson` — Path capstone [rock-blues]

### `technique.legato` — Legato articulation (4 mapped lessons)
- Y1 W31 · `y1-w31-lesson` — Hammer-ons and pull-offs
- Y3 W04 · `y3-rock-blues-w04-lesson` — Legato control [rock-blues]
- Y3 W06 · `y3-rock-blues-w06-lesson` — Quarter review: lead tone [rock-blues]
- Y3 W12 · `y3-rock-blues-w12-lesson` — Path capstone [rock-blues]

### `technique.string-crossing` — String crossing (3 mapped lessons)
- Y1 W15 · `y1-w15-lesson` — Pick control and clean tone
- Y1 W31 · `y1-w31-lesson` — Hammer-ons and pull-offs
- Y3 W04 · `y3-rock-blues-w04-lesson` — Legato control [rock-blues]

## Findings requiring action

- **Sparse / high-risk coverage:** `instrument.fretting` (1), `instrument.tuning` (2), `fretboard.octaves` (2), `harmony.transitions` (2), `harmony.power-chords` (2), `harmony.barre-chords` (3), `instrument.posture` (3), `technique.string-crossing` (3), `technique.alternate-picking` (4), `technique.legato` (4). A low count is a review signal, not proof of insufficient teaching; some are foundational or intentionally concentrated.
- **Cross-route gaps:** Rock & Blues and Fingerstyle & Acoustic contain the densest route-specific continuation. Jazz & Harmony has comparatively little explicit fretboard mapping and setup coverage because it assumes Year 1–2 preparation; All-Round Musician is intentionally broad. Verify each path does not assume an unprovided skill.
- **Core-to-specialist bridge:** Year 3 route-readiness panels show essential foundations and optional enrichment. Verify the actual week 1–12 lessons either teach, refresh or transparently assume each route skill.
- **Mapping quality:** `arrangement.song-form`, `lead.phrasing`, `performance.recording`, `performance.recovery` and `repertoire.song-learning` have high association counts. Review whether quarter-review and capstone mappings represent direct evidence or generic labels.
- **Assessment caution:** All 35 assessment profiles remain draft. Do not convert mapped lesson counts or completion into automated mastery.

## Required reviewer decisions

1. For each sparse skill, choose **reinforce**, **retain as intentionally concentrated**, **clarify the skill definition**, or **defer** with rationale.
2. For every association, cite the exact objective, exercise, worked example or success criterion that demonstrates the skill.
3. For each Year 3 route, identify guided practice, independent performance, delayed retrieval and changed-context transfer opportunities for every skill it claims to develop.
4. Record prerequisite decisions separately from lesson sequence. A previous week is not automatically a prerequisite; use a hard prerequisite only where the later task cannot reasonably be attempted without the earlier skill.
5. Keep authored exposure, learner practice, observed performance, delayed retention and transfer as separate evidence categories.

**Disposition:** Inventory complete. Qualified instructor / curriculum-owner review is still required before mapping or assessment approval.