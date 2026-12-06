import React from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';
import { back, inOut, t } from '../spot/kit';
import { AppIcon, FONT } from './parts';
import { Avatar, Bar, Card, Chip, D, Day, DayK, DayP, Device, Finger, Grid, LIcon, Ring, Stage, FLOAT, gxy } from './simple';

/* Vídeo de funciones, versión sencilla: el sistema de diseño de Claude Design y las pantallas reales de la app.
   Sin ilustraciones. Coordenadas de pantalla en px CSS de las capturas (390 × 844). */

export type SceneProps = { d: number };
const at = (d: number, p: number) => Math.round(d * p);

/* ───────── 1 · el problema (tema oscuro del sistema) ───────── */
export const Problem: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const a = at(d, 0.03), b = at(d, 0.27), c = at(d, 0.5), k = at(d, 0.8);
  const S = 96, G = 12, X = (1920 - (14 * S + 13 * G)) / 2, Y = (1080 - (5 * S + 4 * G)) / 2;
  const n23 = Math.round(23 * t(f, b, 44, inOut));
  const rank = Array.from({ length: 70 }, (_, i) => i).sort((p, q) => random('o' + p) - random('o' + q));
  const order: number[] = []; rank.forEach((v, r) => (order[v] = r));
  const dim = t(f, c, 24, inOut), gone = t(f, k, 14);
  const cnt = Array.from({ length: 12 }).reduce<number>((s, _, i) => s + t(f, c + 6 + i * 5, 10, inOut), 0);
  return (
    <Stage dark>
      <div style={{ position: 'absolute', inset: 0, opacity: (1 - dim * 0.7) * (1 - gone), filter: `blur(${dim * 6}px)`, scale: `${1 - dim * 0.08}` }}>
        {Array.from({ length: 70 }).map((_, i) => {
          const show = t(f, a + (i % 14) * 1.2 + Math.floor(i / 14) * 2, 16, back);
          const vac = order[i] < n23;
          const need = !vac && f > b + 50;
          const pulse = need ? 1 + Math.sin((f - i * 3) / 5) * 0.04 : 1;
          return <Day key={i} n={(i % 31) + 1} x={X + (i % 14) * (S + G)} y={Y + Math.floor(i / 14) * (S + G)} s={S} dark kind={vac ? 'me' : need ? 'need' : 'plain'} scale={show * pulse * (vac ? 1 + (1 - t(f, b + order[i] * 1.8, 10)) * 0.2 : 1)} />;
        })}
      </div>
      {/* los mensajes: notificaciones que se apilan sin parar */}
      {f >= c && Array.from({ length: 12 }).map((_, i) => {
        const e = t(f, c + 6 + i * 5, 12, back);
        if (e <= 0) return null;
        const y = 820 - (cnt - 1 - i) * 104;
        const who = i % 3 === 1 ? 'S' : 'A';
        const wd = 380 + random('w' + i) * 200;
        return (
          <div key={i} style={{ position: 'absolute', left: 960 - wd / 2 + (i % 2 ? 40 : -40), top: y, width: wd, height: 84, borderRadius: 24, background: D.dSurf, border: `1px solid ${D.dLine}`, boxShadow: '0 8px 28px rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box', scale: `${e}`, opacity: Math.min(1, e) * (1 - gone) * (y < 60 ? Math.max(0, y / 60) : 1), translate: `${(1 - Math.min(1, e)) * 300}px 0px` }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: who === 'A' ? D.dMe : D.dPa, color: '#141414', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 22, flex: 'none' }}>{who}</div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ height: 12, width: '45%', borderRadius: 6, background: D.dMut, opacity: 0.8 }} />
              <div style={{ height: 10, width: `${60 + random('l' + i) * 35}%`, borderRadius: 5, background: D.dLine }} />
            </div>
          </div>
        );
      })}
      {f >= k && (
        <AbsoluteFill>
          <Avatar l="A" bg={D.dMe} fg="#141414" size={240} style={{ left: 960 - 120 - 260 * t(f, k, 22, back), top: 420, translate: `0px ${Math.sin(f / 6) * 8}px`, scale: `${t(f, k, 18, back)}` }} />
          <Avatar l="S" bg={D.dPa} fg="#141414" size={240} style={{ left: 960 - 120 + 260 * t(f, k, 22, back), top: 420, translate: `0px ${Math.cos(f / 6) * 8}px`, scale: `${t(f, k, 18, back)}` }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 220, color: D.dPa, scale: `${t(f, k + 10, 18, back)}`, rotate: `${Math.sin(f / 7) * 6}deg` }}>?</div>
        </AbsoluteFill>
      )}
    </Stage>
  );
};

/* ───────── 2 · de la noche al blanco: Relevo ───────── */
export const Reveal: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const hit = at(d, 0.33), open = t(f, at(d, 0.52), 24, inOut);
  const draw = t(f, hit - 16, 30, inOut);
  const light = t(f, hit - 2, 16, inOut);
  const kinds = ['me', 'pa', 'need', 'hol'] as const;
  return (
    <Stage tone="sage">
      <AbsoluteFill style={{ background: D.dBg, clipPath: `circle(${(1 - light) * 120}% at 50% 50%)` }} />
      {Array.from({ length: 40 }).map((_, i) => {
        const p = t(f, i * 0.2, hit - 4, inOut);
        const x = 960 + (random('x' + i) - 0.5) * 2300 * (1 - p), y = 540 + (random('y' + i) - 0.5) * 1300 * (1 - p);
        return <Day key={i} n={(i % 28) + 1} x={x - 30} y={y - 30} s={60} dark kind={kinds[i % 4]} opacity={1 - t(f, hit - 6, 6)} scale={1 - p * 0.5} />;
      })}
      <Ring at={hit} x={960} y={540} r={200} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: open * 70 }}>
        <AppIcon size={340} draw={draw} spin={(1 - t(f, hit - 16, 46)) * -200} style={{ scale: `${t(f, hit - 12, 24, back) * (1.3 - open * 0.3)}` }} />
        <div style={{ width: open * 980, overflow: 'hidden', whiteSpace: 'nowrap', paddingBottom: 24 }}>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 290, letterSpacing: -8, lineHeight: 1, color: D.ink, translate: `${(1 - open) * -300}px 0px` }}>Relevo</div>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};

/* ───────── 3 · un calendario para los dos: el gesto en grande y la app de verdad ───────── */
const CS = 100, CG = 14, CX = 170, CY = 300;
export const Calendar: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const tap = at(d, 0.3), sw0 = at(d, 0.4), sw1 = at(d, 0.52), vac = at(d, 0.62), hol = at(d, 0.74), exc = at(d, 0.86);
  const week = [15, 16, 17, 18, 19];
  const swipe = t(f, sw0, sw1 - sw0, inOut);
  const xy = (i: number) => gxy(CX, CY, CS, CG, i);
  const way: [number, number, number][] = [[tap - 22, 900, 980], [tap, ...xy(9)], [sw0 - 6, ...xy(15)], [sw1, ...xy(19)], [hol - 10, ...xy(24)], [exc - 8, ...xy(30)], [exc + 2, ...xy(31)]];
  const px = interpolate(f, way.map((w) => w[0]), way.map((w) => w[1]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: inOut });
  const py = interpolate(f, way.map((w) => w[0]), way.map((w) => w[2]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: inOut });
  const down = Math.abs(f - tap) < 4 || (f >= sw0 && f <= sw1) || Math.abs(f - hol) < 4 || (f >= exc - 8 && f <= exc + 4);
  const pop = (from: number) => 1 + (1 - t(f, from, 12, back)) * 0.3;
  const glow = (c: string) => (f >= vac && f < vac + 40 ? c + '55' : undefined);
  const cell = (i: number): DayP => {
    const appear = t(f, 6 + (i % 7) * 1.5 + Math.floor(i / 7) * 2.5, 16, back);
    if (i === 9 && f >= tap) return { kind: 'me', scale: appear * pop(tap), glow: glow(D.me) };
    const wi = week.indexOf(i), wt = sw0 + ((sw1 - sw0) * (wi + 0.3)) / 5;
    if (wi >= 0 && swipe * 5 > wi + 0.2) return { kind: 'pa', scale: appear * pop(wt), glow: glow(D.pa) };
    if (i === 24 && f >= hol) return { kind: 'hol', scale: appear * pop(hol) };
    const et = exc - 8 + (i - 30) * 8;
    if ((i === 30 || i === 31) && f >= et) return { kind: 'me', stripes: true, scale: appear * pop(et) };
    return { scale: appear };
  };
  const cardIn = t(f, 0, 26, back);
  return (
    <Stage tone="sage">
      <div style={{ position: 'absolute', inset: 0, scale: `${0.9 + cardIn * 0.1}`, opacity: Math.min(1, cardIn * 2), transformOrigin: '560px 560px' }}>
        <Card x={CX - 44} y={CY - 150} w={7 * CS + 6 * CG + 88} h={5 * CS + 4 * CG + 196} r={28} />
        <Bar x={CX} y={CY - 104} w={240} h={30} c={D.ink} style={{ opacity: 0.85 }} />
        <Avatar l="A" bg={D.me} fg="#fff" size={64} style={{ left: CX + 7 * CS + 6 * CG - 108, top: CY - 120, scale: `${t(f, 14, 18, back)}` }} />
        <Avatar l="S" bg={D.pa} fg={D.onPa} size={64} style={{ left: CX + 7 * CS + 6 * CG - 60, top: CY - 120, scale: `${t(f, 20, 18, back)}`, outline: `4px solid ${D.surf}` }} />
        <Grid x={CX} y={CY} s={CS} g={CG} cell={cell} />
        <Ring at={tap} x={xy(9)[0]} y={xy(9)[1]} color={D.me} r={70} />
        <Ring at={hol} x={xy(24)[0]} y={xy(24)[1]} color="#f2c661" r={70} />
        {f >= sw0 && f <= sw1 + 8 && <div style={{ position: 'absolute', left: xy(15)[0] - CS / 2 - 8, top: xy(15)[1] - CS / 2 - 8, width: (xy(19)[0] - xy(15)[0] + CS + 16) * swipe, height: CS + 16, borderRadius: 26, border: `5px solid ${D.ink}`, opacity: 0.35 * (1 - t(f, sw1, 8)), boxSizing: 'border-box' }} />}
        <Finger x={px} y={py} down={down} show={t(f, tap - 26, 10) * (1 - t(f, exc + 16, 10))} />
      </div>
      <Device from="right" enter={4} h={860}
        screens={[{ src: 'cal', at: 0 }, { src: 'cal-select', at: tap + 12 }, { src: 'cal-done', at: vac + 4 }]}
        cam={[{ at: 0, z: 1, cx: 1480 }, { at: tap - 30, z: 1.45, x: 220, y: 250, dur: 30 }, { at: sw1 - 10, z: 1.4, x: 195, y: 676, dur: 28 }, { at: vac + 12, z: 1, x: 195, y: 422, dur: 28 }]}
        taps={[{ x: 194, y: 213, at: tap }, { x: 244, y: 213, at: tap + 12 }, { x: 79, y: 699, at: vac }]}
        marks={[{ x: 25, y: 668, w: 224, h: 62, at: sw1 + 14, to: vac - 2 }]} />
    </Stage>
  );
};

/* ───────── 4 · los huecos se iluminan: barrido que los encuentra ───────── */
const GAPS = [2, 3, 4, 10, 11, 22, 23, 25, 30, 31];
const COVER: Record<number, DayK> = { 0: 'me', 1: 'me', 7: 'pa', 8: 'pa', 9: 'me', 14: 'me', 15: 'pa', 16: 'pa', 17: 'pa', 18: 'pa', 21: 'me', 28: 'me', 29: 'pa', 24: 'hol', 32: 'me' };
export const Gaps: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const S = 112, G = 16, X = 150, Y = 210, W = 7 * S + 6 * G;
  const s0 = at(d, 0.08), s1 = at(d, 0.5);
  const sweep = t(f, s0, s1 - s0, inOut), sx = X - 40 + sweep * (W + 80);
  const cell = (i: number): DayP => {
    if (COVER[i]) return { kind: COVER[i], opacity: 1 - t(f, s1, 20) * 0.55 };
    if (GAPS.includes(i)) {
      const cx = gxy(X, Y, S, G, i)[0], hit = cx < sx;
      if (!hit) return {};
      const k = s0 + ((cx - X + 40) / (W + 80)) * (s1 - s0);
      return { kind: 'need', scale: 1 + (1 - t(f, k, 14, back)) * 0.35 + (f > s1 ? Math.sin((f - i * 4) / 6) * 0.04 : 0), glow: 'rgba(229,29,82,.18)', lift: f > s1 ? 6 : 0 };
    }
    return { opacity: 1 - t(f, s1, 20) * 0.55 };
  };
  return (
    <Stage tone="char">
      <Grid x={X} y={Y} s={S} g={G} cell={cell} />
      {f >= s0 && f <= s1 + 10 && <div style={{ position: 'absolute', left: sx - 3, top: Y - 40, width: 6, height: 5 * S + 4 * G + 80, borderRadius: 3, background: D.acc, boxShadow: `0 0 40px 12px rgba(229,29,82,.25)`, opacity: 1 - t(f, s1, 10) }} />}
      <Device from="right" enter={6} h={860} screens={[{ src: 'plan', at: 0 }]}
        cam={[{ at: 0, z: 1, cx: 1500 }, { at: s1 - 6, z: 1.9, x: 195, y: 465, cx: 1450, dur: 30 }]}
        marks={[{ x: 30, y: 447, w: 330, h: 28, at: s1 + 28 }]} />
    </Stage>
  );
};

/* ───────── 5 · el calendario del cole: documento → escaneo → fechas al calendario ───────── */
export const School: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const up = at(d, 0.12), scan0 = at(d, 0.3), scan1 = at(d, 0.5), fly = at(d, 0.52);
  const DX = 820, DY = 190, DW = 380, DH = 520;
  const GX = 1300, GY = 300, S = 70, G = 10;
  const TARGET = [4, 11, 18, 19, 20, 25];
  const drop = t(f, up + 4, 24, back);
  const lines = Array.from({ length: 9 });
  const scanY = DY + 60 + t(f, scan0, scan1 - scan0, inOut) * (DH - 110);
  return (
    <Stage tone="sage">
      <Device from="left" h={860} screens={[{ src: 'kid-agenda', at: 0 }, { src: 'cal', at: at(d, 0.7) }]}
        cam={[{ at: 0, z: 1.5, x: 195, y: 250, cx: 400 }, { at: at(d, 0.66), z: 1, x: 195, y: 422, dur: 18 }, { at: at(d, 0.74), z: 1.3, x: 230, y: 320, dur: 26 }]}
        taps={[{ x: 130, y: 199, at: up }, { x: 84, y: 295, at: scan0 - 6 }]}
        marks={[{ x: 33, y: 177, w: 195, h: 43, at: up + 4, to: scan0 - 10 }, { x: 33, y: 273, w: 102, h: 43, at: scan0 - 2, to: at(d, 0.66) }]} />
      {/* el documento del cole */}
      <div style={{ position: 'absolute', inset: 0, translate: `0px ${(1 - drop) * -900}px`, rotate: `${(1 - drop) * -8}deg`, opacity: f >= up ? 1 : 0 }}>
        <Card x={DX} y={DY} w={DW} h={DH} r={20} />
        <div style={{ position: 'absolute', left: DX + 30, top: DY + 30, width: 52, height: 52, borderRadius: 12, background: D.accSoft, display: 'grid', placeItems: 'center' }}><LIcon name="cal" size={30} color={D.accInk} /></div>
        <Bar x={DX + 100} y={DY + 46} w={200} h={20} c={D.ink} style={{ opacity: 0.8 }} />
        {lines.map((_, i) => {
          const ly = DY + 120 + i * 42, hit = scanY > ly && f >= scan0;
          const date = i % 2 === 0;
          return <React.Fragment key={i}>
            <Bar x={DX + 30} y={ly} w={date ? 90 : 70} h={18} c={hit && date ? D.accSoft : D.cell} />
            <Bar x={DX + 140} y={ly} w={180 - (i % 3) * 40} h={18} c={D.cell} />
          </React.Fragment>;
        })}
        {f >= scan0 && f <= scan1 + 6 && <div style={{ position: 'absolute', left: DX - 14, top: scanY, width: DW + 28, height: 5, borderRadius: 3, background: D.acc, boxShadow: '0 0 30px 8px rgba(229,29,82,.25)', opacity: 1 - t(f, scan1, 6) }} />}
      </div>
      {/* el mes que recibe las fechas */}
      <div style={{ position: 'absolute', inset: 0, opacity: t(f, scan0, 16), translate: `${(1 - t(f, scan0, 24, inOut)) * 200}px 0px` }}>
        <Card x={GX - 30} y={GY - 40} w={7 * S + 6 * G + 60} h={5 * S + 4 * G + 70} r={22} />
        <Grid x={GX} y={GY} s={S} g={G} nums={false} cell={(i) => {
          const k = TARGET.indexOf(i);
          return k >= 0 && f >= fly + 14 + k * 4 ? { sch: true, kind: i === 25 ? 'hol' : 'plain', scale: 1 + (1 - t(f, fly + 14 + k * 4, 10, back)) * 0.3 } : {};
        }} />
      </div>
      {TARGET.map((c, k) => {
        const p = t(f, fly + k * 4, 16, inOut);
        if (f < fly + k * 4 || f > fly + k * 4 + 18) return null;
        const [tx, ty] = gxy(GX, GY, S, G, c);
        const sx = DX + 75, sy = DY + 129 + k * 84;
        return <div key={k} style={{ position: 'absolute', left: sx + (tx - sx) * p - 40, top: sy + (ty - sy) * p - Math.sin(p * Math.PI) * 120 - 14, width: 80, height: 28, borderRadius: 14, background: D.accSoft, border: `2px solid ${D.acc}`, boxSizing: 'border-box' }} />;
      })}
    </Stage>
  );
};

/* ───────── 6 · el plan: os turnáis y el año entero cabe en una pantalla ───────── */
const YS = 22, YG = 5, MW = 7 * YS + 6 * YG, MH = 5 * YS + 4 * YG;
const noSchool = (m: number, i: number) => i % 7 < 5 && (random(`ns${m}-${i}`) < ([6, 7].includes(m) ? 0.95 : [3, 11, 0].includes(m) ? 0.4 : 0.12));
export const Plan: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const fill0 = at(d, 0.06), fill1 = at(d, 0.56), shrink = at(d, 0.6);
  const YX = 960 - (4 * MW + 3 * 50) / 2, YY = 230;
  const prog = t(f, fill0, fill1 - fill0, inOut);
  const s = t(f, shrink, 24, inOut);
  const turn = Math.floor((f - fill0) / 16) % 2; // a quién le toca
  const bx = interpolate(Math.sin(((f - fill0) / 16) * Math.PI - Math.PI / 2), [-1, 1], [330, 1590]);
  const by = 520 - Math.abs(Math.cos(((f - fill0) / 16) * Math.PI)) * 0 - Math.sin((((f - fill0) % 16) / 16) * Math.PI) * 140;
  return (
    <Stage tone="char">
      <div style={{ position: 'absolute', inset: 0, scale: `${1 - s * 0.6}`, opacity: 1 - s, transformOrigin: '960px 560px' }}>
        {Array.from({ length: 12 }).map((_, m) => {
          const mx = YX + (m % 4) * (MW + 50), my = YY + Math.floor(m / 4) * (MH + 60);
          return (
            <React.Fragment key={m}>
              <Bar x={mx} y={my - 26} w={50} h={12} c={D.line} />
              <Grid x={mx} y={my} s={YS} g={YG} nums={false} cell={(i) => {
                if (!noSchool(m, i)) return { kind: i % 7 > 4 ? 'we' : 'plain' };
                const order = (m * 35 + i) / 420;
                if (prog <= order) return { kind: 'need' };
                return { kind: (Math.floor(i / 7) + m) % 2 ? 'pa' : 'me', scale: 1 + (1 - Math.min(1, (prog - order) * 20)) * 0.4 };
              }} />
            </React.Fragment>
          );
        })}
      </div>
      <div style={{ opacity: 1 - s }}>
        <Avatar l="A" bg={D.me} fg="#fff" size={150} style={{ left: 330 - 75 - 70, top: 520 - 75 + 200, scale: `${t(f, 0, 18, back) * (turn === 0 ? 1.12 : 1)}` }} />
        <Avatar l="S" bg={D.pa} fg={D.onPa} size={150} style={{ left: 1590 - 75 + 70, top: 520 - 75 + 200, scale: `${t(f, 4, 18, back) * (turn === 1 ? 1.12 : 1)}` }} />
        {f >= fill0 && f < fill1 && <div style={{ position: 'absolute', left: bx - 45, top: by + 180, rotate: `${(f - fill0) * 11}deg` }}><AppIcon size={90} /></div>}
      </div>
      <Device from="pop" enter={shrink + 4} h={880} screens={[{ src: 'plan', at: 0 }]}
        cam={[{ at: 0, z: 1 }, { at: shrink + 30, z: 1.5, x: 195, y: 600, dur: 30 }]}
        marks={[{ x: 30, y: 447, w: 330, h: 28, at: shrink + 50 }]} opacity={f >= shrink ? 1 : 0} />
    </Stage>
  );
};

/* ───────── 7 · ¿quién pierde menos con el permiso sin sueldo? la balanza ───────── */
export const Money: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const a1 = at(d, 0.06), b1 = at(d, 0.18), tip = at(d, 0.3), win = at(d, 0.42), law = at(d, 0.55);
  const PX = 560, PY = 360, L = 330;
  const ang = interpolate(f, [tip, tip + 30], [0, 12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: back });
  const r = (ang * Math.PI) / 180;
  const lx = PX - Math.cos(r) * L, ly = PY + Math.sin(r) * L, rx = PX + Math.cos(r) * L, ry = PY - Math.sin(r) * L;
  const Pan: React.FC<{ x: number; y: number; n: number; at0: number; who: 'A' | 'S'; dim: number; won: boolean }> = ({ x, y, n, at0, who, dim, won }) => (
    <>
      <div style={{ position: 'absolute', left: x - 1.5, top: y, width: 3, height: 120, background: D.mut }} />
      <div style={{ position: 'absolute', left: x - 130, top: y + 120, width: 260, height: 14, borderRadius: 7, background: D.ink }} />
      {Array.from({ length: n }).map((_, i) => {
        const p = t(f, at0 + i * 4, 16, back);
        return <div key={i} style={{ position: 'absolute', left: x - 100 + (i % 3) * 70, top: y + 120 - 64 - Math.floor(i / 3) * 66 + (1 - p) * -300, width: 60, height: 60, borderRadius: 11, background: who === 'A' ? D.me : D.pa, opacity: Math.min(1, p) * (1 - dim * 0.5) }} />;
      })}
      <Avatar l={who} bg={who === 'A' ? D.me : D.pa} fg={who === 'A' ? '#fff' : D.onPa} size={100} style={{ left: x - 50, top: y + 160, opacity: 1 - dim * 0.5, scale: `${won ? 1 + (1 - t(f, win, 14, back)) * 0.3 : 1}` }} />
      {won && f >= win && <Chip icon="check" bg={D.me} fg="#fff" size={64} style={{ left: x + 24, top: y + 150, scale: `${t(f, win, 16, back)}` }} />}
    </>
  );
  return (
    <Stage tone="sage">
      <div style={{ position: 'absolute', inset: 0, translate: `${-t(f, law - 10, 30, inOut) * 120}px 0px` }}>
        <div style={{ position: 'absolute', left: PX - 50, top: PY, width: 0, height: 0, borderLeft: '50px solid transparent', borderRight: '50px solid transparent', borderBottom: `400px solid ${D.surf}` }} />
        <div style={{ position: 'absolute', left: PX - L - 20, top: PY - 7, width: 2 * L + 40, height: 14, borderRadius: 7, background: D.ink, rotate: `${-ang}deg` }} />
        <div style={{ position: 'absolute', left: PX - 18, top: PY - 18, width: 36, height: 36, borderRadius: '50%', background: D.acc }} />
        <Pan x={lx} y={ly} n={6} at0={a1} who="A" dim={t(f, win, 16)} won={false} />
        <Pan x={rx} y={ry} n={3} at0={b1} who="S" dim={0} won />
      </div>
      <Device from="right" enter={law - 12} h={860} screens={[{ src: 'plan-law', at: 0 }]}
        cam={[{ at: 0, z: 1, cx: 1460 }, { at: law + 18, z: 1.6, x: 195, y: 280, cx: 1420, dur: 30 }]}
        marks={[{ x: 33, y: 224, w: 323, h: 105, at: law + 44 }]} />
    </Stage>
  );
};

/* ───────── 8 · cuidadores: se les pregunta uno a uno hasta que alguien dice sí ───────── */
export const Carers: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const rows = [{ l: 'C', no: at(d, 0.3) }, { l: 'J', no: at(d, 0.46) }, { l: 'L', yes: at(d, 0.64) }, { l: 'R' }];
  const asks = [at(d, 0.2), at(d, 0.36), at(d, 0.52)];
  const yes = at(d, 0.64);
  const RX = 140, RY = 300, RW = 620, RH = 110, RG = 22;
  const reqX = 300, reqY = 130;
  return (
    <Stage tone="char">
      {/* la petición: dos días sin cubrir que se cubren con el sí */}
      <Card x={reqX - 30} y={reqY - 22} w={350} h={110} r={20} style={{ scale: `${t(f, 0, 18, back)}` }} />
      {[0, 1].map((i) => <Day key={i} n={4 + i} x={reqX + i * 80} y={reqY} s={66} kind={f >= yes + 6 ? 'me' : 'need'} scale={t(f, 4 + i * 3, 16, back) * (f >= yes + 6 ? 1 + (1 - t(f, yes + 6 + i * 4, 12, back)) * 0.3 : 1)} />)}
      <Bar x={reqX + 170} y={reqY + 14} w={110} h={16} c={D.ink} style={{ opacity: 0.8 * t(f, 6, 14) }} />
      <Bar x={reqX + 170} y={reqY + 40} w={80} h={14} style={{ opacity: t(f, 6, 14) }} />
      {rows.map((r, i) => {
        const y = RY + i * (RH + RG), inP = t(f, 8 + i * 5, 18, back);
        const no = r.no !== undefined && f >= r.no, ok = r.yes !== undefined && f >= r.yes;
        return (
          <div key={i} style={{ position: 'absolute', inset: 0, translate: `${(1 - inP) * -500}px ${ok ? -t(f, r.yes!, 14, back) * 8 : 0}px`, opacity: (no ? 0.45 : 1) * Math.min(1, inP * 2) }}>
            <Card x={RX} y={y} w={RW} h={RH} r={18} style={{ borderColor: ok ? D.me : D.line, borderWidth: ok ? 4 : 2 }} />
            <Avatar l={r.l} bg={D.accSoft} fg={D.accInk} size={66} style={{ left: RX + 26, top: y + 22 }} />
            <Bar x={RX + 116} y={y + 32} w={170} h={18} c={D.ink} style={{ opacity: 0.8 }} />
            <Bar x={RX + 116} y={y + 62} w={260} h={14} />
            <div style={{ position: 'absolute', left: RX + RW - 60, top: y + 38, fontFamily: FONT, fontWeight: 700, fontSize: 28, color: D.mut }}>{i + 1}</div>
            {no && <Chip icon="cross" bg={D.reqBg} fg={D.req} size={62} style={{ left: RX + RW - 160, top: y + 24, scale: `${t(f, r.no!, 14, back)}` }} />}
            {ok && <Chip icon="check" bg={D.me} fg="#fff" size={62} style={{ left: RX + RW - 160, top: y + 24, scale: `${t(f, r.yes!, 14, back)}` }} />}
          </div>
        );
      })}
      {/* el mensaje viaja de la petición a cada contacto: en la app o por WhatsApp */}
      {asks.map((a, i) => {
        const p = t(f, a, 20, inOut);
        if (f < a || f > a + 26) return null;
        const tx = RX + RW - 220, ty = RY + i * (RH + RG) + 30;
        const sx = reqX + 340, sy = reqY + 20;
        return <div key={i} style={{ position: 'absolute', left: sx + (tx - sx) * p, top: sy + (ty - sy) * p - Math.sin(p * Math.PI) * 60, width: 76, height: 50, borderRadius: 16, borderBottomLeftRadius: 4, background: i === 1 ? D.acc : '#25b864', display: 'grid', placeItems: 'center', opacity: 1 - t(f, a + 20, 6) }}><LIcon name="chat" size={28} color="#fff" sw={2.2} /></div>;
      })}
      <Ring at={yes} x={RX + RW - 129} y={RY + 2 * (RH + RG) + 55} color={D.me} r={60} />
      <Device from="right" enter={6} h={860} screens={[{ src: 'cal-pick', at: 0 }, { src: 'carers', at: yes }]}
        cam={[{ at: 0, z: 1.3, x: 195, y: 560, cx: 1440 }, { at: yes - 12, z: 1, x: 195, y: 422, dur: 14 }, { at: yes + 6, z: 1.6, x: 195, y: 300, dur: 26 }]}
        taps={[{ x: 194, y: 471, at: yes - 22 }]}
        marks={[{ x: 338, y: 452, w: 30, h: 244, at: at(d, 0.14), to: yes - 30 }, { x: 296, y: 233, w: 61, h: 24, at: yes + 34 }]} />
    </Stage>
  );
};

/* ───────── 9 · la familia: árbol con su acceso justo ───────── */
export const Family: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const acc = at(d, 0.5);
  type N = { l: string; x: number; y: number; bg: string; fg: string; ring?: boolean; at: number; icon?: string };
  const N0: N[] = [
    { l: 'C', x: 900, y: 250, bg: D.accSoft, fg: D.accInk, ring: true, at: 6, icon: 'eye' }, { l: 'J', x: 1090, y: 250, bg: D.accSoft, fg: D.accInk, ring: true, at: 10, icon: 'eye' },
    { l: 'R', x: 1420, y: 250, bg: D.accSoft, fg: D.accInk, ring: true, at: 14, icon: 'eye' },
    { l: 'A', x: 1000, y: 520, bg: D.me, fg: '#fff', at: 22, icon: 'key' }, { l: 'S', x: 1320, y: 520, bg: D.pa, fg: D.onPa, at: 26, icon: 'key' },
    { l: 'L', x: 1620, y: 520, bg: D.accSoft, fg: D.accInk, ring: true, at: 30, icon: 'eye' },
    { l: 'L', x: 1060, y: 800, bg: '#f6c0cf', fg: D.ink, at: 38 }, { l: 'M', x: 1260, y: 800, bg: '#a8ded8', fg: D.ink, at: 42 },
  ];
  const lines: [number, number, number, number, number][] = [
    [965, 250, 1025, 250, 12], [995, 250, 995, 400, 16], [995, 400, 1000, 400, 16], [1000, 400, 1000, 460, 18], [1420, 315, 1420, 400, 18], [1320, 400, 1620, 400, 20], [1320, 400, 1320, 460, 22], [1620, 400, 1620, 455, 24],
    [1065, 520, 1255, 520, 30], [1160, 520, 1160, 680, 34], [1060, 680, 1260, 680, 36], [1060, 680, 1060, 735, 38], [1260, 680, 1260, 735, 40],
  ];
  return (
    <Stage tone="sage">
      <Device from="left" h={860} screens={[{ src: 'carers-tree', at: 0 }]}
        cam={[{ at: 0, z: 1.4, x: 195, y: 330, cx: 420 }, { at: at(d, 0.25), z: 1.4, x: 195, y: 560, dur: 50 }, { at: at(d, 0.62), z: 1, x: 195, y: 422, dur: 30 }]}
        marks={[{ x: 17, y: 176, w: 356, h: 546, at: at(d, 0.7) }]} />
      {lines.map(([x1, y1, x2, y2, a], i) => {
        const p = t(f, a, 14, inOut);
        return <div key={i} style={{ position: 'absolute', left: Math.min(x1, x2) - 2, top: Math.min(y1, y2) - 2, width: Math.abs(x2 - x1) * (x2 >= x1 ? p : 1) + 4, height: Math.abs(y2 - y1) * p + 4, background: '#656862', borderRadius: 2 }} />;
      })}
      {N0.map((n, i) => {
        const p = t(f, n.at, 18, back);
        return (
          <React.Fragment key={i}>
            <div style={{ position: 'absolute', left: n.x - 65, top: n.y - 65, width: 130, height: 130, borderRadius: '50%', background: n.ring ? D.surf : 'transparent', border: n.ring ? `5px solid #656862` : 'none', boxSizing: 'border-box', scale: `${p}` }} />
            <Avatar l={n.l} bg={n.bg} fg={n.fg} size={n.ring ? 100 : 130} style={{ left: n.x - (n.ring ? 50 : 65), top: n.y - (n.ring ? 50 : 65), scale: `${p}` }} />
            {n.icon && f >= acc + i * 3 && <Chip icon={n.icon} bg={n.icon === 'key' ? D.ink : D.surf} fg={n.icon === 'key' ? '#fff' : D.ink} size={56} style={{ left: n.x + 34, top: n.y + 26, scale: `${t(f, acc + i * 3, 14, back)}`, border: `3px solid ${n.icon === 'key' ? D.surf : D.line}` }} />}
          </React.Fragment>
        );
      })}
    </Stage>
  );
};

/* ───────── 10 · cada niño, su perfil y su agenda; la cita entra desde Google Calendar ───────── */
export const Kids: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const tap = at(d, 0.17), drop = at(d, 0.42), sync = at(d, 0.66);
  const kids = [{ l: 'L', bg: '#f6c0cf', y: 220 }, { l: 'M', bg: '#a8ded8', y: 560 }];
  const S = 84, G = 12, WX = 330;
  const tgt = gxy(WX, 220 + 120, S, G, 3, 5);
  const ev = t(f, drop, 24, back);
  return (
    <Stage tone="char">
      {kids.map((k, i) => {
        const p = t(f, 4 + i * 8, 20, back);
        return (
          <div key={i} style={{ position: 'absolute', inset: 0, translate: `${(1 - p) * -600}px 0px` }}>
            <Card x={110} y={k.y} w={740} h={290} r={24} />
            <Avatar l={k.l} bg={k.bg} fg={D.ink} size={120} style={{ left: 150, top: k.y + 30 }} />
            <Bar x={300} y={k.y + 56} w={180} h={24} c={D.ink} style={{ opacity: 0.85 }} />
            <Bar x={300} y={k.y + 96} w={260} h={16} />
            <Grid x={WX} y={k.y + 120 + 0} s={S} g={G} n={5} cols={5} nums={false} cell={(c) => {
              if (i === 0 && c === 3 && f >= drop + 18) return { kind: 'need', scale: 1 + (1 - t(f, drop + 18, 12, back)) * 0.3, glow: 'rgba(229,29,82,.18)' };
              if (c === 1 || c === 3) return { kind: 'plain', sch: true };
              return {};
            }} />
          </div>
        );
      })}
      {/* la cita del médico cae desde arriba */}
      {f >= drop - 4 && f < drop + 22 && (
        <div style={{ position: 'absolute', left: tgt[0] - 150 + (1 - ev) * 200, top: tgt[1] - 60 - (1 - ev) * 500, width: 300 * (1 - t(f, drop + 14, 8) * 0.7), height: 120, borderRadius: 16, background: D.surf, border: `2px solid ${D.line}`, boxShadow: FLOAT, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', boxSizing: 'border-box', opacity: 1 - t(f, drop + 16, 6) }}>
          <div style={{ width: 64, height: 64, borderRadius: 14, background: D.accSoft, display: 'grid', placeItems: 'center', flex: 'none' }}><LIcon name="med" size={36} color={D.acc} sw={3} /></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}><div style={{ width: 140, height: 16, borderRadius: 8, background: D.ink, opacity: 0.8 }} /><div style={{ width: 100, height: 12, borderRadius: 6, background: D.cell }} /></div>
        </div>
      )}
      {/* y el plan vuelve sincronizado */}
      {f >= sync && <div style={{ position: 'absolute', left: 905, top: 470, scale: `${t(f, sync, 16, back)}` }}>
        <div style={{ width: 110, height: 110, borderRadius: '50%', background: D.surf, border: `2px solid ${D.line}`, boxShadow: FLOAT, display: 'grid', placeItems: 'center' }}>
          <LIcon name="sync" size={60} color={D.acc} sw={2.2} style={{ rotate: `${(f - sync) * 6}deg` }} />
        </div>
      </div>}
      <Device from="right" enter={4} h={860} screens={[{ src: 'kids', at: 0 }, { src: 'kid-agenda', at: tap + 8 }]}
        cam={[{ at: 0, z: 1.3, x: 195, y: 230, cx: 1460 }, { at: tap + 6, z: 1, x: 195, y: 422, dur: 14 }, { at: tap + 22, z: 1.45, x: 195, y: 520, dur: 28 }]}
        taps={[{ x: 195, y: 180, at: tap }]}
        marks={[{ x: 17, y: 140, w: 356, h: 167, at: 8, to: tap - 4 }, { x: 33, y: 582, w: 323, h: 47, at: drop + 18 }]} />
    </Stage>
  );
};

/* ───────── 11 · todo cubierto: los mensajes estallan, el año se llena, las pantallas sonríen ───────── */
export const Joy: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const burst = at(d, 0.12), phones = at(d, 0.34), hit = at(d, 0.66);
  const S = 64, G = 10, row = 14, X = (1920 - (row * S + (row - 1) * G)) / 2;
  return (
    <Stage tone="sage">
      {/* las notificaciones del principio, que ya no hacen falta */}
      {Array.from({ length: 8 }).map((_, i) => {
        const px = 960 + (i % 2 ? 190 : -190), py = 300 + Math.floor(i / 2) * 120;
        const inP = t(f, i * 2, 14, back), pp = t(f, burst + i * 2, 12);
        if (pp >= 1) return null;
        return (
          <div key={i} style={{ position: 'absolute', left: px - 150, top: py - 36, width: 300, height: 72, borderRadius: 22, background: D.surf, border: `2px solid ${D.line}`, boxShadow: FLOAT, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', boxSizing: 'border-box', scale: `${inP * (1 + pp * 0.6)}`, opacity: 1 - pp }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: i % 2 ? D.pa : D.me, flex: 'none' }} />
            <div style={{ flex: 1, height: 14, borderRadius: 7, background: D.cell }} />
          </div>
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => <Ring key={i} at={burst + i * 2} x={960 + (i % 2 ? 190 : -190)} y={300 + Math.floor(i / 2) * 120} r={40} color={i % 2 ? D.pa : D.me} />)}
      <Device from="pop" enter={phones + 6} h={700} screens={[{ src: 'cal-done', at: 0 }]} cam={[{ at: 0, cx: 520, cy: 500, r: -6 }]} opacity={f >= phones + 6 ? 1 : 0} />
      <Device from="pop" enter={phones + 12} h={700} screens={[{ src: 'plan', at: 0 }]} cam={[{ at: 0, cx: 1400, cy: 500, r: 6 }]} opacity={f >= phones + 12 ? 1 : 0} />
      <Device from="pop" enter={phones} h={760} screens={[{ src: 'carers', at: 0 }]} cam={[{ at: 0, cx: 960, cy: 470 }]} marks={[{ x: 296, y: 233, w: 61, h: 24, at: phones + 30 }]} opacity={f >= phones ? 1 : 0} />
      {Array.from({ length: row }).map((_, i) => {
        const on = f >= hit + i * 2;
        return <Day key={i} n={i + 1} x={X + i * (S + G)} y={980} s={S} kind={on ? (i % 3 === 2 ? 'pa' : 'me') : 'need'} scale={t(f, phones + 20 + i, 12, back) * (on ? 1 + (1 - t(f, hit + i * 2, 10)) * 0.25 : 1)} />;
      })}
    </Stage>
  );
};

/* ───────── 12 · cierre: icono y nombre ───────── */
export const Cta: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <Stage tone="char">
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 70 }}>
        <AppIcon size={300} draw={t(f, 0, 30, inOut)} style={{ scale: `${t(f, 0, 22, back)}` }} />
        <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 260, letterSpacing: -8, lineHeight: 1, color: '#ffffff', paddingBottom: 20, opacity: t(f, 8, 16), translate: `${(1 - t(f, 8, 24, inOut)) * -80}px 0px` }}>Relevo</div>
      </AbsoluteFill>
    </Stage>
  );
};
