export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const SCALES = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10], mixolydian: [0, 2, 4, 5, 7, 9, 10], pentatonic: [0, 2, 4, 7, 9], blues: [0, 3, 5, 6, 7, 10] };
export const CHORDS = { major: [0, 4, 7], minor: [0, 3, 7], dim: [0, 3, 6], aug: [0, 4, 8], sus4: [0, 5, 7], maj7: [0, 4, 7, 11], dom7: [0, 4, 7, 10], min7: [0, 3, 7, 10] };
export const INTERVALS = ['unison', 'minor 2nd', 'major 2nd', 'minor 3rd', 'major 3rd', 'perfect 4th', 'tritone', 'perfect 5th', 'minor 6th', 'major 6th', 'minor 7th', 'major 7th', 'octave'];
export const noteIndex = (n) => { const i = NOTES.indexOf(n); if (i < 0) throw new Error('Unknown note: ' + n); return i; };
export const midi = (name, octave) => 12 * (octave + 1) + noteIndex(name);
export const nameOf = (m) => ({ name: NOTES[((m % 12) + 12) % 12], octave: Math.floor(m / 12) - 1 });
export const label = (m) => { const { name, octave } = nameOf(m); return name + octave; };
export const freq = (m, a4 = 440) => a4 * 2 ** ((m - 69) / 12);
export const fromFreq = (f, a4 = 440) => { const m = Math.round(69 + 12 * Math.log2(f / a4)); return { midi: m, cents: Math.round(1200 * Math.log2(f / freq(m, a4))) }; };
export const scale = (root, type, octave = 4) => { if (!SCALES[type]) throw new Error('Unknown scale: ' + type); const r = midi(root, octave); return [...SCALES[type].map((s) => r + s), r + 12]; };
export const chord = (root, type, octave = 4) => { if (!CHORDS[type]) throw new Error('Unknown chord: ' + type); const r = midi(root, octave); return CHORDS[type].map((s) => r + s); };
export const interval = (a, b) => INTERVALS[Math.abs(b - a) % 12 === 0 && a !== b ? 12 : Math.abs(b - a) % 12];
export function detectChord(notes) {
  const pcs = [...new Set(notes.map((n) => ((n % 12) + 12) % 12))];
  for (const root of pcs) { const rel = pcs.map((p) => (p - root + 12) % 12).sort((x, y) => x - y); for (const [t, s] of Object.entries(CHORDS)) if (s.length === rel.length && s.every((v, i) => v === rel[i])) return NOTES[root] + ' ' + t; }
  return null;
}
export const transpose = (ns, k) => ns.map((n) => n + k);
export const inScale = (m, root, type) => SCALES[type].includes(((m - noteIndex(root)) % 12 + 12) % 12);
