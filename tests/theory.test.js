import test from 'node:test';
import assert from 'node:assert/strict';
import { midi, nameOf, label, freq, fromFreq, scale, chord, interval, detectChord, transpose, inScale, noteIndex } from '../src/theory.js';

test('A4 is midi 69 at 440 Hz', () => { assert.equal(midi('A', 4), 69); assert.equal(freq(69), 440); });
test('middle C', () => { assert.equal(midi('C', 4), 60); assert.ok(Math.abs(freq(60) - 261.6256) < 1e-3); });
test('octave doubles frequency', () => assert.ok(Math.abs(freq(81) / freq(69) - 2) < 1e-12));
test('names round trip', () => { for (let m = 12; m < 120; m++) { const { name, octave } = nameOf(m); assert.equal(midi(name, octave), m); } });
test('label', () => assert.equal(label(61), 'C#4'));
test('unknown note throws', () => assert.throws(() => noteIndex('H'), /Unknown note: H/));
test('fromFreq finds note and cents', () => { assert.deepEqual(fromFreq(440), { midi: 69, cents: 0 }); const f = fromFreq(freq(60) * 2 ** (20 / 1200)); assert.equal(f.midi, 60); assert.equal(f.cents, 20); });
test('C major scale', () => assert.deepEqual(scale('C', 'major').map(label), ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5']));
test('A minor shares notes with C major', () => assert.deepEqual(scale('A', 'minor').slice(0, 7).map((m) => nameOf(m).name).sort(), ['A', 'B', 'C', 'D', 'E', 'F', 'G']));
test('unknown scale throws', () => assert.throws(() => scale('C', 'wobble'), /Unknown scale/));
test('chords', () => { assert.deepEqual(chord('C', 'major').map(label), ['C4', 'E4', 'G4']); assert.deepEqual(chord('A', 'min7').map((m) => nameOf(m).name), ['A', 'C', 'E', 'G']); });
test('intervals', () => { assert.equal(interval(60, 67), 'perfect 5th'); assert.equal(interval(60, 64), 'major 3rd'); assert.equal(interval(60, 72), 'octave'); assert.equal(interval(60, 60), 'unison'); assert.equal(interval(67, 60), 'perfect 5th'); });
test('detect chord from any inversion', () => { assert.equal(detectChord([64, 67, 72]), 'C major'); assert.equal(detectChord([57, 60, 64, 67]), 'A min7'); assert.equal(detectChord([60, 61]), null); });
test('transpose and inScale', () => { assert.deepEqual(transpose([60, 64], 2), [62, 66]); assert.equal(inScale(64, 'C', 'major'), true); assert.equal(inScale(61, 'C', 'major'), false); assert.equal(inScale(54, 'C', 'pentatonic'), false); });
