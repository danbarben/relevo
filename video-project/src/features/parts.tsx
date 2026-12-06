import React, { useId } from 'react';
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/NotoSans';
import { back, t } from '../spot/kit';

/* Sistema de diseño actual de Relevo (relevo/app/relevo-palette.css): 60-30-10.
   60 % blanco y salvia · 30 % carbón, turquesa («tú») y coral («la pareja») · 10 % frambuesa.
   Ilustraciones: render 3D de juguete de plastilina (public/art). El vídeo solo escribe "Relevo". */

export const FONT = loadFont('normal', { weights: ['400', '700', '800'], subsets: ['latin'] }).fontFamily;

export const K = {
  white: '#ffffff', paper: '#f4f5f3', sage: '#ced1cb', line: '#e6e8e4', stroke: '#b4b8b0',
  ink: '#2b2b2b', charcoal: '#484848', night: '#1d1e1d', nightCard: '#2e2f2e',
  teal: '#00a699', tealDeep: '#007a70', tealLight: '#4fd1c5', coral: '#ff5a5f', coralLight: '#ff9093',
  rasp: '#e51d52', raspSoft: '#fde6ec', raspPale: '#ffd3d9',
  req: '#8c0f1c', reqBg: '#fbe3e3', reqDark: '#ffb4ab', ok: '#00544d', okBg: '#d8f1ee',
  sun: '#f5c84c', sand: '#e8dcc4', pink: '#f8c0cf', aqua: '#a8ded8', green: '#25b864',
};

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mix = (a: string, b: string, p: number) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * p).toString(16).padStart(2, '0')).join('');

/* volumen de plastilina: luz arriba a la izquierda, sombra suave, nada de brillo plástico */
export const clay = (c: string, depth = 1): React.CSSProperties => ({
  background: `linear-gradient(155deg, ${mix(c, '#ffffff', 0.28)} 0%, ${c} 52%, ${mix(c, '#000000', 0.1)} 100%)`,
  boxShadow: `inset 0 ${4 * depth}px ${7 * depth}px rgba(255,255,255,.5), inset 0 ${-6 * depth}px ${12 * depth}px rgba(0,0,0,.13), 0 ${10 * depth}px ${24 * depth}px rgba(43,43,43,.16)`,
});

/* fondo claro: papel con dos luces que derivan; "dark" para el momento del problema */
export const Room: React.FC<{ children: React.ReactNode; a?: string; b?: string; dark?: boolean }> = ({ children, a = K.raspSoft, b = K.okBg, dark }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: dark ? K.night : K.paper, color: dark ? K.white : K.ink, fontFamily: FONT, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: 1500, height: 1500, borderRadius: '50%', left: -460 + Math.sin(f / 55) * 140, top: -800 + Math.cos(f / 70) * 90, background: `radial-gradient(circle, ${a} 0%, ${a}00 64%)`, opacity: dark ? 0.55 : 1 }} />
      <div style={{ position: 'absolute', width: 1400, height: 1400, borderRadius: '50%', right: -460 + Math.cos(f / 64) * 130, bottom: -760 + Math.sin(f / 48) * 80, background: `radial-gradient(circle, ${b} 0%, ${b}00 64%)`, opacity: dark ? 0.55 : 1 }} />
      {children}
    </AbsoluteFill>
  );
};

/* tarjeta blanca de la app: borde salvia y sombra flotante */
export const card = (r = 48): React.CSSProperties => ({ background: K.white, borderRadius: r, border: `2px solid ${K.line}`, boxShadow: '0 2px 6px rgba(0,0,0,.06), 0 18px 60px rgba(0,0,0,.12)' });

/* ilustración 3D de la app */
export const Art: React.FC<{ name: 'care' | 'days' | 'kids' | 'relay' | 'school'; size: number; style?: React.CSSProperties }> = ({ name, size, style }) => (
  <Img src={staticFile(`art/art-${name}.png`)} style={{ width: size, height: size, display: 'block', filter: 'drop-shadow(0 26px 30px rgba(43,43,43,.22))', ...style }} />
);

/* el icono nuevo: cuadrado frambuesa y dos flechas que se pasan el relevo */
export const RelevoMark: React.FC<{ size: number; draw?: number; spin?: number }> = ({ size, draw = 1, spin = 0 }) => (
  <svg viewBox="0 0 1024 1024" width={size} height={size} style={{ rotate: `${spin}deg`, overflow: 'visible' }}>
    <path d="M410.6 702.7A216 216 0 0 1 362.0 356.6" fill="none" stroke="#ffffff" strokeWidth="120" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
    <path d="M613.4 321.3A216 216 0 0 1 662.0 667.4" fill="none" stroke={K.raspPale} strokeWidth="120" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
    <g style={{ opacity: draw > 0.85 ? 1 : 0, scale: `${Math.max(0, (draw - 0.85) / 0.15)}`, transformOrigin: '360px 330px' }}>
      <path d="M270.1 273.0L451.2 270.5L442.3 451.4Z" fill="#ffffff" stroke="#ffffff" strokeWidth="24" strokeLinejoin="round" />
    </g>
    <g style={{ opacity: draw > 0.85 ? 1 : 0, scale: `${Math.max(0, (draw - 0.85) / 0.15)}`, transformOrigin: '664px 694px' }}>
      <path d="M753.9 751.0L572.8 753.5L581.7 572.6Z" fill={K.raspPale} stroke={K.raspPale} strokeWidth="24" strokeLinejoin="round" />
    </g>
  </svg>
);
export const AppIcon: React.FC<{ size: number; draw?: number; spin?: number; style?: React.CSSProperties }> = ({ size, draw = 1, spin = 0, style }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.225, display: 'grid', placeItems: 'center', background: K.rasp, boxShadow: `0 ${size * 0.08}px ${size * 0.22}px rgba(229,29,82,.35), 0 ${size * 0.02}px ${size * 0.05}px rgba(0,0,0,.12)`, overflow: 'hidden', ...style }}>
    <RelevoMark size={size} draw={draw} spin={spin} />
  </div>
);

/* personas en estilo plastilina */
export type Person = { bg: string; skin: string; hair: string; kid?: boolean; grand?: boolean };
export const P: Record<string, Person> = {
  a: { bg: K.teal, skin: '#f3c9a8', hair: '#4a2c1c' },
  b: { bg: K.coral, skin: '#e3a985', hair: '#2a1a14' },
  kid1: { bg: K.sun, skin: '#f6d2b3', hair: '#8a4b22', kid: true },
  kid2: { bg: K.aqua, skin: '#e9b896', hair: '#3a2418', kid: true },
  grandma: { bg: K.pink, skin: '#f1c7a6', hair: '#d9d9d9', grand: true },
  grandpa: { bg: '#6fc7b8', skin: '#dca784', hair: '#cfcfcf', grand: true },
  grandma2: { bg: '#ffb3a8', skin: '#c98c66', hair: '#d4d4d4', grand: true },
  grandpa2: { bg: K.sand, skin: '#f0c4a0', hair: '#c8c8c8', grand: true },
  aunt: { bg: '#ffb46b', skin: '#c98c66', hair: '#3b2316' },
  uncle: { bg: '#9cc7e8', skin: '#f0c4a0', hair: '#5a3a22' },
  sitter: { bg: '#c8b6e2', skin: '#8d5b3e', hair: '#1a1110' },
};

export const Face: React.FC<{ p: Person; size?: number; mood?: 'happy' | 'worried' | 'joy'; look?: number; style?: React.CSSProperties; ring?: string }> = ({ p, size = 140, mood = 'happy', look = 0, style, ring }) => {
  const id = useId().replace(/:/g, '');
  const f = useCurrentFrame();
  const blink = (f + Math.floor(random(id) * 90)) % 110 < 4;
  const cy = p.kid ? 52 : 48, r = p.kid ? 23 : 25;
  const mouth = mood === 'worried' ? `M43 ${cy + 17} Q50 ${cy + 12} 57 ${cy + 17}` : mood === 'joy' ? `M40 ${cy + 11} Q50 ${cy + 24} 60 ${cy + 11} Z` : `M41 ${cy + 12} Q50 ${cy + 20} 59 ${cy + 12}`;
  const g = (k: string, c: string, cx = '35%', cyy = '28%') => (
    <radialGradient id={k + id} cx={cx} cy={cyy} r="75%"><stop offset="0" stopColor={mix(c, '#ffffff', 0.32)} /><stop offset=".6" stopColor={c} /><stop offset="1" stopColor={mix(c, '#000000', 0.16)} /></radialGradient>
  );
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: 'visible', display: 'block', filter: 'drop-shadow(0 10px 14px rgba(43,43,43,.2))', ...style }}>
      <defs>
        <clipPath id={'c' + id}><circle cx="50" cy="50" r="50" /></clipPath>
        {g('bg', p.bg)}{g('sk', p.skin)}{g('hr', p.hair)}{g('bd', mix(p.bg, '#000000', 0.18), '40%', '10%')}
      </defs>
      {ring && <circle cx="50" cy="50" r="56" fill="none" stroke={ring} strokeWidth="6" />}
      <g clipPath={`url(#c${id})`}>
        <circle cx="50" cy="50" r="50" fill={`url(#bg${id})`} />
        <path d={`M16 106 Q16 ${cy + 27} 50 ${cy + 27} Q84 ${cy + 27} 84 106 Z`} fill={`url(#bd${id})`} />
        <circle cx="50" cy={cy} r={r} fill={`url(#sk${id})`} />
        {p.grand
          ? <><circle cx="50" cy={cy - r - 2} r="9" fill={`url(#hr${id})`} /><path d={`M${50 - r - 2} ${cy + 2} Q${50 - r} ${cy - r - 4} 50 ${cy - r - 4} Q${50 + r} ${cy - r - 4} ${50 + r + 2} ${cy + 2} Q${50 + r - 6} ${cy - r + 8} 50 ${cy - r + 8} Q${50 - r + 6} ${cy - r + 8} ${50 - r - 2} ${cy + 2} Z`} fill={`url(#hr${id})`} /></>
          : <path d={`M${50 - r - 1} ${cy + 4} Q${50 - r} ${cy - r - 4} 50 ${cy - r - 4} Q${50 + r} ${cy - r - 4} ${50 + r + 1} ${cy + 4} Q${50 + r - 8} ${cy - r + 10} ${p.kid ? 56 : 50} ${cy - r + 8} Q${50 - r + 8} ${cy - r + 10} ${50 - r - 1} ${cy + 4} Z`} fill={`url(#hr${id})`} />}
        {p.kid && <path d={`M50 ${cy - r - 3} q4 -10 12 -8`} stroke={p.hair} strokeWidth="4" fill="none" strokeLinecap="round" />}
        {p.grand && <g fill="none" stroke="#7a4a2a" strokeWidth="1.8"><circle cx={41.5 + look * 3} cy={cy + 2} r="6" /><circle cx={58.5 + look * 3} cy={cy + 2} r="6" /><path d={`M${47.5 + look * 3} ${cy + 2} h5`} /></g>}
        <g fill="#2b2b2b">
          {blink
            ? <><rect x={38 + look * 3} y={cy + 1} width="7" height="2.4" rx="1.2" /><rect x={55 + look * 3} y={cy + 1} width="7" height="2.4" rx="1.2" /></>
            : <><circle cx={41.5 + look * 3} cy={cy + 2} r="3.4" /><circle cx={58.5 + look * 3} cy={cy + 2} r="3.4" /><circle cx={42.6 + look * 3} cy={cy + 0.8} r="1" fill="#fff" /><circle cx={59.6 + look * 3} cy={cy + 0.8} r="1" fill="#fff" /></>}
        </g>
        <circle cx={36} cy={cy + 10} r="4.5" fill="#ff8ea3" opacity=".4" />
        <circle cx={64} cy={cy + 10} r="4.5" fill="#ff8ea3" opacity=".4" />
        <path d={mouth} stroke="#2b2b2b" strokeWidth="3" fill={mood === 'joy' ? '#6b2230' : 'none'} strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="34" cy="22" rx="16" ry="9" fill="#fff" opacity=".16" />
      </g>
    </svg>
  );
};

/* iconos en una caja de 100 */
const S = { fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
export const Icon: React.FC<{ name: string; size?: number; color?: string; sw?: number; style?: React.CSSProperties }> = ({ name, size = 60, color = K.white, sw = 10, style }) => {
  const g: Record<string, React.ReactNode> = {
    check: <path d="M24 53 L43 71 L77 33" stroke={color} strokeWidth={sw * 1.3} {...S} />,
    cross: <path d="M30 30 L70 70 M70 30 L30 70" stroke={color} strokeWidth={sw * 1.3} {...S} />,
    plane: <><path d="M12 50 L88 16 L68 86 L50 60 Z" fill={color} /><path d="M50 60 L88 16" stroke="rgba(0,0,0,.18)" strokeWidth="5" {...S} /></>,
    bell: <><path d="M26 70 Q30 64 30 48 Q30 26 50 24 Q70 26 70 48 Q70 64 74 70 Z" fill={color} /><circle cx="50" cy="80" r="8" fill={color} /></>,
    star: <path d="M50 12 L61 38 L89 40 L67 58 L74 86 L50 71 L26 86 L33 58 L11 40 L39 38 Z" fill={color} />,
    sun: <><circle cx="50" cy="50" r="22" fill={color} />{Array.from({ length: 8 }).map((_, i) => { const a = (i / 8) * Math.PI * 2; return <path key={i} d={`M${50 + Math.cos(a) * 32} ${50 + Math.sin(a) * 32} L${50 + Math.cos(a) * 44} ${50 + Math.sin(a) * 44}`} stroke={color} strokeWidth={sw * 0.9} {...S} />; })}</>,
    key: <><circle cx="34" cy="50" r="16" stroke={color} strokeWidth={sw} fill="none" /><path d="M50 50 L86 50 M74 50 L74 64 M84 50 L84 60" stroke={color} strokeWidth={sw} {...S} /></>,
    eye: <><path d="M10 50 Q50 12 90 50 Q50 88 10 50 Z" stroke={color} strokeWidth={sw * 0.8} fill="none" strokeLinejoin="round" /><circle cx="50" cy="50" r="13" fill={color} /></>,
    medic: <path d="M40 18 H60 V40 H82 V60 H60 V82 H40 V60 H18 V40 H40 Z" fill={color} />,
    clock: <><circle cx="50" cy="50" r="34" stroke={color} strokeWidth={sw} fill="none" /><path d="M50 30 V50 L64 60" stroke={color} strokeWidth={sw} {...S} /></>,
    heart: <path d="M50 84 Q14 60 14 38 Q14 18 32 18 Q44 18 50 30 Q56 18 68 18 Q86 18 86 38 Q86 60 50 84 Z" fill={color} />,
    ball: <><circle cx="50" cy="50" r="34" fill={color} /><path d="M16 50 Q50 30 84 50 M50 16 Q34 50 50 84" stroke="rgba(0,0,0,.25)" strokeWidth="5" fill="none" /></>,
    note: <><path d="M40 70 V22 L76 14 V60" stroke={color} strokeWidth={sw} {...S} /><circle cx="32" cy="72" r="12" fill={color} /><circle cx="68" cy="62" r="12" fill={color} /></>,
    phone: <><rect x="28" y="10" width="44" height="80" rx="10" fill={color} /><rect x="34" y="20" width="32" height="54" rx="4" fill="rgba(0,0,0,.25)" /></>,
    camera: <><rect x="12" y="30" width="76" height="52" rx="12" fill={color} /><rect x="34" y="20" width="32" height="16" rx="5" fill={color} /><circle cx="50" cy="56" r="15" fill="rgba(0,0,0,.3)" /></>,
    sync: <><path d="M78 44 A30 30 0 0 0 24 36" stroke={color} strokeWidth={sw} {...S} /><path d="M22 56 A30 30 0 0 0 76 64" stroke={color} strokeWidth={sw} {...S} /><path d="M14 26 L24 38 L36 28" stroke={color} strokeWidth={sw} {...S} /><path d="M86 74 L76 62 L64 72" stroke={color} strokeWidth={sw} {...S} /></>,
    baby: <><circle cx="50" cy="38" r="20" fill={color} /><path d="M22 86 Q22 60 50 60 Q78 60 78 86 Z" fill={color} /></>,
  };
  return <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: 'visible', display: 'block', ...style }}>{g[name]}</svg>;
};

/* insignia redonda de plastilina */
export const Badge: React.FC<{ name: string; at: number; size?: number; bg?: string; color?: string; style?: React.CSSProperties }> = ({ name, at, size = 64, bg = K.teal, color = K.white, style }) => {
  const f = useCurrentFrame();
  const p = t(f, at, 16, back);
  if (f < at) return null;
  return (
    <div style={{ position: 'absolute', width: size, height: size, borderRadius: size / 2, ...clay(bg, size / 90), display: 'grid', placeItems: 'center', scale: `${p}`, rotate: `${(1 - p) * -40}deg`, outline: `5px solid ${K.white}`, ...style }}>
      <Icon name={name} size={size * 0.6} color={color} sw={11} />
    </div>
  );
};

/* burbuja de chat sin palabras */
export const Bubble: React.FC<{ w?: number; color?: string; tail?: 'l' | 'r'; dots?: string; style?: React.CSSProperties }> = ({ w = 170, color = K.nightCard, tail = 'l', dots = 'rgba(255,255,255,.9)', style }) => {
  const f = useCurrentFrame();
  const h = w * 0.56;
  return (
    <div style={{ position: 'absolute', width: w, height: h, borderRadius: h / 2, ...clay(color, 0.8), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: w * 0.07, [tail === 'l' ? 'borderBottomLeftRadius' : 'borderBottomRightRadius']: h * 0.12, ...style }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ width: w * 0.1, height: w * 0.1, borderRadius: '50%', background: dots, translate: `0px ${Math.sin((f - i * 4) / 3.2) * w * 0.035}px` }} />)}
    </div>
  );
};

/* rejilla de un mes: 7 × 5 casillas de plastilina */
export type Cell = { fill?: string; line?: string; scale?: number; lift?: number; glow?: string; stripes?: boolean; icon?: string; iconP?: number; iconColor?: string; opacity?: number };
export const Month: React.FC<{ x: number; y: number; s: number; g: number; cell: (i: number) => Cell; radius?: number; empty?: string; weekend?: string; style?: React.CSSProperties }> = ({ x, y, s, g, cell, radius, empty = '#eceeea', weekend = '#f5f6f4', style }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 7 * s + 6 * g, height: 5 * s + 4 * g, ...style }}>
    {Array.from({ length: 35 }).map((_, i) => {
      const c = cell(i), wk = i % 7 > 4;
      const base: React.CSSProperties = c.fill ? clay(c.fill, s / 120) : { background: wk ? weekend : empty, boxShadow: `inset 0 ${s * 0.03}px ${s * 0.06}px rgba(0,0,0,.06)` };
      return (
        <div key={i} style={{
          position: 'absolute', left: (i % 7) * (s + g), top: Math.floor(i / 7) * (s + g) - (c.lift ?? 0), width: s, height: s, borderRadius: radius ?? s * 0.28, boxSizing: 'border-box', ...base,
          ...(c.stripes ? { backgroundImage: `repeating-linear-gradient(135deg, rgba(20,20,20,.26) 0 ${s * 0.08}px, transparent ${s * 0.08}px ${s * 0.17}px), linear-gradient(155deg, ${mix(c.fill ?? K.teal, '#fff', 0.28)}, ${c.fill ?? K.teal})` } : {}),
          border: c.line ? `${Math.max(3, s * 0.05)}px solid ${c.line}` : 'none', scale: `${c.scale ?? 1}`, opacity: c.opacity ?? 1,
          ...(c.glow ? { boxShadow: `0 0 ${s * 0.45}px ${c.glow}, ${(base.boxShadow as string) ?? ''}`.replace(/, $/, '') } : {}),
          display: 'grid', placeItems: 'center',
        }}>
          {c.icon && <Icon name={c.icon} size={s * 0.58} color={c.iconColor ?? K.white} style={{ scale: `${c.iconP ?? 1}` }} />}
        </div>
      );
    })}
  </div>
);
export const cellXY = (x: number, y: number, s: number, g: number, i: number) => [x + (i % 7) * (s + g) + s / 2, y + Math.floor(i / 7) * (s + g) + s / 2] as const;

/* dedo que toca */
export const Pointer: React.FC<{ x: number; y: number; down?: boolean; show?: number }> = ({ x, y, down, show = 1 }) => (
  <div style={{ position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, ...clay(K.charcoal, 0.8), outline: '6px solid rgba(255,255,255,.85)', scale: `${(down ? 0.78 : 1) * show}`, opacity: show * 0.92 }} />
);
export const Ripple: React.FC<{ x: number; y: number; at: number; color?: string; r?: number }> = ({ x, y, at, color = K.rasp, r = 90 }) => {
  const f = useCurrentFrame();
  const p = t(f, at, 22);
  if (f < at || p >= 1) return null;
  return <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, border: `6px solid ${color}`, scale: `${0.3 + p}`, opacity: 1 - p }} />;
};

/* móvil con capturas reales de la app (public/shots-v2, 390 × 844 px CSS a 3x).
   Las coordenadas de toques y marcas van en píxeles CSS de la captura. */
export type Screen = { src: string; at: number };
export const Phone: React.FC<{ screens: Screen[]; h?: number; taps?: { x: number; y: number; at: number }[]; marks?: { x: number; y: number; w: number; h: number; at: number }[]; style?: React.CSSProperties }> = ({ screens, h = 900, taps = [], marks = [], style }) => {
  const f = useCurrentFrame();
  const k = h / 844, w = 390 * k, bz = 16;
  return (
    <div style={{ position: 'absolute', width: w + bz * 2, height: h + bz * 2, borderRadius: 64, padding: bz, boxSizing: 'border-box', ...clay(K.charcoal, 1.4), ...style }}>
      <div style={{ position: 'relative', width: w, height: h, borderRadius: 50, overflow: 'hidden', background: K.white }}>
        {screens.map((s, i) => (
          <Img key={s.src + i} src={staticFile('shots-v2/' + s.src + '.png')} style={{ position: 'absolute', inset: 0, width: w, height: h, opacity: i === 0 ? 1 : t(f, s.at, 8) }} />
        ))}
        {marks.map((m, i) => {
          const p = t(f, m.at, 16, back);
          if (f < m.at) return null;
          return <div key={'m' + i} style={{ position: 'absolute', left: m.x * k - 8, top: m.y * k - 8, width: m.w * k + 16, height: m.h * k + 16, borderRadius: 18, border: `5px solid ${K.rasp}`, boxShadow: `0 0 30px ${K.rasp}66`, scale: `${1.25 - p * 0.25}`, opacity: Math.min(1, p) }} />;
        })}
        {taps.map((p, i) => {
          const a = t(f, p.at - 6, 8), b = t(f, p.at, 18);
          return f > p.at - 6 && f < p.at + 20 ? (
            <React.Fragment key={'t' + i}>
              <div style={{ position: 'absolute', left: p.x * k - 28, top: p.y * k - 28, width: 56, height: 56, borderRadius: 28, background: 'rgba(43,43,43,.35)', border: `3px solid ${K.white}`, opacity: a * (1 - t(f, p.at + 6, 10)), scale: `${1.5 - a * 0.6}` }} />
              <div style={{ position: 'absolute', left: p.x * k - 28, top: p.y * k - 28, width: 56, height: 56, borderRadius: 28, border: `4px solid ${K.rasp}`, opacity: (1 - b) * (f >= p.at ? 1 : 0), scale: `${1 + b * 1.8}` }} />
            </React.Fragment>
          ) : null;
        })}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0) 38%, rgba(255,255,255,.18) 50%, rgba(255,255,255,0) 62%)', translate: `${((f % 240) / 240) * w * 2.4 - w * 1.2}px 0px` }} />
      </div>
    </div>
  );
};
export const PHONE_W = (h: number) => (390 * h) / 844 + 32;

/* estallido de bolitas */
export const Pop: React.FC<{ at: number; x: number; y: number; colors?: string[] }> = ({ at, x, y, colors = [K.rasp, K.teal, K.coral, K.sun] }) => {
  const f = useCurrentFrame();
  const p = t(f, at, 28);
  if (f < at || p >= 1) return null;
  return (
    <>
      <div style={{ position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 60, border: `${12 * (1 - p)}px solid ${colors[0]}`, scale: `${1 + p * 7}`, opacity: 1 - p }} />
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2 + random('a' + i) * 0.3, d = 80 + p * (240 + random('d' + i) * 240), s = 26 * (1 - p * 0.7);
        return <div key={i} style={{ position: 'absolute', left: x + Math.cos(a) * d - s / 2, top: y + Math.sin(a) * d - s / 2, width: s, height: s, borderRadius: s / 2, ...clay(colors[i % colors.length], 0.4), opacity: 1 - p * p }} />;
      })}
    </>
  );
};

/* confeti */
export const Confetti: React.FC<{ at: number; x?: number; y?: number; n?: number; spread?: number }> = ({ at, x = 960, y = 540, n = 90, spread = 1 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = f - at, cols = [K.rasp, K.teal, K.coral, K.sun, K.raspPale, K.aqua];
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = random('ca' + i) * Math.PI * 2, v = (14 + random('cv' + i) * 26) * spread;
        const px = x + Math.cos(a) * v * k * 0.9, py = y + Math.sin(a) * v * k * 0.75 + 0.55 * k * k;
        if (py > 1250) return null;
        return <div key={i} style={{ position: 'absolute', left: px, top: py, width: 14 + random('cw' + i) * 14, height: 8 + random('ch' + i) * 10, borderRadius: i % 4 === 0 ? 10 : 3, background: cols[i % cols.length], rotate: `${k * (8 + random('cr' + i) * 16)}deg`, opacity: Math.min(1, 3 - k / 30) }} />;
      })}
    </>
  );
};
