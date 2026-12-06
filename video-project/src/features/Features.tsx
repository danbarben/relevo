import React from 'react';
import { AbsoluteFill, Audio, CalculateMetadataFunction, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { inOut, t } from '../spot/kit';
import copy from './copy.json';
import { Calendar, Carers, Cta, Family, Gaps, Joy, Kids, Money, Plan, Problem, Reveal, SceneProps, School } from './scenes';

/* Vídeo de funciones: voz femenina en inglés, sin texto en pantalla salvo "Relevo" y el icono.
   Audio: scripts/tts-edge.py (voz) + scripts/features-audio.mjs (música, efectos y manifest). */

type Clip = { file: string; seconds: number };
type Manifest = { voice: Record<string, Clip>; sfx: Record<string, Clip>; music: Clip | null };
export type FeaturesProps = { manifest: Manifest | null };

const FPS = 30, BEAT = 15, OVERLAP = 14, VO_DELAY = 8;
const SCENES: Record<string, React.FC<SceneProps>> = { problem: Problem, reveal: Reveal, calendar: Calendar, gaps: Gaps, school: School, plan: Plan, money: Money, carers: Carers, family: Family, kids: Kids, joy: Joy, cta: Cta };

/* efectos: [escena, posición 0–1, efecto, volumen] — en los mismos instantes que las animaciones */
const CUES: [string, number, string, number][] = [
  ['problem', 0.03, 'whoosh', 0.35], ['problem', 0.27, 'chime', 0.35], ['problem', 0.5, 'buzz', 0.55], ['problem', 0.62, 'buzz', 0.45], ['problem', 0.8, 'impact', 0.45],
  ['reveal', 0.33, 'impact', 0.9],
  ['calendar', 0.02, 'whoosh', 0.35], ['calendar', 0.3, 'tap', 0.7], ['calendar', 0.4, 'whoosh', 0.4], ['calendar', 0.62, 'chime', 0.45], ['calendar', 0.74, 'pop', 0.6], ['calendar', 0.86, 'tap', 0.6],
  ['gaps', 0.08, 'scan', 0.5], ['gaps', 0.5, 'pop', 0.5], ['gaps', 0.62, 'pop', 0.45],
  ['school', 0.12, 'tap', 0.8], ['school', 0.14, 'whoosh', 0.45], ['school', 0.3, 'scan', 0.5], ['school', 0.52, 'whoosh', 0.45], ['school', 0.62, 'chime', 0.5],
  ['plan', 0.06, 'whoosh', 0.3], ['plan', 0.6, 'pop', 0.5], ['plan', 0.78, 'chime', 0.5],
  ['money', 0.06, 'pop', 0.5], ['money', 0.18, 'pop', 0.5], ['money', 0.3, 'impact', 0.4], ['money', 0.42, 'chime', 0.55], ['money', 0.5, 'whoosh', 0.35],
  ['carers', 0.2, 'whoosh', 0.4], ['carers', 0.3, 'nope', 0.6], ['carers', 0.36, 'whoosh', 0.4], ['carers', 0.46, 'nope', 0.6], ['carers', 0.52, 'whoosh', 0.4], ['carers', 0.64, 'chime', 0.7], ['carers', 0.64, 'impact', 0.35],
  ['family', 0.02, 'pop', 0.4], ['family', 0.1, 'pop', 0.35], ['family', 0.5, 'chime', 0.45],
  ['kids', 0.17, 'tap', 0.7], ['kids', 0.4, 'whoosh', 0.45], ['kids', 0.48, 'pop', 0.6], ['kids', 0.66, 'chime', 0.45],
  ['joy', 0.12, 'pop', 0.5], ['joy', 0.34, 'whoosh', 0.4], ['joy', 0.66, 'impact', 0.55], ['joy', 0.8, 'chime', 0.6],
  ['cta', 0.06, 'chime', 0.6],
];

export const timeline = (m: Manifest | null) => {
  let from = 0;
  return copy.voice.map((v) => {
    const vo = m?.voice[v.id];
    const d = Math.ceil(Math.max(v.min, vo ? vo.seconds * FPS + 30 : 0) / BEAT) * BEAT;
    const item = { id: v.id, S: SCENES[v.id], d, from, vo };
    from += d;
    return item;
  });
};

export const calculateFeaturesMetadata: CalculateMetadataFunction<FeaturesProps> = async () => {
  let manifest: Manifest | null = null;
  try { const r = await fetch(staticFile('audio/features/manifest.json')); if (r.ok) manifest = await r.json(); } catch { manifest = null; }
  const tl = timeline(manifest);
  return { durationInFrames: tl[tl.length - 1].from + tl[tl.length - 1].d, props: { manifest } };
};

/* transiciones que se alternan: círculo que se abre y barrido en diagonal */
const Enter: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => {
  const f = useCurrentFrame();
  const p = i === 0 ? 1 : t(f, 0, OVERLAP + 6, inOut);
  const clip = p >= 1 ? undefined : i % 2
    ? `polygon(0 0, ${p * 260}% 0, ${p * 260 - 60}% 100%, 0 100%)`
    : `circle(${p * 120}% at ${[62, 40, 50, 70][i % 4]}% ${[55, 45, 60, 40][i % 4]}%)`;
  return <AbsoluteFill style={{ clipPath: clip, scale: `${1.1 - p * 0.1}` }}>{children}</AbsoluteFill>;
};

export const Features: React.FC<FeaturesProps> = ({ manifest }) => {
  const f = useCurrentFrame();
  const tl = timeline(manifest);
  const total = tl[tl.length - 1].from + tl[tl.length - 1].d;
  const speaking = (x: number) => Math.max(0, ...tl.map((s) => s.vo ? interpolate(x, [s.from + VO_DELAY - 8, s.from + VO_DELAY, s.from + VO_DELAY + s.vo.seconds * FPS, s.from + VO_DELAY + s.vo.seconds * FPS + 12], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0));
  return (
    <AbsoluteFill style={{ background: '#ced1cb' }}>
      {tl.map((s, i) => (
        <Sequence key={s.id} name={s.id} from={s.from} durationInFrames={s.d + (i < tl.length - 1 ? OVERLAP + 6 : 0)}>
          <Enter i={i}><s.S d={s.d} /></Enter>
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: '#484848', opacity: interpolate(f, [total - 16, total - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />
      {manifest?.music && <Audio src={staticFile(manifest.music.file)} volume={(x) => 1.3 * (0.55 - speaking(x) * 0.33) * interpolate(x, [0, 10, total - 40, total - 1], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />}
      {tl.map((s) => s.vo && (
        <Sequence key={'vo' + s.id} from={s.from + VO_DELAY} layout="none"><Audio src={staticFile(s.vo.file)} volume={1.5} /></Sequence>
      ))}
      {CUES.map(([scene, p, id, vol], i) => {
        const s = tl.find((x) => x.id === scene)!, clip = manifest?.sfx[id];
        return clip ? <Sequence key={i} from={s.from + Math.round(s.d * p)} layout="none"><Audio src={staticFile(clip.file)} volume={vol} /></Sequence> : null;
      })}
    </AbsoluteFill>
  );
};
