import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { C, FONT } from './theme';

/* aparición: sube y se funde, con un poco de muelle */
export const useIn = (delay = 0, dist = 60) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: { damping: 18, stiffness: 120 } });
  return { opacity: interpolate(p, [0, 1], [0, 1]), transform: `translateY(${interpolate(p, [0, 1], [dist, 0])}px)` };
};

export const Bg: React.FC<{ children: React.ReactNode; glow?: string }> = ({ children, glow = C.brand }) => {
  const f = useCurrentFrame();
  const x = 50 + Math.sin(f / 60) * 12;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(1200px 1000px at ${x}% 18%, ${glow}55, transparent 60%), ${C.night}`, fontFamily: FONT, color: C.fg }}>
      {children}
    </AbsoluteFill>
  );
};

/* titular de escena arriba y texto de apoyo */
export const Title: React.FC<{ kicker?: string; title: string; sub?: string; top?: number }> = ({ title, sub, top = 150 }) => {
  const a = useIn(0), b = useIn(8);
  return (
    <div style={{ position: 'absolute', top, left: 90, right: 90 }}>
      <div style={{ ...a, fontSize: 76, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1.5 }}>{title}</div>
      {sub && <div style={{ ...b, fontSize: 40, lineHeight: 1.4, color: C.muted, marginTop: 28 }}>{sub}</div>}
    </div>
  );
};

/* marco de móvil */
export const Phone: React.FC<{ children: React.ReactNode; top?: number; delay?: number }> = ({ children, top = 620, delay = 6 }) => {
  const s = useIn(delay, 140);
  return (
    <div style={{ ...s, position: 'absolute', left: 150, right: 150, top, height: 1160, borderRadius: 72, background: C.night, border: `14px solid #2b2840`, boxShadow: '0 40px 120px rgba(0,0,0,.55)', overflow: 'hidden' }}>
      <div style={{ height: 96, display: 'flex', alignItems: 'center', gap: 18, padding: '0 40px', borderBottom: `2px solid ${C.stroke}` }}>
        <Img src={staticFile('icon.svg')} style={{ width: 52, height: 52, borderRadius: 14 }} />
        <span style={{ fontSize: 36, fontWeight: 700 }}>Relevo</span>
      </div>
      <div style={{ padding: 36 }}>{children}</div>
    </div>
  );
};

export const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: C.surface, borderRadius: 28, padding: 32, ...style }}>{children}</div>
);

export const Pill: React.FC<{ children: React.ReactNode; bg: string; fg?: string }> = ({ children, bg, fg = C.ink }) => (
  <span style={{ background: bg, color: fg, borderRadius: 999, padding: '8px 20px', fontSize: 26, fontWeight: 700, whiteSpace: 'nowrap' }}>{children}</span>
);

export const ease = Easing.bezier(0.1, 0.9, 0.2, 1);
