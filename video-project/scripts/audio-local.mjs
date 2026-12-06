// Música y efectos sintetizados aquí + voz neuronal gratuita (scripts/tts-edge.py, necesita conexión). Sin clave.
// Escribe public/audio/manifest.json. scripts/audio.mjs (ElevenLabs) lo sustituye cuando haya clave.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const dir = root + 'public/audio/local/'; mkdirSync(dir, { recursive: true });
const VOICE = process.env.VOICE || 'en-US-AvaMultilingualNeural';
execFileSync(root + '.venv/Scripts/python.exe', [root + 'scripts/tts-edge.py', VOICE, dir], { stdio: 'inherit' });

/* edge-tts entrega MP3 a 48 kbit/s constantes */
const mp3Seconds = (f) => readFileSync(f).length * 8 / 48000;
const copy = JSON.parse(readFileSync(root + 'src/spot/copy.json', 'utf8'));
const manifest = { voice: {}, sfx: {}, music: null };
for (const s of copy.voice) manifest.voice[s.id] = { file: `audio/local/vo-${s.id}.mp3`, seconds: mp3Seconds(dir + `vo-${s.id}.mp3`) };

// misma regla de tiempos que la composición (cortes cada 15 fotogramas = 1 pulso a 120 BPM)
const MIN = { hook: 135, math: 180, reveal: 105, calendar: 240, ask: 210, school: 150, plan: 135, family: 150, life: 180, cta: 135 };
let acc = 0; const start = {}, len = {};
for (const [id, m] of Object.entries(MIN)) { const d = Math.ceil(Math.max(m, manifest.voice[id].seconds * 30 + 24) / 15) * 15; start[id] = acc / 30; len[id] = d / 30; acc += d; }
const TOTAL = acc / 30;

const SR = 44100, TAU = Math.PI * 2;
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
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
const pad = (b, at, dur, notes, vol) => notes.forEach((n, k) => { const f = note(n); add(b, at, dur + 0.6, (t) => { const env = Math.min(1, t / 0.5) * Math.min(1, Math.max(0, (dur + 0.6 - t) / 0.6)); return vol * env * (Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * f * 1.004 * t) + 0.18 * Math.sin(TAU * f * 2 * t)); }, (k - 1) * 0.35); });
const pluck = (b, at, n, vol, pan) => { const f = note(n); add(b, at, 0.6, (t) => vol * Math.exp(-t * 9) * (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * f * 3.93 * t) * Math.exp(-t * 20)) * Math.min(1, t / 0.004), pan); };
const kick = (b, at, vol) => { let ph = 0; add(b, at, 0.32, (t) => { ph += TAU * (48 + 110 * Math.exp(-t * 28)) / SR; return vol * Math.exp(-t * 11) * Math.sin(ph); }); };
const clap = (b, at, vol) => { let lp = 0; add(b, at, 0.2, (t) => { const x = rnd(); lp += 0.35 * (x - lp); return vol * (x - lp) * (t < 0.03 ? ((t % 0.01) < 0.005 ? 1 : 0.3) : Math.exp(-(t - 0.03) * 26)); }); };
const hat = (b, at, vol, pan) => { let p = 0; add(b, at, 0.06, (t) => { const x = rnd(), h = x - p; p = x; return vol * h * Math.exp(-t * 90); }, pan); };
const bass = (b, at, dur, n, vol) => { const f = note(n); add(b, at, dur, (t) => vol * Math.min(1, t / 0.01) * Math.min(1, (dur - t) / 0.05) * Math.tanh(1.8 * Math.sin(TAU * f * t))); };

/* música: tensión hasta la revelación, luego luz */
const mus = buf(TOTAL + 0.2), drop = start.reveal + len.reveal * 0.32;
for (let s = 0; s < drop; s += 4) pad(mus, s, Math.min(4, drop - s), s % 8 < 4 ? [45, 52, 60] : [41, 48, 57], 0.07);
for (let s = 0; s < drop - 0.2; s += 0.5) { hat(mus, s, s % 1 ? 0.07 : 0.13, s % 1 ? 0.5 : -0.5); if (s > start.math) { bass(mus, s, 0.22, s % 8 < 4 ? 33 : 29, 0.13); if (s % 2 === 0) kick(mus, s, 0.35); } }
add(mus, drop - 2, 2, (t, p) => rnd() * 0.16 * p * p * p);
const prog = [[48, [60, 64, 67], [72, 76, 79, 76]], [43, [59, 62, 67], [74, 79, 83, 79]], [45, [60, 64, 69], [72, 76, 81, 76]], [41, [60, 65, 69], [72, 77, 81, 77]]];
const lifeAt = start.life, warm = start.life + len.life * 0.56, end = start.cta + 1.2;
for (let i = 0, s = drop; s < end; i++, s += 2) {
  const [root_, chord, arp] = prog[i % 4], d = Math.min(2, end - s), calm = s >= lifeAt - 0.5 && s < warm - 0.3;
  pad(mus, s, d, chord, 0.085);
  for (let b = 0; b < d - 0.01; b += 0.5) {
    const q = Math.round(b / 0.5);
    if (!calm) { kick(mus, s + b, 0.5); if (q % 2) clap(mus, s + b, 0.2); bass(mus, s + b + 0.25, 0.22, root_ - 12, 0.2); hat(mus, s + b + 0.25, 0.12, 0.4); }
    pluck(mus, s + b, arp[q % 4], calm ? 0.12 : 0.16, q % 2 ? 0.45 : -0.45);
    if (!calm) pluck(mus, s + b + 0.25, arp[(q + 2) % 4] - 12, 0.08, q % 2 ? -0.3 : 0.3);
  }
}
kick(mus, end, 0.6); pad(mus, end, Math.max(1.5, TOTAL - end - 0.4), [48, 60, 64, 67, 72], 0.11); [72, 76, 79, 84].forEach((n, i) => pluck(mus, end + i * 0.12, n, 0.2, i % 2 ? 0.4 : -0.4));
/* eco suave para dar espacio */
for (let c = 0; c < 2; c++) { const d = Math.floor(SR * (c ? 0.375 : 0.25)); for (let i = d; i < mus[c].length; i++) mus[c][i] += mus[c][i - d] * 0.22; }
save(dir + 'music.wav', mus, 0.85);
manifest.music = { file: 'audio/local/music.wav', seconds: TOTAL };

/* efectos */
const fx = (id, sec, peak, fn) => { const b = buf(sec); fn(b); save(dir + `sfx-${id}.wav`, b, peak); manifest.sfx[id] = { file: `audio/local/sfx-${id}.wav`, seconds: sec }; };
fx('whoosh', 0.8, 0.6, (b) => { let lp = 0, lp2 = 0; add(b, 0, 0.8, (t, p) => { const k = 0.02 + 0.4 * Math.sin(Math.PI * p) ** 2; lp += k * (rnd() - lp); lp2 += k * (lp - lp2); return lp2 * Math.sin(Math.PI * p) ** 1.5; }); });
fx('tap', 0.25, 0.7, (b) => { add(b, 0, 0.25, (t) => Math.sin(TAU * 1500 * t) * Math.exp(-t * 60) + 0.5 * Math.sin(TAU * 620 * t) * Math.exp(-t * 35)); });
fx('impact', 1.8, 0.9, (b) => { let ph = 0, lp = 0; add(b, 0, 1.8, (t) => { ph += TAU * (38 + 90 * Math.exp(-t * 9)) / SR; lp += 0.08 * (rnd() - lp); return Math.sin(ph) * Math.exp(-t * 2.6) + lp * Math.exp(-t * 5) * 1.4; }); [84, 91].forEach((n) => add(b, 0.02, 1.7, (t) => 0.08 * Math.sin(TAU * note(n) * t) * Math.exp(-t * 3))); });
fx('chime', 1.2, 0.7, (b) => { pluck(b, 0, 79, 0.8, -0.2); pluck(b, 0.14, 86, 0.8, 0.2); add(b, 0.14, 1, (t) => 0.2 * Math.sin(TAU * note(91) * t) * Math.exp(-t * 4)); });
fx('buzz', 1.5, 0.55, (b) => { add(b, 0, 1.5, (t) => ((t % 0.7) < 0.45 ? 1 : 0) * Math.tanh(3 * Math.sin(TAU * 155 * t)) * (0.7 + 0.3 * Math.sin(TAU * 31 * t)) * Math.min(1, (t % 0.7) / 0.02)); });

writeFileSync(root + 'public/audio/manifest.json', JSON.stringify(manifest, null, 2));
console.log('audio local listo ·', TOTAL.toFixed(1), 's');
