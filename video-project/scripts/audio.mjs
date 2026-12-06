// Genera voz, música y efectos con ElevenLabs en public/audio/ y escribe public/audio/manifest.json
// La clave se lee de relevo/video-project/.env  (ELEVENLABS_API_KEY=...)  y nunca se imprime.
//   node scripts/audio.mjs                voz, música y efectos que falten
//   node scripts/audio.mjs --force        lo regenera todo (gasta créditos)
//   node scripts/audio.mjs --voices       lista las voces de la cuenta
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const env = {};
if (existsSync(root + '.env')) for (const l of readFileSync(root + '.env', 'utf8').split(/\r?\n/)) { const m = /^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/.exec(l); if (m) env[m[1]] = m[2].trim(); }
const KEY = process.env.ELEVENLABS_API_KEY || env.ELEVENLABS_API_KEY;
const VOICE = process.env.ELEVENLABS_VOICE_ID || env.ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL';
if (!KEY) { console.error('Falta ELEVENLABS_API_KEY en relevo/video-project/.env'); process.exit(2); }

const api = async (url, body) => {
  const r = await fetch('https://api.elevenlabs.io' + url, { method: body ? 'POST' : 'GET', headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 300)}`);
  return r;
};
if (process.argv.includes('--voices')) { const j = await (await api('/v1/voices')).json(); for (const v of j.voices) console.log(v.voice_id, '·', v.name, '·', Object.values(v.labels || {}).join(', ')); process.exit(0); }

const copy = JSON.parse(readFileSync(root + 'src/spot/copy.json', 'utf8'));
const dir = root + 'public/audio/'; mkdirSync(dir, { recursive: true });
const force = process.argv.includes('--force');
const seconds = f => parseFloat(execFileSync('cmd', ['/c', 'npx', 'remotion', 'ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { cwd: root }).toString().trim());
const make = async (name, fn) => {
  const f = dir + name + '.mp3';
  if (force || !existsSync(f)) writeFileSync(f, Buffer.from(await (await fn()).arrayBuffer()));
  return { file: 'audio/' + name + '.mp3', seconds: seconds(f) };
};

const manifest = { voice: {}, sfx: {}, music: null };
for (let i = 0; i < copy.voice.length; i++) {
  const s = copy.voice[i];
  manifest.voice[s.id] = await make('vo-' + s.id, () => api(`/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
    text: s.text, model_id: 'eleven_multilingual_v2', previous_text: copy.voice[i - 1]?.text, next_text: copy.voice[i + 1]?.text,
    voice_settings: { stability: 0.42, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true },
  }));
  console.log('voz', s.id, manifest.voice[s.id].seconds.toFixed(2) + ' s');
}
for (const s of copy.sfx) {
  try { manifest.sfx[s.id] = await make('sfx-' + s.id, () => api('/v1/sound-generation', { text: s.text, duration_seconds: s.seconds, prompt_influence: 0.5 })); console.log('efecto', s.id); }
  catch (e) { console.log('efecto', s.id, 'no disponible:', e.message); }
}
// la música dura lo que el vídeo (misma regla de tiempos que la composición: cortes cada 15 fotogramas)
const MIN = { hook: 135, math: 180, reveal: 105, calendar: 240, ask: 210, school: 150, plan: 135, family: 150, life: 180, cta: 135 };
const total = Object.entries(MIN).reduce((a, [id, m]) => a + Math.ceil(Math.max(m, manifest.voice[id].seconds * 30 + 24) / 15) * 15, 0);
try { manifest.music = await make('music', () => api('/v1/music?output_format=mp3_44100_128', { prompt: copy.music, music_length_ms: Math.round(total / 30 * 1000) })); console.log('música', manifest.music.seconds.toFixed(1) + ' s'); }
catch (e) { console.log('música no disponible (la API de música requiere un plan de pago):', e.message); }
writeFileSync(dir + 'manifest.json', JSON.stringify(manifest, null, 2));
console.log('listo: public/audio/manifest.json ·', (total / 30).toFixed(1), 's de vídeo');
