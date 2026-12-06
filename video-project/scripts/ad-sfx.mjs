// Efectos del anuncio sobre "Good Days" (Aylex, 94 BPM). Sin tono: no chocan con la tonalidad de la canción.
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
const BEAT = 60 / 94, b = (n) => n * BEAT; // la canción empieza en 64.39 s → pulso 0 = 0 s; caída en pulso 8
const mix = buf(25);
const whoosh = (at, v) => { let lp = 0, lp2 = 0; add(mix, at - 0.35, 0.7, (t, p) => { const k = 0.03 + 0.4 * Math.sin(Math.PI * p) ** 2; lp += k * (rnd() - lp); lp2 += k * (lp - lp2); return v * lp2 * Math.sin(Math.PI * p) ** 1.5; }); };
const tick = (at, v) => { let p = 0; add(mix, at, 0.05, (t) => { const x = rnd(), h = x - p; p = x; return v * h * Math.exp(-t * 120); }); };
const thud = (at, v) => { let ph = 0; add(mix, at, 0.5, (t) => { ph += TAU * (40 + 90 * Math.exp(-t * 25)) / SR; return v * Math.exp(-t * 7) * Math.sin(ph) + v * 0.3 * rnd() * Math.exp(-t * 30); }); };
const swell = (at, dur, v) => add(mix, at - dur, dur, (t, p) => v * rnd() * p ** 3);
// gancho: golpes secos en cada corte y en cada palabra
[3, 5, 6, 7].forEach((n) => thud(b(n), 0.5)); whoosh(b(3), 0.35); swell(b(8), b(2), 0.25);
thud(b(8), 1); // caída + logo
[12, 14, 20, 24, 26, 31, 33].forEach((n) => whoosh(b(n), 0.4));
// toques en pantalla (calendario 14–20, carers 26–31)
[0.3, 0.4, 0.52, 0.74, 0.86].forEach((p) => tick(b(14) + p * b(6), 0.5));
[0.3, 0.46].forEach((p) => tick(b(26) + p * b(5), 0.45)); thud(b(26) + 0.64 * b(5), 0.4);
thud(b(31), 0.6); thud(b(33), 0.7);
save(dir + 'sfx.wav', mix, 0.8); console.log('ok sfx');
