import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { back, inOut, t } from '../spot/kit';
import { FONT, K } from './parts';

/* Versión sencilla: solo el sistema de diseño de Relevo (relevo.css de Claude Design) y las pantallas reales.
   Sin ilustraciones, sin volúmenes de plastilina: superficies planas, sombras --soft / --float, radios 8–12–24. */

export const D = {
  bg: '#f4f5f3', surf: '#ffffff', ink: '#2b2b2b', mut: '#484848', line: '#e6e8e4', cell: '#f1f2f0',
  acc: '#e51d52', accSoft: '#fde6ec', accInk: '#a60f3a', me: '#007a70', pa: '#ff5a5f', onPa: '#141414',
  req: '#8c0f1c', reqBg: '#fbe3e3', hol: '#f9e2ae',
  dBg: '#1d1e1d', dSurf: '#2e2f2e', dInk: '#f4f5f3', dMut: '#ced1cb', dLine: '#454743', dCell: '#3b3c3a',
  dMe: '#4fd1c5', dPa: '#ff9093', dReq: '#ffb4ab', dReqBg: '#47201f',
};
export const FLOAT = '0 2px 6px rgba(0,0,0,.06), 0 8px 28px rgba(0,0,0,.12)';
const BIG = '0 4px 12px rgba(0,0,0,.06), 0 30px 80px rgba(0,0,0,.16)';

/* fondos: 60 % salvia, 30 % carbón (la tarjeta "hero" del sistema), así las tarjetas y pantallas blancas destacan */
export const TONE = { sage: '#ced1cb', char: '#484848', paper: '#f4f5f3' };
export const Stage: React.FC<{ children: React.ReactNode; dark?: boolean; tone?: keyof typeof TONE }> = ({ children, dark, tone = 'sage' }) => (
  <AbsoluteFill style={{ background: dark ? D.dBg : TONE[tone], color: dark ? D.dInk : D.ink, fontFamily: FONT, overflow: 'hidden' }}>{children}</AbsoluteFill>
);

/* avatar del sistema: círculo de color con la inicial */
export const Avatar: React.FC<{ l: string; bg: string; fg: string; size: number; style?: React.CSSProperties }> = ({ l, bg, fg, size, style }) => (
  <div style={{ position: 'absolute', width: size, height: size, borderRadius: '50%', background: bg, color: fg, display: 'grid', placeItems: 'center', fontFamily: FONT, fontWeight: 700, fontSize: size * 0.44, ...style }}>{l}</div>
);

/* anillo que se abre (único "efecto") */
export const Ring: React.FC<{ at: number; x: number; y: number; color?: string; r?: number }> = ({ at, x, y, color = D.acc, r = 120 }) => {
  const f = useCurrentFrame();
  const p = t(f, at, 26);
  if (f < at || p >= 1) return null;
  return <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${10 * (1 - p) + 2}px solid ${color}`, scale: `${0.4 + p * 2.2}`, opacity: 1 - p }} />;
};

/* ───── móvil plano con cámara ─────
   cam: cada clave mueve la cámara desde el estado anterior en `dur` fotogramas.
   z = zoom, (x, y) = punto de la pantalla (px CSS de la captura 390×844) que queda en (cx, cy) del escenario. */
export type Cam = { at: number; z?: number; x?: number; y?: number; cx?: number; cy?: number; r?: number; dur?: number };
type St = { z: number; x: number; y: number; cx: number; cy: number; r: number };
const camAt = (f: number, cam: Cam[]): St => {
  let s: St = { z: 1, x: 195, y: 422, cx: 960, cy: 540, r: 0 };
  cam.forEach((c, i) => {
    const target: St = { z: c.z ?? s.z, x: c.x ?? s.x, y: c.y ?? s.y, cx: c.cx ?? s.cx, cy: c.cy ?? s.cy, r: c.r ?? s.r };
    const p = i === 0 ? 1 : t(f, c.at, c.dur ?? 26, inOut);
    s = { z: s.z + (target.z - s.z) * p, x: s.x + (target.x - s.x) * p, y: s.y + (target.y - s.y) * p, cx: s.cx + (target.cx - s.cx) * p, cy: s.cy + (target.cy - s.cy) * p, r: s.r + (target.r - s.r) * p };
  });
  return s;
};

export type Screen = { src: string; at: number };
export type Mark = { x: number; y: number; w: number; h: number; at: number; to?: number };
export type Tap = { x: number; y: number; at: number };

export const Device: React.FC<{ screens: Screen[]; cam?: Cam[]; h?: number; taps?: Tap[]; marks?: Mark[]; enter?: number; from?: 'up' | 'left' | 'right' | 'pop'; opacity?: number }> = ({ screens, cam = [{ at: 0 }], h = 880, taps = [], marks = [], enter = 0, from = 'up', opacity = 1 }) => {
  const f = useCurrentFrame();
  const k = h / 844, w = 390 * k, bz = 12;
  const s = camAt(f, cam);
  const e = t(f, enter, 30, from === 'pop' ? back : inOut);
  const off = from === 'up' ? `0px ${(1 - e) * 1100}px` : from === 'left' ? `${(1 - e) * -1400}px 0px` : from === 'right' ? `${(1 - e) * 1400}px 0px` : '0px 0px';
  const left = s.cx - (bz + s.x * k) * s.z, top = s.cy - (bz + s.y * k) * s.z;
  return (
    <div style={{ position: 'absolute', inset: 0, translate: off, opacity: opacity * (from === 'pop' ? Math.min(1, e * 2) : 1), transformOrigin: `${s.cx}px ${s.cy}px`, scale: `${from === 'pop' ? 0.6 + e * 0.4 : 1}` }}>
      <div style={{ position: 'absolute', left, top, width: w + bz * 2, height: h + bz * 2, padding: bz, boxSizing: 'border-box', borderRadius: 60, background: D.ink, boxShadow: BIG + ', 0 0 0 2px rgba(255,255,255,.16)', transformOrigin: '0 0', transform: `scale(${s.z}) rotate(${s.r}deg)` }}>
        <div style={{ position: 'relative', width: w, height: h, borderRadius: 48, overflow: 'hidden', background: D.surf }}>
          {screens.map((sc, i) => (
            <Img key={sc.src + i} src={staticFile('shots-v2/' + sc.src + '.png')} style={{ position: 'absolute', inset: 0, width: w, height: h, opacity: i === 0 ? 1 : t(f, sc.at, 8) }} />
          ))}
          {marks.map((m, i) => {
            if (f < m.at) return null;
            const p = t(f, m.at, 14, back), o = m.to ? 1 - t(f, m.to, 8) : 1;
            return <div key={'m' + i} style={{ position: 'absolute', left: (m.x - 5) * k, top: (m.y - 5) * k, width: (m.w + 10) * k, height: (m.h + 10) * k, borderRadius: 14 * k, border: `${3 * k}px solid ${D.acc}`, boxShadow: `0 0 0 ${6 * k}px rgba(229,29,82,.14)`, scale: `${1.15 - p * 0.15}`, opacity: Math.min(1, p) * o }} />;
          })}
          {taps.map((p, i) => {
            const a = t(f, p.at - 8, 8), b = t(f, p.at, 18);
            if (f < p.at - 8 || f > p.at + 20) return null;
            return (
              <React.Fragment key={'t' + i}>
                <div style={{ position: 'absolute', left: (p.x - 22) * k, top: (p.y - 22) * k, width: 44 * k, height: 44 * k, borderRadius: '50%', background: 'rgba(43,43,43,.28)', border: `${2 * k}px solid #fff`, opacity: a * (1 - t(f, p.at + 6, 10)), scale: `${1.4 - a * 0.4 - (f >= p.at && f < p.at + 5 ? 0.15 : 0)}` }} />
                {f >= p.at && <div style={{ position: 'absolute', left: (p.x - 22) * k, top: (p.y - 22) * k, width: 44 * k, height: 44 * k, borderRadius: '50%', border: `${3 * k}px solid ${D.acc}`, opacity: 1 - b, scale: `${1 + b * 1.6}` }} />}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* un trozo real de la interfaz que sale de la pantalla y se queda flotando, más grande */
export const Lift: React.FC<{ src: string; w: number; h: number; crop?: [number, number, number, number]; x: number; y: number; s: number; at: number; fx?: number; fy?: number; out?: number }> = ({ src, w, h, crop, x, y, s, at, fx = x, fy = y + 200, out }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = t(f, at, 30, back), o = out ? 1 - t(f, out, 12) : 1;
  const [cx, cy, cw, ch] = crop ?? [0, 0, w, h];
  const sc = s * (0.55 + Math.min(1, p) * 0.45);
  return (
    <div style={{ position: 'absolute', left: fx + (x - fx) * p - (cw * sc) / 2, top: fy + (y - fy) * p - (ch * sc) / 2, width: cw * sc, height: ch * sc, borderRadius: 12 * sc, overflow: 'hidden', background: D.surf, border: `${Math.max(1, sc)}px solid ${D.line}`, boxShadow: BIG, opacity: Math.min(1, p * 2) * o, translate: `0px ${Math.sin((f - at) / 26) * 6}px` }}>
      <Img src={staticFile('shots-v2/' + src + '.png')} style={{ position: 'absolute', left: -cx * sc, top: -cy * sc, width: w * sc, height: h * sc }} />
    </div>
  );
};

/* tarjeta del sistema */
export const Card: React.FC<{ x: number; y: number; w: number; h: number; r?: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, r = 24, children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, background: D.surf, border: `2px solid ${D.line}`, boxShadow: FLOAT, boxSizing: 'border-box', ...style }}>{children}</div>
);
/* línea de texto "esqueleto" (componente Skeleton del sistema) */
export const Bar: React.FC<{ x: number; y: number; w: number; h?: number; c?: string; style?: React.CSSProperties }> = ({ x, y, w, h = 16, c = D.cell, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: h / 2, background: c, ...style }} />
);

/* iconos de línea del sistema (trazo 1.8 sobre 24) */
const PATHS: Record<string, string> = {
  check: 'M5 12.5l4.5 4.5L19 7.5', cross: 'M6 6l12 12M18 6L6 18', key: 'M14.5 9.5a4 4 0 1 1-1.2-2.9L21 14v3h-3v-2h-2v-2h-2.3', eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  upload: 'M12 16V4M7 9l5-5 5 5M4 17v3h16v-3', cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', med: 'M12 5v14M5 12h14', chat: 'M4 5h16v11H9l-5 4z', sync: 'M20 11a8 8 0 0 0-14.3-4.3L4 9M4 4v5h5M4 13a8 8 0 0 0 14.3 4.3L20 15M20 20v-5h-5', plus: 'M12 5v14M5 12h14',
};
export const LIcon: React.FC<{ name: string; size: number; color?: string; sw?: number; style?: React.CSSProperties }> = ({ name, size, color = D.ink, sw = 1.8, style }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: 'block', overflow: 'visible', ...style }}><path d={PATHS[name]} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
/* chip redondo con icono (insignia de estado) */
export const Chip: React.FC<{ icon: string; bg: string; fg: string; size?: number; style?: React.CSSProperties }> = ({ icon, bg, fg, size = 56, style }) => (
  <div style={{ position: 'absolute', width: size, height: size, borderRadius: '50%', background: bg, display: 'grid', placeItems: 'center', border: `3px solid ${D.surf}`, boxShadow: '0 2px 6px rgba(0,0,0,.12)', ...style }}><LIcon name={icon} size={size * 0.55} color={fg} sw={2.6} /></div>
);

/* dedo: indicador de toque plano */
export const Finger: React.FC<{ x: number; y: number; down?: boolean; show?: number }> = ({ x, y, down, show = 1 }) => (
  <div style={{ position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: '50%', background: 'rgba(43,43,43,.3)', border: '4px solid #fff', boxShadow: '0 4px 14px rgba(0,0,0,.18)', scale: `${(down ? 0.8 : 1) * show}`, opacity: show }} />
);

/* rejilla de mes con casillas del sistema */
export type DayK = 'plain' | 'me' | 'pa' | 'hol' | 'need' | 'we';
export type DayP = { kind?: DayK; scale?: number; sch?: boolean; stripes?: boolean; glow?: string; opacity?: number; lift?: number };
export const Grid: React.FC<{ x: number; y: number; s: number; g: number; n?: number; cols?: number; cell: (i: number) => DayP; dark?: boolean; nums?: boolean }> = ({ x, y, s, g, n = 35, cols = 7, cell, dark, nums = true }) => (
  <>
    {Array.from({ length: n }).map((_, i) => {
      const c = cell(i);
      return <Day key={i} n={nums ? (i % 31) + 1 : 0} x={x + (i % cols) * (s + g)} y={y + Math.floor(i / cols) * (s + g) - (c.lift ?? 0)} s={s} dark={dark} kind={c.kind ?? (i % cols > 4 ? 'we' : 'plain')} scale={c.scale ?? 1} opacity={c.opacity ?? 1} sch={c.sch} stripes={c.stripes} glow={c.glow} />;
    })}
  </>
);
export const gxy = (x: number, y: number, s: number, g: number, i: number, cols = 7) => [x + (i % cols) * (s + g) + s / 2, y + Math.floor(i / cols) * (s + g) + s / 2] as const;

/* casilla de día del sistema (.d): radio 8 sobre 46 px */
export const Day: React.FC<{ n: number; x: number; y: number; s: number; kind?: DayK; dark?: boolean; scale?: number; opacity?: number; sch?: boolean; stripes?: boolean; glow?: string }> = ({ n, x, y, s, kind = 'plain', dark, scale = 1, opacity = 1, sch, stripes, glow }) => {
  const c = dark
    ? { plain: [D.dCell, D.dInk], me: [D.dMe, '#141414'], pa: [D.dPa, '#141414'], hol: ['#f2c661', '#2b2b2b'], need: [D.dReqBg, D.dReq], we: [D.dSurf, D.dMut] }[kind]
    : { plain: [D.cell, D.ink], me: [D.me, '#fff'], pa: [D.pa, D.onPa], hol: [D.hol, D.ink], need: [D.reqBg, D.req], we: [D.surf, D.ink] }[kind];
  const bold = kind !== 'plain' && kind !== 'we';
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s * 0.18, background: c[0], backgroundImage: stripes ? `repeating-linear-gradient(135deg, rgba(0,0,0,.3) 0 ${s * 0.09}px, transparent ${s * 0.09}px ${s * 0.18}px)` : undefined, color: c[1], display: 'grid', placeItems: 'center', fontFamily: FONT, fontWeight: bold ? 700 : 400, fontSize: s * 0.36, boxShadow: [kind === 'need' ? `inset 0 0 0 ${Math.max(2, s * 0.05)}px ${dark ? D.dReq : D.req}` : kind === 'we' ? `inset 0 0 0 1px ${dark ? D.dLine : D.line}` : '', glow ? `0 0 0 ${s * 0.08}px ${glow}` : ''].filter(Boolean).join(', ') || 'none', scale: `${scale}`, opacity, boxSizing: 'border-box' }}>
      {n > 0 ? n : null}
      {sch && <div style={{ position: 'absolute', left: '22%', right: '22%', bottom: '8%', height: Math.max(3, s * 0.07), borderRadius: 4, background: kind === 'me' || kind === 'pa' ? '#fff' : D.acc }} />}
    </div>
  );
};

export { K };
