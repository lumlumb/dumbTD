"""The music: one original song per stage, in the style of old game consoles. web/js/music.js plays it.

Every song has five voices: lead, a quiet second lead, arpeggio, bass and drums. Time is counted in steps (sixteenth
notes), 16 to a bar, or 12 in the songs that sway like a waltz.

bpm      beats per minute; a beat is 4 steps.
parts    the tunes by name. A part is (chords, lead): a chord per bar, and the lead with its bars separated by |.
         A lead note is NAME:STEPS, such as C5:4 or F#4:2; without a number it lasts 2 steps. _ is silence.
order    which parts are played one after the other; then the song starts again. A small letter plays the part without
         its lead and with softer drums, so the ear gets a rest.
bass     what the bass plays in each bar, a sign per step: 1, 3, 5 = that note of the chord, 8 = an octave up,
         - = hold the note, . = silence.
arp      the same for the arpeggio, which counts the notes of the chord upwards: 1 2 3, 4 = an octave above 1, and so on.
kick, snare, hat   a sign per step: x = hit, o = soft hit, . = nothing.
duty     how the lead sounds: 0.5 = full and hollow, 0.25 = bright, 0.125 = thin and nasal.
"""

import re

NOTES = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
CHORDS = {
    "": (0, 4, 7), "m": (0, 3, 7), "dim": (0, 3, 6), "sus": (0, 5, 7), "5": (0, 7, 12),
    "7": (0, 4, 7, 10), "m7": (0, 3, 7, 10), "maj7": (0, 4, 7, 11), "add9": (0, 4, 7, 14), "madd9": (0, 3, 7, 14),
}  # fmt: skip


def pitch(name):
    """C4 is 60, as in MIDI. Sharps are written #, flats b."""
    letter, sign, octave = re.fullmatch(r"([A-G])([#b]?)(\d)", name).groups()
    return NOTES[letter] + {"#": 1, "b": -1, "": 0}[sign] + 12 * (int(octave) + 1)


def chord(name):
    """The root between E2 (40) and D#3 (51), and the steps from it to the other notes."""
    letter, sign, kind = re.fullmatch(r"([A-G])([#b]?)(.*)", name).groups()
    root = NOTES[letter] + {"#": 1, "b": -1, "": 0}[sign]
    return [40 + (root - 40) % 12, *CHORDS[kind][1:]]


def lead_bars(text):
    """[[note, steps], ...] per bar; note 0 is silence."""
    bars = []
    for bar in text.split("|"):
        notes = [(n.partition(":")[0], int(n.partition(":")[2] or 2)) for n in bar.split()]
        bars.append([[0 if name == "_" else pitch(name), steps] for name, steps in notes])
    return bars


def song(stage, bpm, parts, order, bass, arp, kick, snare, hat, duty, bar=16):
    return {
        "stage": stage, "bpm": bpm, "bar": bar, "order": order, "bass": bass, "arp": arp,
        "kick": kick, "snare": snare, "hat": hat, "duty": duty,
        "parts": {
            name: {"chords": [chord(c) for c in chords.split()], "lead": sum(lead_bars(lead), [])}
            for name, (chords, lead) in parts.items()
        },
    }  # fmt: skip


SONGS = [
    # Setting out at night: a brave little march
    song(
        "night", 116,
        dict(
            A=(
                "Am F C G Am F G Am",
                "A4:4 C5 E5 D5:4 C5 B4 | A4:4 F4 A4 C5:6 _ | G4:4 C5 E5 D5:4 E5 C5 | D5:6 B4 G4:4 B4:4 |"
                "A4:4 C5 E5 A5:4 G5 E5 | F5:4 E5 C5 A4:6 _ | B4 C5 D5:4 G5:4 D5 B4 | A4:12 _:4",
            ),
            B=(
                "F G Em Am F G C E",
                "C5:6 A4 F5:4 E5 C5 | D5:6 B4 G5:4 F5 D5 | E5:6 G5 B4:4 E5:4 | C5 B4 A4:4 E5:8 |"
                "F5:4 E5 D5 C5:4 A4 C5 | B4 D5 G5:4 F5 E5 D5 B4 | E5:4 G5:4 C5:6 _ | B4:4 G#4 B4 E5:4 D5 B4",
            ),
        ),
        "AABAaB", "1-.18-.11-.15-8-", "1.2.3.2.4.3.2.3.", "x.....x.x.......", "....x.......x..o", "o.x.o.x.o.x.o.x.", 0.25,
    ),
    # Sneaking trolls: a sly, bouncing tune in the mud
    song(
        "forest", 100,
        dict(
            A=(
                "Dm Dm G Dm Dm C G Dm",
                "D4 _ D4 F4 A4:3 _:1 G4 F4 | E4 F4 D4 _ A3:4 _:4 | G4 _ G4 B4 D5:3 _:1 B4 G4 | A4 F4 D4 _ D4:4 _:4 |"
                "D4 _ D4 F4 A4:3 _:1 C5 A4 | G4 E4 C4 E4 G4:4 _:4 | B4 A4 G4 B4 D5 B4 A4 G4 | F4 E4 D4 _ D4:4 _:4",
            ),
            B=(
                "Bb C Dm Dm Bb C A7 A7",
                "D5:4 Bb4 D5 F5:4 D5 Bb4 | E5:4 C5 E5 G5:4 E5 C5 | F5 E5 D5 A4 D5:4 _:4 | A4 _ F4 _ D4:4 _:4 |"
                "D5:4 Bb4 D5 F5:4 D5 Bb4 | E5 D5 C5 E5 G5:6 _ | A5:4 G5 E5 C#5:4 E5 C#5 | A4 _ C#5 _ E5:4 _:4",
            ),
        ),
        "AABAaBA", "1..1..5.1..1.35.", "..2...3...2...4.", "x.....x...x.....", "....x.......x...", "x.oox.oox.oox.oo", 0.5,
    ),
    # Orc drums over a hot plain
    song(
        "barrens", 124,
        dict(
            A=(
                "E E F E E Dm F E",
                "E4:3 F4:3 G#4 A4:3 G#4:3 F4 | G#4:3 F4:3 E4 E4:4 _:4 | F4:3 G#4:3 A4 C5:3 B4:3 A4 | B4:3 A4:3 G#4 E4:4 _:4 |"
                "E4:3 G#4:3 B4 C5:3 B4:3 G#4 | A4:3 F4:3 D4 F4:4 A4:4 | C5:3 B4:3 A4 A4:3 G#4:3 F4 | E4:10 _:6",
            ),
            B=(
                "Am G F E Am G F E",
                "E5:6 D5 C5:4 B4 A4 | D5:6 C5 B4:4 A4 G4 | C5:6 B4 A4:4 G#4 F4 | G#4 B4 E5:4 B4:4 G#4:4 |"
                "A4 C5 E5:4 E5 F5 E5 C5 | D5 B4 G4:4 D5 E5 D5 B4 | C5 A4 F4:4 C5 D5 C5 A4 | B4:3 C5:3 B4 G#4:4 E4:4",
            ),
        ),
        "AABBaAB", "1..1..1.1..1.15.", "1..2..3.4..3..2.", "x..x..x.x..x..x.", "....x.......x.xo", "..x...x...x...x.", 0.125,
    ),
    # A waltz for skeletons
    song(
        "graveyard", 138,
        dict(
            A=(
                "Cm G Fm G Cm Ab G Cm",
                "G4:4 C5:4 Eb5:4 | D5:4 C5:4 B4:4 | C5:4 Ab4:4 F4:4 | G4:8 _:4 |"
                "G4:4 C5:4 Eb5:4 | Eb5:4 D5:2 C5:2 Ab4:4 | G4:4 B4:4 D5:4 | C5:8 _:4",
            ),
            B=(
                "Ab Bb Eb Cm Fm Cm D7 G",
                "C5:6 Bb4 Ab4:4 | D5:6 C5 Bb4:4 | Eb5:4 G5:4 Bb4:4 | C5:8 _:4 |"
                "Ab4:2 C5:2 F5:4 Eb5:4 | G4:2 C5:2 Eb5:4 D5:4 | F#5:4 Eb5:4 C5:4 | B4:4 D5:4 G5:4",
            ),
            C=(
                "Cm G Cm G Fm Cm G Cm",
                "C5 B4 C5 D5 Eb5 C5 | B4 A4 B4 D5 G5:4 | Eb5 D5 Eb5 F5 G5 Eb5 | D5 B4 G4 B4 D5:4 |"
                "F5 Eb5 C5 Ab4 F4 Ab4 | G4 C5 Eb5 G5 Eb5 C5 | D5 F5 D5 B4 G4 B4 | C5:8 _:4",
            ),
        ),
        "AABACaBC", "1---....5...", "....2.3.4.3.", "x...........", "....o...o...", "....x...x...", 0.5, bar=12,
    ),
    # Snow and wide mountains: slow and clear, with bells
    song(
        "mountains", 92,
        dict(
            A=(
                "D A Bm G D A G A",
                "F#5:6 E5 D5:8 | E5:4 C#5:4 A4:8 | D5:6 C#5 B4:4 F#5:4 | D5:4 B4:4 G4:8 |"
                "A4:4 D5:4 F#5:8 | E5:4 A5:4 E5:4 C#5:4 | B4:4 D5:4 G5:4 F#5 D5 | E5:12 _:4",
            ),
            B=(
                "G A F#m Bm Em F#m G A",
                "B5:6 A5 G5:4 D5:4 | A5:6 G5 E5:4 C#5:4 | A5:4 F#5:4 C#5:4 E5:4 | D5:8 F#5:8 |"
                "G5:6 F#5 E5:4 B4:4 | F#5:6 E5 C#5:4 A4:4 | B4:4 D5:4 G5:4 B5:4 | A5:8 E5:4 _:4",
            ),
        ),
        "aAABaAB", "1-------5---8---", "1.2.3.4.5.4.3.2.", "x.........x.....", "........o.......", "....o.......o...", 0.5,
    ),
    # Old stones that still remember: a riddle in sixes
    song(
        "ruins", 108,
        dict(
            A=(
                "Gm7 Gm7 Ebmaj7 F Gm7 Cm Dm Gm",
                "D5:6 _:2 Bb4 C5 | D5:4 F5:2 D5:2 Bb4:4 | G4:6 _:2 Bb4 D5 | C5:8 A4:4 |"
                "D5:6 _:2 F5 G5 | Eb5:4 D5:2 C5:2 G4:4 | A4:4 C5:2 D5:2 F4:4 | G4:8 _:4",
            ),
            B=(
                "Cm F Bb Eb Cm D7 Gm Gm",
                "Eb5:2 G5:2 C5:4 G4:4 | F5:2 A5:2 C5:4 A4:4 | D5:2 F5:2 Bb5:4 F5:4 | G5:8 Eb5:4 |"
                "G5:4 F5:2 Eb5:2 C5:4 | F#5:4 Eb5:2 D5:2 A4:4 | Bb4:2 D5:2 G5:4 D5:4 | G5:8 _:4",
            ),
        ),
        "aAABaBA", "1-----5-8-..", "1.3.2.4.3.2.", "x.....x.....", "......o.....", "x.o.x.o.x.o.", 0.25, bar=12,
    ),
    # Machines on the march
    song(
        "city", 140,
        dict(
            A=(
                "Fm Fm Db Eb Fm Fm Db C",
                "F4 F4 Ab4 F4 C5:4 Bb4 Ab4 | G4 Ab4 F4 _ C4:4 F4:4 | Db5 Db5 C5 Ab4 F4:4 Ab4:4 | Bb4 Bb4 G4 Bb4 Eb5:6 _ |"
                "F5 F5 Eb5 C5 Ab4:4 C5:4 | F4 Ab4 C5 Eb5 F5:6 _ | Db5 F5 Ab5:4 F5:4 Db5:4 | E5 C5 G4 C5 E5:4 _:4",
            ),
            B=(
                "Bbm Fm Bbm Fm Db Eb C C",
                "F5:6 Db5 Bb4:4 Db5:4 | C5:6 Ab4 F4:4 Ab4:4 | F5:4 Gb5 F5 Db5:4 Bb4:4 | C5:8 Ab4 C5 F5:4 |"
                "Ab5:6 F5 Db5:4 F5:4 | G5:6 Eb5 Bb4:4 Eb5:4 | E5 G5 E5 C5 G4 C5 E5 G5 | C5:4 Db5 C5 Bb4 G4 E4:4",
            ),
        ),
        "AABAaBB", "1.1.8.1.1.1.8.5.", "1.1.2.1.3.1.2.1.", "x...x...x...x...", "....x.......x...", "..x...x...x...xx", 0.25,
    ),
    # Demons: fast and mean
    song(
        "lava", 152,
        dict(
            A=(
                "Em Em F Em Em G F# B",
                "E4 E4 G4 E4 Bb4:4 A4 G4 | E4 E4 G4 A4 B4:4 _:4 | C5 C5 A4 F4 C5:4 A4 F4 | G4 F#4 E4 _ E4:4 _:4 |"
                "E5 E5 D5 B4 G4:4 B4:4 | D5 D5 B4 G4 D5:4 G5:4 | F#5:4 E5 C#5 A#4:4 C#5:4 | D#5:6 B4 F#4:4 B4:4",
            ),
            B=(
                "C D Em Em C D B B",
                "G5:6 E5 C5:4 E5:4 | F#5:6 D5 A4:4 D5:4 | E5 F#5 G5 E5 B5:4 G5:4 | E5:8 B4:4 _:4 |"
                "C5 E5 G5 E5 C5 E5 G5 A5 | A5 F#5 D5 F#5 A5 F#5 D5 A4 | B4 D#5 F#5 D#5 B5:4 A5:4 | F#5:4 D#5:4 B4:6 _",
            ),
        ),
        "AABAaBB", "1.111.111.111.58", "1.4.3.4.2.4.3.4.", "x..xx.x.x..xx.x.", "....x.......x..o", "x.x.x.x.x.x.x.x.", 0.125,
    ),
    # Floating in the void: nothing here stands still
    song(
        "islands", 112,
        dict(
            A=(
                "Bmadd9 Gmaj7 Em7 F#sus Bmadd9 Gmaj7 A F#",
                "F#5:8 C#5:4 | D5:4 B4:8 | G5:6 F#5 D5:4 | C#5:8 B4:4 |"
                "F#5:8 B5:4 | A5:2 F#5:2 D5:8 | E5:4 C#5:4 A4:4 | A#4:8 _:4",
            ),
            B=(
                "Gmaj7 Dmaj7 Cmaj7 Bm7 Gmaj7 Dmaj7 C#dim F#",
                "B4:2 D5:2 F#5:8 | A4:2 C#5:2 F#5:8 | G4:2 B4:2 E5:8 | D5:4 A5:4 F#5:4 |"
                "G5:2 F#5:2 D5:4 B4:4 | F#5:2 E5:2 C#5:4 A4:4 | G5:4 E5:4 C#5:4 | F#5:8 A#4:4",
            ),
        ),
        "aAABaAB", "1-------5---", "1.2.3.4.5.6.", "x...........", "......o.....", "......o...o.", 0.5, bar=12,
    ),
    # The last climb: the tune of the first stage comes back in the middle, a head taller
    song(
        "peak", 148,
        dict(
            A=(
                "Dm Bb C Dm Dm Bb Gm A",
                "D5:6 A4 D5:4 F5:4 | F5:3 E5:3 D5 Bb4:8 | E5:6 C5 E5:4 G5:4 | F5:3 E5:3 C5 D5:6 _ |"
                "A5:6 F5 D5:4 F5:4 | Bb5:3 A5:3 F5 D5:8 | G5:4 Bb5 A5 G5:4 D5:4 | E5:4 C#5:4 A4:6 _",
            ),
            B=(
                "Dm Bb F C Dm Bb C Dm",
                "D5:4 F5 A5 G5:4 F5 E5 | D5:4 Bb4 D5 F5:6 _ | C5:4 F5 A5 G5:4 A5 F5 | G5:6 E5 C5:4 E5:4 |"
                "D5:4 F5 A5 D6:4 C6 A5 | Bb5:4 A5 F5 D5:6 _ | E5 F5 G5:4 C6:4 G5 E5 | D5:12 _:4",
            ),
            C=(
                "Bb C Am Dm Gm Bb A A",
                "D5 F5 Bb5:4 A5 F5 D5 F5 | E5 G5 C6:4 Bb5 G5 E5 G5 | C5 E5 A5:4 G5 E5 C5 E5 | F5:4 A5:4 D5:8 |"
                "Bb5:6 A5 G5:4 D5:4 | F5:6 D5 Bb4:4 D5:4 | E5 A4 C#5 E5 A5 G5 E5 C#5 | A5:8 A4:4 _:4",
            ),
        ),
        "AACBaCAB", "1.111.118.111.55", "1.2.3.4.5.4.3.2.", "x..x..x.x..x..xx", "....x.......x..x", "x.o.x.o.x.o.x.o.", 0.25,
    ),
]
