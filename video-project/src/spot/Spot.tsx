import React from 'react';
import { AbsoluteFill, Audio, CalculateMetadataFunction, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { inOut, t } from './kit';
import { Ask, Calendar, Cta, Family, Hook, Life, Math_, Plan, Reveal, SceneProps, School } from './scenes';

type Clip = { file: string; seconds: number };
export type Manifest = { voice: Record<string, Clip>; sfx: Record<string, Clip>; music: Clip | null };
export type SpotProps = { manifest: Manifest | null };

const FPS = 30, BEAT = 15, OVERLAP = 12, VO_DELAY = 8;
/* duración mínima de cada escena en fotogramas; si la voz es más larga, la escena se alarga */
const SCENES: [string, React.FC<SceneProps>, number][] = [
  ['hook', Hook, 135], ['math', Math_, 180], ['reveal', Reveal, 105], ['calendar', Calendar, 240], ['ask', Ask, 210],
  ['school', School, 150], ['plan', Plan, 135], ['family', Family, 150], ['life', Life, 180], ['cta', Cta, 135],
];
/* efectos de sonido: [escena, posición relativa 0–1, efecto, volumen] */
const CUES: [string, number, string, number][] = [
  ['hook', 0, 'buzz', 0.5], ['hook', 0.34, 'impact', 0.5], ['hook', 0.66, 'whoosh', 0.5], ['math', 0.72, 'impact', 0.55],
  ['reveal', 0.32, 'impact', 0.85], ['calendar', 0.56, 'tap', 0.7], ['calendar', 0.63, 'tap', 0.7], ['calendar', 0.76, 'tap', 0.7], ['calendar', 0.78, 'chime', 0.55],
  ['ask', 0.22, 'tap', 0.7], ['ask', 0.5, 'tap', 0.7], ['ask', 0.66, 'chime', 0.65], ['school', 0.2, 'whoosh', 0.5], ['school', 0.46, 'chime', 0.4],
  ['life', 0.55, 'impact', 0.55], ['cta', 0.08, 'chime', 0.6],
];

export const timeline = (m: Manifest | null) => {
  let from = 0;
  return SCENES.map(([id, S, min]) => {
    const vo = m?.voice[id];
    const d = Math.ceil(Math.max(min, vo ? vo.seconds * FPS + 24 : 0) / BEAT) * BEAT;
    const item = { id, S, d, from, vo };
    from += d;
    return item;
  });
};

export const calculateSpotMetadata: CalculateMetadataFunction<SpotProps> = async () => {
  let manifest: Manifest | null = null;
  try { const r = await fetch(staticFile('audio/manifest.json')); if (r.ok) manifest = await r.json(); } catch { manifest = null; }
  const tl = timeline(manifest);
  return { durationInFrames: tl[tl.length - 1].from + tl[tl.length - 1].d, props: { manifest } };
};

/* transición: la escena nueva se abre en círculo, como el testigo que llega */
const Enter: React.FC<{ first: boolean; children: React.ReactNode }> = ({ first, children }) => {
  const f = useCurrentFrame();
  const p = first ? 1 : t(f, 0, OVERLAP + 6, inOut);
  return <AbsoluteFill style={{ clipPath: p < 1 ? `circle(${p * 115}% at 62% 55%)` : undefined, scale: `${1.08 - p * 0.08}` }}>{children}</AbsoluteFill>;
};

export const Spot: React.FC<SpotProps> = ({ manifest }) => {
  const f = useCurrentFrame();
  const tl = timeline(manifest);
  const total = tl[tl.length - 1].from + tl[tl.length - 1].d;
  /* la música baja cuando habla la voz */
  const speaking = (x: number) => Math.max(0, ...tl.map((s) => s.vo ? interpolate(x, [s.from + VO_DELAY - 8, s.from + VO_DELAY, s.from + VO_DELAY + s.vo.seconds * FPS, s.from + VO_DELAY + s.vo.seconds * FPS + 12], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0));
  return (
    <AbsoluteFill style={{ background: '#0b0819' }}>
      {tl.map((s, i) => (
        <Sequence key={s.id} name={s.id} from={s.from} durationInFrames={s.d + (i < tl.length - 1 ? OVERLAP + 6 : 0)}>
          <Enter first={i === 0}><s.S d={s.d} /></Enter>
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: '#0b0819', opacity: interpolate(f, [total - 14, total - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />
      {manifest?.music && <Audio src={staticFile(manifest.music.file)} volume={(x) => 1.4 * (0.5 - speaking(x) * 0.34) * interpolate(x, [0, 10, total - 40, total - 1], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />}
      {tl.map((s) => s.vo && (
        <Sequence key={'vo' + s.id} from={s.from + VO_DELAY} layout="none"><Audio src={staticFile(s.vo.file)} volume={1.4} /></Sequence>
      ))}
      {CUES.map(([scene, p, id, vol], i) => {
        const s = tl.find((x) => x.id === scene)!, clip = manifest?.sfx[id];
        return clip ? <Sequence key={i} from={s.from + Math.round(s.d * p)} layout="none"><Audio src={staticFile(clip.file)} volume={vol} /></Sequence> : null;
      })}
    </AbsoluteFill>
  );
};
