// Audio del vídeo de funciones (RelevoFeatures): voz ya generada con tts-edge.py + música y efectos sintetizados aquí.
// Uso: .venv/Scripts/python.exe scripts/tts-edge.py en-US-AvaMultilingualNeural public/audio/features --copy=src/features/copy.json --rate=+4%
//      node scripts/features-audio.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const dir = root + 'public/audio/features/'; mkdirSync(dir, { recursive: true });
const mp3Seconds = (f) => readFileSync(f).length * 8 / 48000; // edge-tts: MP3 a 48 kbit/s constantes
const copy = JSON.parse(readFileSync(root + 'src/features/copy.json', 'utf8'));
const manifest = { voice: {}, sfx: {}, music: null };
for (const s of copy.voice) manifest.voice[s.id] = { file: `audio/features/vo-${s.id}.mp3`, seconds: mp3Seconds(dir + `vo-${s.id}.mp3`) };

// misma regla que src/features/Features.tsx (cortes en pulsos de 15 fotogramas = 120 BPM)
let acc = 0; const start = {}, len = {};
for (const s of copy.voice) { const d = Math.ceil(Math.max(s.min, manifest.voice[s.id].seconds * 30 + 30) / 15) * 15; start[s.id] = acc / 30; len[s.id] = d / 30; acc += d; }
const TOTAL = acc / 30;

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

/* música: tensión en el problema, golpe en la revelación, luz y ritmo después, respiro en "joy", cierre */
const mus = buf(TOTAL + 0.3);
const drop = start.reveal + len.reveal * 0.3;
for (let s = 0; s < drop; s += 4) pad(mus, s, Math.min(4, drop - s), s % 8 < 4 ? [45, 52, 60] : [41, 48, 57], 0.07);
for (let s = 0; s < drop - 0.25; s += 0.25) { // reloj nervioso que se acelera
  const q = Math.round(s / 0.25);
  if (q % 2 === 0 || s > drop - 4) hat(mus, s, q % 4 ? 0.07 : 0.13, q % 2 ? 0.5 : -0.5);
  if (s > 2 && q % 2 === 0) bass(mus, s, 0.2, (s % 8 < 4 ? 33 : 29), 0.12);
  if (s > 4 && q % 4 === 0) kick(mus, s, 0.32);
}
riser(mus, drop - 2.5, 2.5, 0.22);
const prog = [[48, [60, 64, 67], [72, 76, 79, 84]], [43, [59, 62, 67], [74, 79, 83, 86]], [45, [60, 64, 69], [72, 76, 81, 84]], [41, [60, 65, 69], [72, 77, 81, 84]]];
const calmA = start.joy - 0.4, calmB = start.joy + len.joy * 0.55, end = start.cta + 1.0;
for (let i = 0, s = drop; s < end; i++, s += 2) {
  const [r, chord, arp] = prog[i % 4], d = Math.min(2, end - s), calm = s >= calmA && s < calmB;
  pad(mus, s, d, chord, calm ? 0.1 : 0.08);
  for (let b = 0; b < d - 0.01; b += 0.25) {
    const q = Math.round(b / 0.25), x = s + b;
    if (!calm) {
      if (q % 2 === 0) kick(mus, x, 0.55);
      if (q % 4 === 2) clap(mus, x, 0.24);
      hat(mus, x, q % 2 ? 0.1 : 0.05, q % 2 ? 0.4 : -0.4);
      if (q % 2 === 1) bass(mus, x, 0.2, r - 12 + (q === 7 ? 7 : 0), 0.21);
    }
    if (q % 2 === 0) pluck(mus, x, arp[(q / 2) % 4], calm ? 0.12 : 0.15, q % 4 ? 0.45 : -0.45);
    else if (!calm) pluck(mus, x, arp[(q + 1) % 4] - 12, 0.07, q % 4 === 1 ? -0.3 : 0.3);
  }
  if (i % 4 === 3 && !calm) riser(mus, s + 1, 1, 0.06);
}
riser(mus, calmB - 1.6, 1.6, 0.2);
kick(mus, end, 0.65); pad(mus, end, Math.max(1.5, TOTAL - end - 0.4), [48, 60, 64, 67, 72], 0.12); [72, 76, 79, 84, 88].forEach((n, i) => bell(mus, end + i * 0.1, n, 0.16, i % 2 ? 0.4 : -0.4));
for (let c = 0; c < 2; c++) { const d = Math.floor(SR * (c ? 0.375 : 0.25)); for (let i = d; i < mus[c].length; i++) mus[c][i] += mus[c][i - d] * 0.2; }
save(dir + 'music.wav', mus, 0.85);
manifest.music = { file: 'audio/features/music.wav', seconds: TOTAL };

/* efectos */
const fx = (id, sec, peak, fn) => { const b = buf(sec); fn(b); save(dir + `sfx-${id}.wav`, b, peak); manifest.sfx[id] = { file: `audio/features/sfx-${id}.wav`, seconds: sec }; };
fx('whoosh', 0.8, 0.6, (b) => { let lp = 0, lp2 = 0; add(b, 0, 0.8, (t, p) => { const k = 0.02 + 0.4 * Math.sin(Math.PI * p) ** 2; lp += k * (rnd() - lp); lp2 += k * (lp - lp2); return lp2 * Math.sin(Math.PI * p) ** 1.5; }); });
fx('tap', 0.25, 0.7, (b) => { add(b, 0, 0.25, (t) => Math.sin(TAU * 1500 * t) * Math.exp(-t * 60) + 0.5 * Math.sin(TAU * 620 * t) * Math.exp(-t * 35)); });
fx('pop', 0.3, 0.6, (b) => { add(b, 0, 0.3, (t) => Math.sin(TAU * (400 + 900 * Math.exp(-t * 30)) * t) * Math.exp(-t * 22)); });
fx('impact', 1.8, 0.9, (b) => { let ph = 0, lp = 0; add(b, 0, 1.8, (t) => { ph += TAU * (38 + 90 * Math.exp(-t * 9)) / SR; lp += 0.08 * (rnd() - lp); return Math.sin(ph) * Math.exp(-t * 2.6) + lp * Math.exp(-t * 5) * 1.4; }); [84, 91].forEach((n) => add(b, 0.02, 1.7, (t) => 0.08 * Math.sin(TAU * note(n) * t) * Math.exp(-t * 3))); });
fx('chime', 1.2, 0.7, (b) => { pluck(b, 0, 79, 0.8, -0.2); pluck(b, 0.12, 86, 0.8, 0.2); add(b, 0.12, 1, (t) => 0.2 * Math.sin(TAU * note(91) * t) * Math.exp(-t * 4)); });
fx('nope', 0.5, 0.5, (b) => { pluck(b, 0, 62, 0.8, 0); pluck(b, 0.12, 58, 0.8, 0); });
fx('scan', 1.2, 0.35, (b) => { add(b, 0, 1.2, (t, p) => Math.sin(TAU * (500 + 900 * p) * t) * Math.sin(Math.PI * p) * (0.6 + 0.4 * Math.sin(TAU * 18 * t))); });
fx('buzz', 1.5, 0.55, (b) => { add(b, 0, 1.5, (t) => ((t % 0.7) < 0.45 ? 1 : 0) * Math.tanh(3 * Math.sin(TAU * 155 * t)) * (0.7 + 0.3 * Math.sin(TAU * 31 * t)) * Math.min(1, (t % 0.7) / 0.02)); });

writeFileSync(dir + 'manifest.json', JSON.stringify(manifest, null, 2));
console.log('audio listo ·', TOTAL.toFixed(1), 's');
