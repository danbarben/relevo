import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/BricolageGrotesque';
import { loadFont as loadBody } from '@remotion/google-fonts/Onest';

export const DISPLAY = loadFont('normal', { weights: ['600', '800'], subsets: ['latin', 'latin-ext'] }).fontFamily;
export const BODY = loadBody('normal', { weights: ['500', '700'], subsets: ['latin', 'latin-ext'] }).fontFamily;

export const C = {
  ink: '#0b0819', night: '#141127', surface: '#282540', brand: '#5e3bc5', glow: '#8b6cf0', lilac: '#b5adfe',
  mint: '#a7e3a5', sky: '#a9d3f2', gold: '#f2c661', red: '#ff7d87', white: '#ffffff', muted: '#b9b5d3',
};

export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.7, 0, 0.2, 1);
export const back = Easing.bezier(0.34, 1.56, 0.64, 1);

/** progreso 0→1 entre dos fotogramas */
export const t = (f: number, from: number, dur: number, ease = out) =>
  interpolate(f, [from, from + dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });

/* fondo vivo: dos luces que derivan y un grano fino */
export const Stage: React.FC<{ children: React.ReactNode; a?: string; b?: string; base?: string }> = ({ children, a = C.brand, b = '#2b1a72', base = C.ink }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: base, color: C.white, fontFamily: BODY, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: 1500, height: 1500, borderRadius: '50%', left: -420 + Math.sin(f / 55) * 140, top: -760 + Math.cos(f / 70) * 90, background: `radial-gradient(circle, ${a}aa 0%, ${a}00 62%)` }} />
      <div style={{ position: 'absolute', width: 1300, height: 1300, borderRadius: '50%', right: -420 + Math.cos(f / 64) * 130, bottom: -720 + Math.sin(f / 48) * 80, background: `radial-gradient(circle, ${b}cc 0%, ${b}00 62%)` }} />
      {children}
      <svg style={{ position: 'absolute', inset: 0, opacity: 0.09, mixBlendMode: 'overlay', pointerEvents: 'none' }} width="1920" height="1080">
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed={Math.floor(f / 2) % 12} /></filter>
        <rect width="1920" height="1080" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

/* titular cinético: cada palabra sube desde detrás de una máscara */
export const Words: React.FC<{ text: string; at?: number; size?: number; color?: string; stagger?: number; style?: React.CSSProperties; center?: boolean }> = ({ text, at = 0, size = 110, color = C.white, stagger = 4, style, center }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: size, lineHeight: 1.02, letterSpacing: -size * 0.028, color, display: 'flex', flexWrap: 'wrap', columnGap: size * 0.24, justifyContent: center ? 'center' : 'flex-start', ...style }}>
      {text.split(' ').map((w, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: size * 0.14, marginBottom: -size * 0.14 }}>
          <span style={{ display: 'inline-block', translate: `0px ${(1 - t(f, at + i * stagger, 18)) * 115}%`, rotate: `${(1 - t(f, at + i * stagger, 18)) * 6}deg` }}>{w}</span>
        </span>
      ))}
    </div>
  );
};

export const Sub: React.FC<{ children: React.ReactNode; at?: number; style?: React.CSSProperties }> = ({ children, at = 10, style }) => {
  const f = useCurrentFrame();
  return <div style={{ fontSize: 36, lineHeight: 1.4, color: C.muted, fontWeight: 500, opacity: t(f, at, 18), translate: `0px ${(1 - t(f, at, 18)) * 28}px`, ...style }}>{children}</div>;
};

/* el símbolo: dos testigos girando alrededor de los niños */
export const Mark: React.FC<{ size: number; spin?: number; draw?: number }> = ({ size, spin = 0, draw = 1 }) => (
  <svg viewBox="0 0 1024 1024" width={size} height={size} style={{ rotate: `${spin}deg`, overflow: 'visible' }}>
    <g fill="none" strokeWidth="92" strokeLinecap="round">
      <path d="M431.3 733.8 A236 236 0 0 1 322.2 371.6" stroke="#fff" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
      <path d="M592.7 290.2 A236 236 0 0 1 701.8 652.4" stroke="#cbc7fc" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
    </g>
    <g opacity={draw > 0.9 ? 1 : 0}>
      <path d="M262 303 L448 283 L398 417 Z" fill="#fff" stroke="#fff" strokeWidth="18" strokeLinejoin="round" />
      <path d="M762 721 L576 741 L626 607 Z" fill="#cbc7fc" stroke="#cbc7fc" strokeWidth="18" strokeLinejoin="round" />
    </g>
    <circle cx="512" cy="512" r={64 * Math.min(1, draw * 1.6)} fill="#fff" />
  </svg>
);

/* móvil en perspectiva con las capturas reales de la app */
export type Frame = { src: string; at: number };
export const PHONE_W = 390, PHONE_H = 844;
export const Phone: React.FC<{ frames: Frame[]; h?: number; ry?: number; rx?: number; rz?: number; taps?: { x: number; y: number; at: number }[]; style?: React.CSSProperties }> = ({ frames, h = 940, ry = -14, rx = 4, rz = 0, taps = [], style }) => {
  const f = useCurrentFrame();
  const k = h / PHONE_H, w = PHONE_W * k, bez = 14;
  return (
    <div style={{ perspective: 2200, ...style }}>
      <div style={{ width: w + bez * 2, height: h + bez * 2, borderRadius: 68, padding: bez, background: 'linear-gradient(145deg,#5a5480,#191531 38%,#0d0a1d 70%,#453d73)', boxShadow: '0 70px 140px rgba(0,0,0,.6), 0 0 0 2px rgba(255,255,255,.07), 0 30px 90px rgba(94,59,197,.45)', transform: `rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg) translateY(${Math.sin(f / 38) * 9}px)`, boxSizing: 'border-box' }}>
        <div style={{ position: 'relative', width: w, height: h, borderRadius: 54, overflow: 'hidden', background: C.night }}>
          {frames.map((fr, i) => (
            <Img key={i} src={staticFile('shots/' + fr.src + '.png')} style={{ position: 'absolute', inset: 0, width: w, height: h, opacity: i === 0 ? 1 : t(f, fr.at, 7) }} />
          ))}
          {taps.map((p, i) => {
            const a = t(f, p.at - 6, 8), b = t(f, p.at, 18);
            return f > p.at - 6 && f < p.at + 20 ? (
              <React.Fragment key={i}>
                <div style={{ position: 'absolute', left: p.x * k - 30, top: p.y * k - 30, width: 60, height: 60, borderRadius: 30, background: 'rgba(255,255,255,.55)', border: '3px solid #fff', opacity: a * (1 - t(f, p.at + 6, 10)), scale: `${1.5 - a * 0.6}` }} />
                <div style={{ position: 'absolute', left: p.x * k - 30, top: p.y * k - 30, width: 60, height: 60, borderRadius: 30, border: '4px solid #fff', opacity: (1 - b) * (f >= p.at ? 1 : 0), scale: `${1 + b * 1.8}` }} />
              </React.Fragment>
            ) : null;
          })}
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(115deg, rgba(255,255,255,0) 35%, rgba(255,255,255,.07) 48%, rgba(255,255,255,0) 61%)`, translate: `${interpolate(f, [0, 220], [-w * 0.6, w * 0.8])}px 0px` }} />
        </div>
      </div>
    </div>
  );
};

/* tarjeta recortada de la app, flotando */
export const Shot: React.FC<{ src: string; width: number; style?: React.CSSProperties }> = ({ src, width, style }) => (
  <Img src={staticFile('shots/' + src + '.png')} style={{ width, borderRadius: 28, boxShadow: '0 60px 120px rgba(0,0,0,.55), 0 0 0 2px rgba(255,255,255,.1)', display: 'block', ...style }} />
);

export const Burst: React.FC<{ at: number; x: number; y: number; color?: string }> = ({ at, x, y, color = C.mint }) => {
  const f = useCurrentFrame();
  const p = t(f, at, 28);
  if (f < at || p >= 1) return null;
  return (
    <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} width="1920" height="1080">
      <circle cx={x} cy={y} r={40 + p * 520} fill="none" stroke={color} strokeWidth={14 * (1 - p)} opacity={1 - p} />
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2 + random('a' + i) * 0.3, d = 90 + p * (260 + random('d' + i) * 260);
        return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={9 * (1 - p)} fill={i % 3 ? color : '#fff'} />;
      })}
    </svg>
  );
};
