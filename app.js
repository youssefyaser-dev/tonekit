import { NOTES, SCALES, CHORDS, midi, label, freq, scale, chord, detectChord, inScale, nameOf } from './src/theory.js';
const $ = (id) => document.getElementById(id), FIRST = 48, LAST = 83, KEYS = 'awsedftgyhuj';
let actx, sel = new Set();
$('root').innerHTML = NOTES.map((n) => `<option>${n}</option>`).join(''); $('scale').innerHTML = Object.keys(SCALES).map((n) => `<option>${n}</option>`).join(''); $('chord').innerHTML = Object.keys(CHORDS).map((n) => `<option>${n}</option>`).join('');
$('root').value = 'A'; $('scale').value = 'blues';
const isBlack = (m) => [1, 3, 6, 8, 10].includes(m % 12);
function build() {
  const whites = []; for (let m = FIRST; m <= LAST; m++) if (!isBlack(m)) whites.push(m);
  const W = 100 / whites.length; let html = '';
  whites.forEach((m, i) => (html += `<div class="wk" data-m="${m}" style="left:calc(${i * W}% + 12px * ${1 - i / whites.length} );width:calc(${W}% - 24px / ${whites.length})">${m % 12 === 0 ? label(m) : ''}</div>`));
  for (let m = FIRST; m <= LAST; m++) if (isBlack(m)) { const i = whites.indexOf(m - 1); html += `<div class="bk" data-m="${m}" style="left:calc(${(i + 1) * W}% - ${W * 0.3}% + 4px);width:${W * 0.6}%"></div>`; }
  $('piano').innerHTML = html;
}
function paint() {
  const root = $('root').value, type = $('scale').value;
  document.querySelectorAll('[data-m]').forEach((e) => { const m = +e.dataset.m; e.classList.toggle('hl', inScale(m, root, type)); e.classList.toggle('on', sel.has(m)); });
  const ms = [...sel].sort((a, b) => a - b);
  $('notes').textContent = ms.length ? ms.map(label).join(' ') : scale(root, type).map((m) => nameOf(m).name).join(' ');
  $('det').textContent = ms.length > 2 ? detectChord(ms) || '-' : '-';
  $('hz').textContent = ms.length ? freq(ms.at(-1)).toFixed(1) + ' Hz' : '-';
}
function tone(m, at = 0, dur = 0.6) {
  actx ??= new AudioContext(); const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + at;
  o.type = 'triangle'; o.frequency.value = freq(m); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.05);
}
$('piano').onclick = (e) => { const k = e.target.closest('[data-m]'); if (!k) return; const m = +k.dataset.m; sel.has(m) ? sel.delete(m) : sel.add(m); tone(m); paint(); };
$('playscale').onclick = () => { const s = scale($('root').value, $('scale').value); sel = new Set(); s.forEach((m, i) => { tone(m, i * 0.28, 0.35); setTimeout(() => { sel = new Set([m]); paint(); }, i * 280); }); };
$('playchord').onclick = () => { const c = chord($('root').value, $('chord').value); sel = new Set(c); c.forEach((m) => tone(m, 0, 1.2)); paint(); };
['root', 'scale'].forEach((id) => ($(id).onchange = paint));
document.onkeydown = (e) => { const i = KEYS.indexOf(e.key); if (i >= 0 && !e.repeat) { const m = 60 + i; tone(m); sel = new Set([m]); paint(); } };
$('theme').onclick = () => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? '' : 'dark'; };
build(); paint(); window.__ready = true;
window.__demo = () => { sel = new Set(chord('A', 'min7')); paint(); };
