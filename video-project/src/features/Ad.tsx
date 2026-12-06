import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { back, inOut, t } from '../spot/kit';
import { FONT, RelevoMark } from './parts';
import { Calendar, Carers, Gaps } from './scenes';
import { D } from './simple';

/* Anuncio de Relevo: 24 s sobre "Good Days" (Aylex, freetouse.com), 94 BPM. Todo cae en pulsos de la canción:
   la música entra 8 pulsos antes de la caída y la caída coincide con el logo.
   Vídeo de stock: Vecteezy (licencia gratuita con atribución). Efectos sin tono: scripts/ad-sfx.mjs → public/audio/ad/sfx.wav */

const B = (30 * 60) / 94; // fotogramas por pulso
export const bf = (n: number) => Math.round(n * B);
const SC: [string, number][] = [['problem', 0], ['logo', 8], ['plan', 12], ['calendar', 14], ['gaps', 20], ['family', 24], ['carers', 26], ['covered', 31], ['cta', 33]];
export const AD_TOTAL = 720;
export const AD_SCENES = SC.map(([id, b], i) => ({ id, from: bf(b), d: (i < SC.length - 1 ? bf(SC[i + 1][1]) : AD_TOTAL) - bf(b) }));
const MUSIC_FROM = Math.round((69.508 - 8 * (60 / 94)) * 30); // segundo 64.4 de la canción
const VO: [string, number, number][] = [['problem', 10, 3.2], ['reveal', bf(8) + 12, 1.9], ['calendar', bf(12) + 3, 3.8], ['gaps', bf(20) + 3, 2.0], ['carers', bf(24) + 3, 3.4], ['covered', bf(31) - 4, 1.9], ['cta', 650, 2.2]];
const talking = (x: number) => Math.max(0, ...VO.map(([, at, sec]) => interpolate(x, [at - 6, at, at + sec * 30, at + sec * 30 + 10], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
/* golpe en cada pulso: 1 justo en el pulso y cae rápido */
const pulse = (absF: number) => Math.exp(-((absF % B) / 4));
const RASP = D.acc;

/* vídeo de stock a pantalla completa con empuje lento */
const Clip: React.FC<{ src: string; from?: number; d: number; dim?: number; at: number }> = ({ src, from = 0, d, dim = 0.25, at }) => {
  const f = useCurrentFrame();
  const punch = 0.035 * pulse(at + f) + (1 - t(f, 0, 7, inOut)) * 0.18;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <OffthreadVideo src={staticFile(`stock/${src}.mp4`)} startFrom={from} muted style={{ width: '100%', height: '100%', objectFit: 'cover', scale: `${1.04 + (f / d) * 0.08 + punch}` }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,${dim + 0.35}))` }} />
    </AbsoluteFill>
  );
};

/* titular en bloque de color que se abre de izquierda a derecha */
const Tag: React.FC<{ lines: string[]; at?: number; to?: number; bg?: string; color?: string; x?: number; y?: number; size?: number }> = ({ lines, at = 0, to, bg = RASP, color = '#fff', x = 120, y = 760, size = 88 }) => {
  const f = useCurrentFrame();
  if (f < at || (to && f > to)) return null;
  const out = to ? t(f, to - 8, 8, inOut) : 0;
  return (
    <div style={{ position: 'absolute', left: x, top: y, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
      {lines.map((l, i) => {
        const p = t(f, at + i * 4, 7, inOut), q = t(f, at + i * 4 + 3, 8, back);
        return (
          <div key={i} style={{ background: bg, padding: `${size * 0.08}px ${size * 0.28}px ${size * 0.12}px`, clipPath: `inset(0 ${(1 - p) * 100 + out * 0}% 0 ${out * 100}%)` }}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1.05, letterSpacing: -2, color, opacity: q, translate: `0px ${(1 - q) * 40}px`, whiteSpace: 'nowrap' }}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

/* palabra gigante sobre color plano, como tarjeta de corte */
const Big: React.FC<{ words: [string, string][]; bg: string }> = ({ words, bg }) => {
  const f = useCurrentFrame();
  const hits = words.map((_, i) => Math.round(i * B));
  const last = Math.max(...hits.filter((h) => h <= f));
  const shake = Math.exp(-(f - last) / 3) * 14;
  return (
    <AbsoluteFill style={{ background: bg, alignItems: 'center', justifyContent: 'center', translate: `${Math.sin(f * 2.1) * shake}px ${Math.cos(f * 1.7) * shake}px` }}>
      {words.map(([w, c], i) => f >= hits[i] && <div key={i} style={{ fontFamily: FONT, fontWeight: 800, fontSize: 250, lineHeight: 1, letterSpacing: -9, color: c, scale: `${1 + (1 - t(f, hits[i], 6, inOut)) * 0.5}` }}>{w}</div>)}
    </AbsoluteFill>
  );
};

/* destello blanco en los cortes fuertes */
const Flash: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: '#fff', opacity: 1 - t(f, 0, 6) }} />; };

/* logo animado: el icono se dibuja, gira a su sitio y la marca se escribe letra a letra */
const Logo: React.FC<{ tagline?: string; end?: boolean }> = ({ tagline, end }) => {
  const f = useCurrentFrame();
  const burst = t(f, 0, 10, inOut);
  const draw = t(f, 2, 16, inOut), spin = (1 - t(f, 2, 22, back)) * -180;
  const slide = t(f, 14, 14, inOut);
  const word = 'Relevo';
  return (
    <AbsoluteFill style={{ background: '#fff' }}>
      <AbsoluteFill style={{ background: RASP, clipPath: `circle(${burst * 130}% at 50% 50%)` }} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', top: end ? -110 : -60 }}>
        <div style={{ translate: `${(1 - slide) * 330}px 0px`, scale: `${0.6 + 0.4 * t(f, 2, 20, back)}` }}><RelevoMark size={360} draw={draw} spin={spin} /></div>
        <div style={{ display: 'flex', marginLeft: 30, paddingBottom: 20 }}>
          {word.split('').map((c, i) => {
            const p = t(f, 16 + i * 2, 10, back);
            return <span key={i} style={{ fontFamily: FONT, fontWeight: 800, fontSize: 230, letterSpacing: -8, color: '#fff', opacity: Math.min(1, p * 2), display: 'inline-block', translate: `0px ${(1 - p) * 60}px` }}>{c}</span>;
          })}
        </div>
      </AbsoluteFill>
      {tagline && <div style={{ position: 'absolute', left: 0, right: 0, top: end ? 640 : 700, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 60, color: '#fff', opacity: t(f, 30, 8), translate: `0px ${(1 - t(f, 30, 12, back)) * 30}px` }}>{tagline}</div>}
      {end && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 780, display: 'flex', justifyContent: 'center', opacity: t(f, 40, 8), scale: `${0.8 + 0.2 * t(f, 40, 14, back)}` }}>
          <div style={{ padding: '20px 46px', borderRadius: 999, background: '#fff', color: D.accInk, fontFamily: FONT, fontWeight: 800, fontSize: 44 }}>Get it on Android and the web</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* pantallas reales con un titular claro arriba */
const Screen: React.FC<{ children: React.ReactNode; title: string; dark?: boolean }> = ({ children, title, dark }) => (
  <AbsoluteFill>
    {children}
    <Tag lines={[title]} at={3} x={140} y={945} size={56} bg={dark ? '#fff' : D.ink} color={dark ? D.ink : '#fff'} />
  </AbsoluteFill>
);

const Cut: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ scale: `${1 + (1 - t(f, 0, 8, inOut)) * 0.08}` }}>{children}</AbsoluteFill>;
};

export const RelevoAd: React.FC = () => {
  const f = useCurrentFrame();
  const F = (id: string) => AD_SCENES.find((x) => x.id === id)!;
  const clip = (id: string, src: string, from: number) => <Clip src={src} from={from} d={F(id).d} at={F(id).from} />;
  const body: Record<string, React.ReactNode> = {
    problem: <>
      <Sequence durationInFrames={bf(3)}><Clip src="bed" d={bf(3)} at={0} /><Tag lines={['70 days', 'with no school.']} at={4} /></Sequence>
      <Sequence from={bf(3)} durationInFrames={bf(5) - bf(3)}><Cut><Clip src="talk" from={60} d={bf(2)} at={bf(3)} /><Tag lines={['Only 23 days', 'of holiday.']} at={2} bg="#fff" color={D.ink} /></Cut></Sequence>
      <Sequence from={bf(5)}><Big bg={D.ink} words={[["Who's", '#fff'], ['got', '#fff'], ['the kids?', '#ff9093']]} /></Sequence>
    </>,
    logo: <><Logo tagline="The shared childcare calendar for parents." /><Flash /></>,
    plan: <>{clip('plan', 'drawing', 120)}<Tag lines={['Plan the holidays.', 'Together.']} at={3} /></>,
    calendar: <Screen title="Tap the days you're off."><Calendar d={F('calendar').d} /></Screen>,
    gaps: <Screen dark title="Gaps show up in red."><Gaps d={F('gaps').d} /></Screen>,
    family: <>{clip('family', 'grandma', 60)}<Tag lines={['Need a hand?', 'Ask family.']} at={3} bg="#fff" color={D.ink} /></>,
    carers: <Screen dark title="One by one, until someone says yes."><Carers d={F('carers').d} /></Screen>,
    covered: <>{clip('covered', 'market', 20)}<Tag lines={['Every day.', 'Covered.']} at={2} /><Flash /></>,
    cta: <><Logo end tagline="Pass it on." /><Flash /></>,
  };
  return (
    <AbsoluteFill style={{ background: '#1d1e1d' }}>
      {AD_SCENES.map((s) => (
        <Sequence key={s.id} name={s.id} from={s.from} durationInFrames={s.d}>
          <Cut>{body[s.id]}</Cut>
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: '#000', opacity: interpolate(f, [AD_TOTAL - 8, AD_TOTAL - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />
      <Audio src={staticFile('audio/music/good-days.mp3')} startFrom={MUSIC_FROM} volume={(x) => 0.7 * (1 - 0.5 * talking(x)) * interpolate(x, [0, 3, AD_TOTAL - 24, AD_TOTAL - 1], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
      <Audio src={staticFile('audio/ad/sfx.wav')} volume={0.45} />
      {VO.map(([id, at]) => <Sequence key={'vo' + id} from={at} layout="none"><Audio src={staticFile(`audio/ad/vo-${id}.mp3`)} volume={1.2} /></Sequence>)}
    </AbsoluteFill>
  );
};
