// Música + efectos del anuncio (RelevoAd), mezclados en una sola pista sobre la misma rejilla de 120 BPM.
import { writeFileSync, mkdirSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const dir = root + 'public/audio/ad/'; mkdirSync(dir, { recursive: true });
const SR = 44100, TAU = Math.PI * 2;
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const buf = (sec) => [new Float32Array(Math.ceil(sec * SR)), new Float32Array(Math.ceil(sec * SR))];
const add = (b, at, dur, fn, pan = 0) => { const a = Math.floor(at * SR), n = Math.floor(dur * SR); for (let i = 0; i < n && a + i < b[0].length; i++) { if (a + i < 0) continue; const v = fn(i / SR, i / n); b[0][a + i] += v * (1 - Math.max(0, pan)); b[1][a + i] += v * (1 + Math.min(0, pan)); } };
const note = (n) => 440 * Math.pow(2, (n - 69) / 12);
const save = (file, b, peak) => {
  let m = 0; for (const c of b) for (const v of c) m = Math.max(m, Math.abs(v)); const g = peak / (m || 1);
  const n = b[0].length, w = Buffer.alloc(44 + n * 4);
  w.write('RIFF', 0); w.writeUInt32LE(36 + n * 4, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(2, 22); w.writeUInt32LE(SR, 24); w.writeUInt32LE(SR * 4, 28); w.writeUInt16LE(4, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) for (let c = 0; c < 2; c++) w.writeInt16LE(Math.round(Math.max(-1, Math.min(1, b[c][i] * g)) * 32767), 44 + i * 4 + c * 2);
  writeFileSync(file, w);
};

/* instrumentos */
const pad = (b, at, dur, notes, vol) => notes.forEach((n, k) => { const f = note(n); add(b, at, dur + 0.6, (t) => { const env = Math.min(1, t / 0.4) * Math.min(1, Math.max(0, (dur + 0.6 - t) / 0.6)); return vol * env * (Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * f * 1.005 * t) + 0.22 * Math.sin(TAU * f * 2 * t)); }, (k - 1) * 0.35); });
const pluck = (b, at, n, vol, pan) => { const f = note(n); add(b, at, 0.6, (t) => vol * Math.exp(-t * 9) * (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * f * 3.93 * t) * Math.exp(-t * 20)) * Math.min(1, t / 0.004), pan); };
const bell = (b, at, n, vol, pan) => { const f = note(n); add(b, at, 1.2, (t) => vol * Math.exp(-t * 4) * (Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * f * 2.76 * t) * Math.exp(-t * 8)) * Math.min(1, t / 0.003), pan); };
const kick = (b, at, vol) => { let ph = 0; add(b, at, 0.34, (t) => { ph += TAU * (46 + 120 * Math.exp(-t * 30)) / SR; return vol * Math.exp(-t * 10) * Math.sin(ph); }); };
const clap = (b, at, vol) => { let lp = 0; add(b, at, 0.22, (t) => { const x = rnd(); lp += 0.35 * (x - lp); return vol * (x - lp) * (t < 0.03 ? ((t % 0.01) < 0.005 ? 1 : 0.3) : Math.exp(-(t - 0.03) * 24)); }); };
const hat = (b, at, vol, pan) => { let p = 0; add(b, at, 0.06, (t) => { const x = rnd(), h = x - p; p = x; return vol * h * Math.exp(-t * 90); }, pan); };
const bass = (b, at, dur, n, vol) => { const f = note(n); add(b, at, dur, (t) => vol * Math.min(1, t / 0.01) * Math.min(1, (dur - t) / 0.05) * Math.tanh(2 * Math.sin(TAU * f * t))); };
const riser = (b, at, dur, vol) => add(b, at, dur, (t, p) => rnd() * vol * p * p * p + vol * 0.4 * p * p * Math.sin(TAU * (200 + 1400 * p * p) * t));
const TOTAL = 24, B = 0.5, q8 = (s) => Math.round(s / 0.125) * 0.125; // rejilla: corchea
const mix = buf(TOTAL + 0.5);
const drop = 4.5, end = 21;
/* gancho: tensión (La menor) */
for (let s = 0; s < drop; s += 2) pad(mix, s, 2, s % 4 < 2 ? [45, 52, 60] : [41, 48, 57], 0.06);
for (let s = 0; s < drop - 0.01; s += 0.25) { const q = Math.round(s / 0.25); hat(mix, s, q % 2 ? 0.05 : 0.1, q % 2 ? 0.4 : -0.4); if (q % 2 === 0) bass(mix, s, 0.2, s % 4 < 2 ? 33 : 29, 0.13); if (s >= 1.5 && q % 4 === 0) kick(mix, s, 0.35); }
riser(mix, drop - 1.5, 1.5, 0.2);
/* después: Do mayor, luminoso, 4 acordes por compás de 2 s */
const prog = [[48, [60, 64, 67], [72, 76, 79, 84]], [43, [59, 62, 67], [74, 79, 83, 86]], [45, [60, 64, 69], [72, 76, 81, 84]], [41, [60, 65, 69], [72, 77, 81, 84]]];
for (let i = 0, s = drop; s < end - 0.01; i++, s += 2) {
  const [r, chord, arp] = prog[i % 4], d = Math.min(2, end - s);
  pad(mix, s, d, chord, 0.07);
  for (let b = 0; b < d - 0.01; b += 0.25) {
    const q = Math.round(b / 0.25), x = s + b;
    if (q % 2 === 0) kick(mix, x, 0.5);
    if (q % 4 === 2) clap(mix, x, 0.2);
    hat(mix, x, q % 2 ? 0.09 : 0.045, q % 2 ? 0.4 : -0.4);
    if (q % 2 === 1) bass(mix, x, 0.2, r - 12, 0.2);
    if (q % 2 === 0) pluck(mix, x, arp[(q / 2) % 4], 0.13, q % 4 ? 0.45 : -0.45);
  }
}
riser(mix, end - 1, 1, 0.12);
kick(mix, end, 0.6); pad(mix, end, 2.4, [48, 60, 64, 67, 72], 0.11); [72, 76, 79, 84, 88].forEach((n, i) => bell(mix, end + i * 0.125, n, 0.12, i % 2 ? 0.4 : -0.4));
/* efectos en la misma tonalidad y rejilla, bajos en la mezcla */
const whoosh = (at, v) => { let lp = 0, lp2 = 0; add(mix, at - 0.4, 0.8, (t, p) => { const k = 0.02 + 0.35 * Math.sin(Math.PI * p) ** 2; lp += k * (rnd() - lp); lp2 += k * (lp - lp2); return v * lp2 * Math.sin(Math.PI * p) ** 1.5; }); };
const tap = (at, v) => add(mix, at, 0.2, (t) => v * (Math.sin(TAU * note(84) * t) * Math.exp(-t * 60) + 0.4 * Math.sin(TAU * note(72) * t) * Math.exp(-t * 35)));
const pop = (at, v, n = 79) => add(mix, at, 0.3, (t) => v * Math.sin(TAU * note(n) * (1 + 0.6 * Math.exp(-t * 40)) * t) * Math.exp(-t * 20));
const chime = (at, v) => [76, 79, 84].forEach((n, i) => bell(mix, at + i * 0.125, n, v, i % 2 ? 0.3 : -0.3));
const nope = (at, v) => add(mix, at, 0.25, (t) => v * Math.sin(TAU * note(57) * (1 - t * 0.5) * t) * Math.exp(-t * 14));
const impact = (at, v) => { kick(mix, at, v); add(mix, at, 1.2, (t) => v * 0.25 * rnd() * Math.exp(-t * 5)); };
const fr = (frame) => q8(frame / 30);
// gancho
[0.5, 1.0, 1.5, 2.0, 2.5, 3.0].forEach((s, i) => pop(s + 1.5, 0.05, i % 2 ? 76 : 72));
impact(drop + 0.75, 0.55); chime(drop + 0.75, 0.1);
// cortes
[7, 8.5, 12, 14.5, 16, 19.5].forEach((s) => whoosh(s, 0.1));
// calendario (desde 8.5 s, 105 f)
const C = 8.5, cd = 105; tap(C + fr(0.3 * cd), 0.16); tap(C + fr(0.4 * cd), 0.14); tap(C + fr(0.62 * cd), 0.16); chime(C + fr(0.62 * cd), 0.08); pop(C + fr(0.74 * cd), 0.09, 76); tap(C + fr(0.86 * cd), 0.12);
// huecos (12 s, 75 f): pops según el barrido
[0.1, 0.2, 0.3, 0.42, 0.5].forEach((p, i) => pop(12 + q8((0.08 + p * 0.82) * 2.5), 0.07, [72, 74, 76, 79, 81][i]));
// cuidadores (16 s, 105 f)
const K = 16, kd = 105; [0.2, 0.36, 0.52].forEach((p) => whoosh(K + fr(p * kd) + 0.25, 0.06)); nope(K + fr(0.3 * kd), 0.12); nope(K + fr(0.46 * kd), 0.12); chime(K + fr(0.64 * kd), 0.14);
// cubierto (19.5 s)
impact(19.5, 0.35); chime(19.625, 0.08);
for (let c = 0; c < 2; c++) { const d = Math.floor(SR * (c ? 0.375 : 0.25)); for (let i = d; i < mix[c].length; i++) mix[c][i] += mix[c][i - d] * 0.18; }
save(dir + 'mix.wav', mix, 0.85);
console.log('ok', dir + 'mix.wav');
