# Tonekit

A small piano that knows theory. Pick a root and a scale to light up the notes that belong to it, tap keys to hear them, and see which chord you are holding.

![Tonekit](docs/screenshots/piano.png)

## Theory
`src/theory.js` works in MIDI numbers. Frequency is `440 * 2^((m - 69) / 12)`, and the reverse gives the nearest note with its offset in cents. Scales and chords are lists of semitone steps. Chord detection tries every note as the root, so inversions are found.

## Tests
A4 and middle C, octave doubling, name round trips, cents, scale and chord spelling, interval names in both directions, detection of inversions, transposing and scale membership.

## Run
```
npm test
npm start   # http://localhost:8815
```
Sound uses the Web Audio API and starts after the first click.
