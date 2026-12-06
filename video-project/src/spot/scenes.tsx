import React from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';
import { BODY, Burst, C, DISPLAY, Mark, Phone, Shot, Stage, Sub, Words, back, inOut, out, t } from './kit';

export type SceneProps = { d: number };
/** instante relativo a la duración real de la escena (que depende de la voz) */
const at = (d: number, p: number) => Math.round(d * p);

/* 1 · 7:45 */
export const Hook: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const phase = at(d, 0.34), who = at(d, 0.66);
  const shake = f < phase ? Math.sin(f * 2.4) * 9 * (f % 30 < 14 ? 1 : 0) : 0;
  const msgs = ['Can you do Friday?', 'I have a meeting…', 'Mom, can you take them?', 'Day camp is full', 'School_letter.pdf', 'What about next week?', 'I can’t get the day off', 'Call me'];
  const pos = [[150, 110], [1340, 150], [90, 800], [1420, 790], [720, 70], [1500, 700], [60, 300], [780, 900]];
  return (
    <Stage a="#3a1c84" b="#5a1440">
      {msgs.map((m, i) => {
        const p = t(f, who + i * 3, 16, back);
        return <div key={m} style={{ position: 'absolute', left: pos[i][0], top: pos[i][1], padding: '22px 32px', borderRadius: 999, background: 'rgba(40,37,64,.92)', border: '2px solid rgba(255,255,255,.12)', fontSize: 34, fontWeight: 700, whiteSpace: 'nowrap', opacity: p * 0.9, scale: `${0.4 + p * 0.6}`, translate: `${Math.sin((f + i * 20) / 17) * 12}px ${Math.cos((f + i * 33) / 21) * 14}px`, filter: `blur(${i % 3 === 0 ? 3 : 0}px)` }}>{m}</div>;
      })}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        {f < phase && <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 500, letterSpacing: -16, translate: `${shake}px 0px`, scale: `${1.25 - t(f, 0, 24) * 0.25 + t(f, phase - 10, 10, inOut) * 0.6}`, opacity: 1 - t(f, phase - 8, 8), fontVariantNumeric: 'tabular-nums' }}>7<span style={{ opacity: f % 30 < 15 ? 1 : 0.25, color: C.lilac }}>:</span>45</div>}
        {f >= phase && f < who && <Words text="No school today." at={phase} size={190} center stagger={6} />}
        {f >= who && <div style={{ scale: `${1 + t(f, who, d - who, (x) => x) * 0.06}` }}><Words text="Who’s got the kids?" at={who} size={170} color={C.lilac} center stagger={5} /></div>}
      </AbsoluteFill>
    </Stage>
  );
};

/* 2 · las cuentas */
export const Math_: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const a = at(d, 0.06), b = at(d, 0.34), c = at(d, 0.72);
  const n1 = Math.round(23 * t(f, a, 30)), n2 = Math.round(70 * t(f, b, 50, (x) => x));
  return (
    <Stage a="#3a1c84" b="#6a1230">
      <div style={{ position: 'absolute', left: 130, top: 150 }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 330, lineHeight: 0.9, color: C.mint, letterSpacing: -12, opacity: t(f, a, 10), fontVariantNumeric: 'tabular-nums' }}>{n1}</div>
        <Sub at={a + 6} style={{ fontSize: 44, color: C.white }}>your vacation days</Sub>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 330, lineHeight: 0.9, color: C.red, letterSpacing: -12, marginTop: 70, opacity: t(f, b, 10), fontVariantNumeric: 'tabular-nums' }}>{n2}</div>
        <Sub at={b + 6} style={{ fontSize: 44, color: C.white }}>their weekdays with no school</Sub>
      </div>
      <div style={{ position: 'absolute', right: 110, top: 170, width: 940, display: 'grid', gridTemplateColumns: 'repeat(10,1fr)', gap: 18, opacity: 1 - t(f, c + 10, 14) * 0.75 }}>
        {Array.from({ length: 70 }).map((_, i) => {
          const covered = i < n1 && f < b + 60;
          const green = i < Math.round(23 * t(f, b + 40, 26));
          const show = t(f, b + i * 0.7, 12, back);
          const pulse = !green && f > b + 66 ? 1 + Math.sin((f - i * 2) / 5) * 0.06 : 1;
          return <div key={i} style={{ aspectRatio: '1', borderRadius: 18, background: green ? C.mint : covered ? 'transparent' : 'rgba(255,125,135,.14)', border: green ? 'none' : `5px solid ${C.red}`, scale: `${show * pulse}`, boxSizing: 'border-box' }} />;
        })}
      </div>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        {f >= c && <div style={{ background: 'rgba(11,8,25,.88)', padding: '30px 70px 46px', borderRadius: 44, scale: `${1.3 - t(f, c, 14) * 0.3}`, rotate: '-2deg', opacity: t(f, c, 8) }}><Words text="It doesn’t add up." at={c} size={150} center stagger={3} /></div>}
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 130, bottom: 44, fontSize: 24, color: C.muted, opacity: t(f, b, 20) }}>Illustrative example: 23 days of annual leave against a 2027 school calendar.</div>
    </Stage>
  );
};

/* 3 · Relevo */
export const Reveal: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const hit = at(d, 0.34);
  const draw = t(f, hit - 18, 30, inOut);
  const open = t(f, hit, 22, inOut);
  return (
    <Stage a={C.glow} b="#3a1c84">
      {Array.from({ length: 70 }).map((_, i) => {
        const p = t(f, i * 0.12, hit - 6, inOut);
        const x = 960 + (random('x' + i) - 0.5) * 2100 * (1 - p), y = 540 + (random('y' + i) - 0.5) * 1200 * (1 - p);
        return <div key={i} style={{ position: 'absolute', left: x - 16, top: y - 16, width: 32, height: 32, borderRadius: 8 + p * 8, background: p > 0.75 ? C.lilac : C.red, opacity: 1 - t(f, hit - 8, 8), rotate: `${(1 - p) * 220}deg` }} />;
      })}
      <Burst at={hit} x={960} y={540} color={C.lilac} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: open * 60 }}>
        <div style={{ width: 360, height: 360, borderRadius: 96, display: 'grid', placeItems: 'center', background: 'linear-gradient(145deg,#8f7ae8,#5e3bc5 50%,#31136f)', boxShadow: '0 50px 130px rgba(94,59,197,.8), inset 0 2px 0 rgba(255,255,255,.35)', scale: `${t(f, hit - 14, 24, back) * (1.35 - open * 0.35)}` }}>
          <Mark size={400} draw={draw} spin={(1 - t(f, hit - 18, 44)) * -260} />
        </div>
        <div style={{ width: open * 920, overflow: 'hidden', whiteSpace: 'nowrap', paddingBottom: 20 }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 290, letterSpacing: -11, lineHeight: 1, translate: `${(1 - open) * -260}px 0px` }}>Relevo</div>
        </div>
      </AbsoluteFill>
      <Words text="No one left uncovered." at={hit + 18} size={54} color={C.lilac} center stagger={3} style={{ position: 'absolute', bottom: 190, left: 0, right: 0 }} />
    </Stage>
  );
};

/* 4 · el calendario compartido */
export const Calendar: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const tap1 = at(d, 0.56), tap2 = at(d, 0.63), act = at(d, 0.76);
  const zoom = t(f, at(d, 0.26), 26, inOut) - t(f, at(d, 0.48), 24, inOut);
  return (
    <Stage a={C.brand} b="#12506b">
      <div style={{ position: 'absolute', left: 130, top: 250, width: 920 }}>
        <Words text="One calendar for you both." at={4} size={128} />
        <Sub at={at(d, 0.28)} style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 20, color: C.white, fontSize: 42 }}>
          <span style={{ width: 54, height: 54, borderRadius: 27, background: C.red, color: C.ink, display: 'grid', placeItems: 'center', fontWeight: 800 }}>!</span>Uncovered days stand out.
        </Sub>
        <Sub at={tap1 - 6} style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 20, color: C.white, fontSize: 42 }}>
          <span style={{ width: 54, height: 54, borderRadius: 16, background: C.mint, color: C.ink, display: 'grid', placeItems: 'center', fontWeight: 800 }}>✓</span>Tap the days… and done.
        </Sub>
      </div>
      <div style={{ position: 'absolute', left: 1220, top: 55, translate: `${(1 - t(f, 0, 30)) * 800 - zoom * 40}px ${zoom * 130}px`, scale: `${1 + zoom * 0.3}` }}>
        <Phone ry={-17 + zoom * 13 + t(f, tap1 - 20, 30) * 8} rz={(1 - t(f, 0, 36)) * 12} frames={[{ src: 'cal', at: 0 }, { src: 'cal-select', at: tap2 }, { src: 'cal-done', at: act }]}
          taps={[{ x: 194, y: 213, at: tap1 }, { x: 244, y: 213, at: tap2 }, { x: 79, y: 712, at: act }]} />
      </div>
      <Burst at={act + 4} x={1440} y={780} />
    </Stage>
  );
};

/* 5 · pedir ayuda */
export const Ask: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const open = at(d, 0.22), pick = at(d, 0.5), done = at(d, 0.64);
  return (
    <Stage a={C.brand} b="#12603b">
      <div style={{ position: 'absolute', left: 260, top: 55, translate: `${(1 - t(f, 0, 30)) * -800}px 0px` }}>
        <Phone ry={16 - t(f, open, 40) * 8} frames={[{ src: 'cal-select', at: 0 }, { src: 'cal-pick', at: open }]} taps={[{ x: 310, y: 712, at: open }, { x: 194, y: 484, at: pick }]} />
      </div>
      <div style={{ position: 'absolute', left: 900, top: 170, width: 900 }}>
        <Words text="Neither of you free?" at={4} size={90} />
        <Words text="Choose who to ask." at={open} size={90} color={C.lilac} style={{ marginTop: 18 }} />
      </div>
      <div style={{ position: 'absolute', left: 940, top: 640, perspective: 1600 }}>
        <div style={{ opacity: t(f, done, 10), transform: `translateY(${(1 - t(f, done, 26, back)) * 420}px) rotateX(${(1 - t(f, done, 26)) * 40}deg) rotateZ(-2deg)` }}>
          <Shot src="req-done" width={640} />
        </div>
      </div>
      <Burst at={done + 12} x={1260} y={850} />
    </Stage>
  );
};

/* 6 · la circular */
export const School: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const drop = at(d, 0.2), read = at(d, 0.46);
  const scan = t(f, drop + 8, read - drop + 6, inOut);
  const dates = ['Jan 1 – 7', 'Feb 15', 'Mar 5', 'Mar 12', 'Mar 20 – 29', 'Jun 22 – Sep 7', 'Dec 22 – 31'];
  return (
    <Stage a="#6a4bd6" b="#7a4a10">
      <div style={{ position: 'absolute', left: 130, top: 110 }}>
        <Words text="Got the school letter?" at={2} size={90} />
        <Words text="Upload it." at={drop} size={90} color={C.lilac} />
      </div>
      <div style={{ position: 'absolute', left: 180, top: 460, width: 480, height: 560, borderRadius: 28, background: '#f7f5ff', boxShadow: '0 50px 110px rgba(0,0,0,.55)', rotate: `${-14 + t(f, drop - 10, 30, back) * 9}deg`, translate: `0px ${(1 - t(f, drop - 14, 30, back)) * 800}px`, overflow: 'hidden', padding: 46, boxSizing: 'border-box' }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, color: C.brand, fontSize: 40 }}>School calendar.pdf</div>
        {Array.from({ length: 11 }).map((_, i) => <div key={i} style={{ height: 16, borderRadius: 8, marginTop: 24, width: `${55 + random('w' + i) * 45}%`, background: scan * 11 > i ? '#8f7ae8' : '#d9d3f5' }} />)}
        <div style={{ position: 'absolute', left: 0, right: 0, top: `${scan * 104 - 2}%`, height: 8, background: C.glow, boxShadow: `0 0 50px 18px ${C.glow}88`, opacity: scan > 0 && scan < 1 ? 1 : 0 }} />
      </div>
      {dates.map((s, i) => {
        const p = t(f, drop + 18 + i * 6, 34, inOut);
        return <div key={s} style={{ position: 'absolute', left: interpolate(p, [0, 1], [420, 1250 + (i % 2) * 90]), top: interpolate(p, [0, 1], [520 + i * 60, 250 + i * 95]) - Math.sin(p * Math.PI) * 150, padding: '14px 28px', borderRadius: 999, background: C.gold, color: C.ink, fontWeight: 700, fontSize: 32, whiteSpace: 'nowrap', opacity: t(f, drop + 18 + i * 6, 8) * (1 - t(f, read + 24 + i * 2, 10)), scale: `${0.6 + p * 0.5}` }}>{s}</div>;
      })}
      <div style={{ position: 'absolute', right: 150, top: 70, perspective: 1800 }}>
        <div style={{ height: 940, overflow: 'hidden', borderRadius: 28, opacity: t(f, read, 16), transform: `translateY(${(1 - t(f, read, 30)) * 200}px) rotateY(${-22 + t(f, read, 60) * 12}deg)` }}>
          <Shot src="school" width={600} style={{ translate: `0px ${-t(f, read + 30, d - read - 30, inOut) * 24}px`, boxShadow: 'none' }} />
        </div>
      </div>
      <Sub at={read + 8} style={{ position: 'absolute', left: 760, bottom: 90, width: 380, color: C.white }}>Relevo finds the dates.</Sub>
    </Stage>
  );
};

/* 7 · el año */
export const Plan: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const p = t(f, 0, d, inOut);
  return (
    <Stage a={C.brand} b="#1b4e8a">
      <div style={{ position: 'absolute', left: 130, top: 190, width: 780 }}>
        <Words text="Your whole year," at={4} size={90} />
        <Words text="at a glance." at={16} size={90} color={C.lilac} />
        <div style={{ marginTop: 70, translate: `0px ${(1 - t(f, at(d, 0.34), 26, back)) * 600}px`, rotate: '-3deg' }}><Shot src="plan-sum" width={640} /></div>
      </div>
      <div style={{ position: 'absolute', left: 1040, top: -60, perspective: 1800 }}>
        <div style={{ transform: `translateY(${interpolate(p, [0, 1], [520, -480])}px) rotateY(${-24 + p * 16}deg) rotateX(${12 - p * 10}deg) rotateZ(${3 - p * 3}deg)` }}>
          <Shot src="plan-year" width={760} />
        </div>
      </div>
    </Stage>
  );
};

/* 8 · familia */
export const Family: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const med = at(d, 0.42);
  return (
    <Stage a={C.brand} b="#7a2a62">
      <div style={{ position: 'absolute', left: 170, top: 60, perspective: 1600 }}>
        <div style={{ height: 960, overflow: 'hidden', borderRadius: 28, transform: `rotateY(${20 - t(f, 0, d, (x) => x) * 14}deg)`, translate: `0px ${(1 - t(f, 0, 30)) * 900}px` }}>
          <Shot src="tree" width={660} style={{ translate: `0px ${0}px`, boxShadow: 'none' }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 960, top: 130, width: 860 }}>
        <Words text="Grandparents, aunts, uncles: all on the tree." at={8} size={70} />
        <Words text="Pediatrician? Booked in." at={med} size={70} color={C.lilac} style={{ marginTop: 24 }} />
        <div style={{ position: 'relative', width: 720, marginTop: 40, translate: `${(1 - t(f, med + 8, 26, back)) * 1000}px 0px`, rotate: '2deg' }}>
          <Shot src="agenda" width={720} />
          <div style={{ position: 'absolute', left: 14, right: 14, top: 346, height: 122, borderRadius: 18, border: `5px solid ${C.gold}`, boxShadow: `0 0 50px ${C.gold}77`, opacity: t(f, med + 30, 10), scale: `${1.15 - t(f, med + 30, 18, back) * 0.15}` }} />
        </div>
        <Sub at={med + 24} style={{ fontSize: 26, marginTop: 24 }}>The Android app imports medical appointments from Google Calendar.</Sub>
      </div>
    </Stage>
  );
};

/* 9 · lo que cambia */
export const Life: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const b = at(d, 0.3), c = at(d, 0.56);
  const warm = t(f, c - 4, 22, inOut);
  const line = (text: string, from: number, y: number) => (
    <div style={{ position: 'absolute', top: y, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: 1 - warm, scale: `${1 - warm * 0.2}` }}>
      <div style={{ position: 'relative' }}>
        <Words text={text} at={from} size={96} center />
        <div style={{ position: 'absolute', left: -10, top: '52%', height: 10, borderRadius: 5, background: C.red, width: `${t(f, from + 22, 14, inOut) * 102}%` }} />
      </div>
    </div>
  );
  const kids = [['L', '#c6b1de'], ['M', '#ecdfa5'], ['A', C.mint], ['S', C.sky], ['C', '#cdd6d8']];
  return (
    <Stage a={warm > 0.5 ? '#ff9a5a' : '#3a1c84'} b={warm > 0.5 ? '#c93d8c' : '#241261'} base={warm > 0.5 ? '#241031' : C.ink}>
      {line('Last-minute calls.', 4, 330)}
      {line('Arguing over who gives in.', b, 600)}
      {f >= c - 4 && (
        <>
          {kids.map(([l, col], i) => {
            const a = f / 38 + (i / kids.length) * Math.PI * 2, p = t(f, c + i * 4, 24, back);
            return <div key={l} style={{ position: 'absolute', left: 960 + Math.cos(a) * 840 - 70, top: 540 + Math.sin(a) * 440 - 70, width: 140, height: 140, borderRadius: 70, background: col, color: C.ink, display: 'grid', placeItems: 'center', fontFamily: DISPLAY, fontWeight: 800, fontSize: 62, scale: `${p}`, boxShadow: '0 30px 60px rgba(0,0,0,.35)' }}>{l}</div>;
          })}
          <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', scale: `${1 + t(f, c, d - c, (x) => x) * 0.08}` }}>
            <Words text="More time" at={c} size={230} center />
            <Words text="with them." at={c + 8} size={230} color={C.gold} center />
          </AbsoluteFill>
        </>
      )}
    </Stage>
  );
};

/* 10 · cierre */
export const Cta: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <Stage a={C.glow} b="#3a1c84">
      <Burst at={12} x={960} y={330} color={C.lilac} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div style={{ width: 280, height: 280, borderRadius: 76, display: 'grid', placeItems: 'center', background: 'linear-gradient(145deg,#8f7ae8,#5e3bc5 50%,#31136f)', boxShadow: '0 50px 120px rgba(94,59,197,.75), inset 0 2px 0 rgba(255,255,255,.35)', scale: `${t(f, 0, 28, back)}` }}>
          <Mark size={310} draw={t(f, 4, 30, inOut)} spin={(1 - t(f, 0, 50, out)) * -220 + f * 0.35} />
        </div>
        <Words text="Relevo" at={12} size={220} center style={{ marginTop: 36 }} />
        <Words text="Pass it on." at={26} size={90} color={C.lilac} center />
        <div style={{ marginTop: 50, padding: '22px 52px', borderRadius: 999, background: C.white, color: C.ink, fontFamily: BODY, fontWeight: 700, fontSize: 36, opacity: t(f, 42, 16), scale: `${0.8 + t(f, 42, 22, back) * 0.2}` }}>For Android · English · Español · Català</div>
      </AbsoluteFill>
    </Stage>
  );
};
