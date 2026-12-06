import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from './theme';
import { Bg, Card, Phone, Pill, Title, useIn, ease } from './ui';

const W = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });

/* 1 · gancho */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const l1 = useIn(0), l2 = useIn(28), l3 = useIn(62);
  return (
    <Bg glow="#3a1c84">
      <div style={{ position: 'absolute', top: 560, left: 90, right: 90 }}>
        <div style={{ ...l1, fontSize: 64, color: C.muted, fontWeight: 600 }}>Lunes, 7:45.</div>
        <div style={{ ...l2, fontSize: 96, fontWeight: 700, letterSpacing: -2, marginTop: 24 }}>Hoy no hay cole.</div>
        <div style={{ ...l3, fontSize: 112, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3, marginTop: 64, color: C.brandLight }}>
          ¿Quién se queda con los niños?
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 220, left: 90, fontSize: 40, color: C.muted, opacity: W(f, 100, 130) }}>Una pregunta que se repite 70 veces al año.</div>
    </Bg>
  );
};

/* 2 · el problema */
export const Problem: React.FC = () => {
  const f = useCurrentFrame();
  const vac = Math.round(interpolate(f, [10, 60], [0, 23], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }));
  const sin = Math.round(interpolate(f, [30, 90], [0, 70], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }));
  const chaos = ['Circular del cole en PDF', 'Grupo de WhatsApp: «¿alguien puede el viernes?»', 'Calendario de la empresa', '«Mamá, ¿te los puedes quedar?»', 'Excedencia… ¿cuánto cuesta?', 'Casal de verano: plazas agotadas'];
  return (
    <Bg glow="#5a003b">
      <Title title="Las cuentas no salen." sub="Y cada familia las hace a mano, con papeles y mensajes sueltos." />
      <div style={{ position: 'absolute', top: 640, left: 90, right: 90, display: 'flex', gap: 32 }}>
        {[[vac, 'días de vacaciones', C.you], [sin, 'días laborables sin cole', C.red]].map(([n, l, c], i) => (
          <Card key={i} style={{ flex: 1, ...useIn(6 + i * 14) }}>
            <div style={{ fontSize: 150, fontWeight: 800, color: c as string, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{n}</div>
            <div style={{ fontSize: 36, color: C.muted, marginTop: 16 }}>{l}</div>
          </Card>
        ))}
      </div>
      {chaos.map((t, i) => {
        const p = W(f, 100 + i * 12, 130 + i * 12);
        const x = [80, 300, 120, 360, 60, 280][i], y = [1020, 1170, 1320, 1470, 1620, 1760][i], r = [-4, 3, -2, 4, -3, 2][i];
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y, transform: `rotate(${r}deg) scale(${0.8 + p * 0.2})`, opacity: p, background: '#2b2840', border: `2px solid ${C.stroke}`, borderRadius: 24, padding: '22px 32px', fontSize: 34, maxWidth: 700 }}>{t}</div>
        );
      })}
    </Bg>
  );
};

/* 3 · presentación */
export const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 12, stiffness: 90 } });
  const rot = interpolate(s, [0, 1], [-200, 0]);
  const t = useIn(18), u = useIn(30);
  return (
    <Bg>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <Img src={staticFile('icon.svg')} style={{ width: 360, height: 360, transform: `scale(${s}) rotate(${rot}deg)`, filter: 'drop-shadow(0 40px 80px rgba(94,59,197,.6))' }} />
        <div style={{ ...t, fontSize: 150, fontWeight: 800, letterSpacing: -4, marginTop: 60 }}>Relevo</div>
        <div style={{ ...u, fontSize: 48, color: C.brandLight, marginTop: 8, textAlign: 'center' }}>El tablero de relevos de tu familia</div>
      </AbsoluteFill>
    </Bg>
  );
};

/* 4a · calendario compartido */
export const FCalendar: React.FC = () => {
  const f = useCurrentFrame();
  const you = [4, 5, 11, 12], partner = [18, 19, 25], need = [7, 26], hol = [1, 6];
  const pulse = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <Bg>
      <Title title="Un calendario para los dos" sub="Cada uno marca sus vacaciones. Los días sin cubrir se ven en rojo." />
      <Phone>
        <div style={{ fontSize: 44, fontWeight: 700, textAlign: 'center', marginBottom: 24 }}>Enero 2027</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 12 }}>
          {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(d => <div key={d} style={{ textAlign: 'center', color: C.muted, fontSize: 26, fontWeight: 700 }}>{d}</div>)}
          {Array.from({ length: 4 }).map((_, i) => <div key={'e' + i} />)}
          {Array.from({ length: 31 }).map((_, i) => {
            const d = i + 1, wk = (d + 3) % 7 >= 5;
            const on = (arr: number[], st: number) => arr.includes(d) && f > st + arr.indexOf(d) * 6;
            const bg = on(you, 20) ? C.you : on(partner, 50) ? C.partner : hol.includes(d) ? C.holiday : wk ? 'transparent' : C.cell;
            const red = need.includes(d) && f > 80;
            return (
              <div key={d} style={{ aspectRatio: '1', borderRadius: 16, background: bg, color: bg === C.cell || bg === 'transparent' ? (wk ? C.muted : C.fg) : C.ink, display: 'grid', placeItems: 'center', fontSize: 30, fontWeight: 700, boxShadow: red ? `inset 0 0 0 ${2 + pulse * 2}px ${C.red}` : 'none' }}>{d}</div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: 18, marginTop: 36, flexWrap: 'wrap', fontSize: 28 }}>
          <Pill bg={C.you}>Tú</Pill><Pill bg={C.partner}>Pareja</Pill><Pill bg={C.holiday}>Festivo</Pill><Pill bg="transparent" fg={C.red}>▢ Sin cubrir</Pill>
        </div>
      </Phone>
    </Bg>
  );
};

/* 4b · calendarios escolares */
export const FSchool: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [['Navidad', '23 dic – 7 ene'], ['Semana Santa', '22 – 29 mar'], ['Libre disposición', '15 feb · 3 may'], ['Verano', '22 jun – 7 sep']];
  const scan = interpolate(f, [20, 60], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Bg>
      <Title title="La circular del cole, leída sola" sub="Sube una captura o el PDF. Relevo encuentra las fechas en el propio móvil." />
      <div style={{ position: 'absolute', top: 660, left: 120, width: 360, height: 470, background: '#f6f6ff', borderRadius: 24, padding: 32, ...useIn(4) }}>
        <div style={{ color: '#5e3bc5', fontWeight: 800, fontSize: 30 }}>PDF</div>
        {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ height: 14, background: '#d6d0ef', borderRadius: 7, marginTop: 24, width: `${60 + ((i * 37) % 40)}%` }} />)}
        <div style={{ position: 'absolute', left: 0, right: 0, top: `${scan}%`, height: 6, background: C.brandLight, boxShadow: `0 0 30px ${C.brandLight}` }} />
      </div>
      <div style={{ position: 'absolute', top: 860, left: 520, fontSize: 90, color: C.brandLight, opacity: W(f, 40, 60) }}>→</div>
      <div style={{ position: 'absolute', top: 640, left: 620, right: 70, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {rows.map(([a, b], i) => {
          const p = W(f, 60 + i * 12, 85 + i * 12);
          return (
            <Card key={a} style={{ opacity: p, transform: `translateX(${(1 - p) * 60}px)`, padding: 26 }}>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{a}</div>
              <div style={{ fontSize: 28, color: C.muted, marginTop: 6 }}>{b}</div>
            </Card>
          );
        })}
      </div>
      <div style={{ position: 'absolute', top: 1300, left: 90, right: 90, fontSize: 38, color: C.muted, opacity: W(f, 120, 140) }}>
        Hijos, escuelas y agenda (extraescolares, casal, médico) en una ficha por hijo.
      </div>
    </Bg>
  );
};

/* 4c · plan por persona */
export const FPlan: React.FC = () => {
  const f = useCurrentFrame();
  const months = [['Ene', 3], ['Mar', 6], ['Jun', 8], ['Jul', 9], ['Ago', 22], ['Dic', 6]] as const;
  const fix = W(f, 80, 130);
  return (
    <Bg>
      <Title title="Un plan, persona a persona" sub="Cuántos días le quedan a cada uno y qué excedencia saldría más barata." />
      <div style={{ position: 'absolute', top: 640, left: 90, right: 90, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {[['Tú', C.you, 6, 23], ['Pareja', C.partner, 4, 22]].map(([n, c, l, t], i) => (
          <Card key={n as string} style={{ display: 'flex', alignItems: 'center', gap: 28, ...useIn(4 + i * 10) }}>
            <div style={{ width: 96, height: 96, borderRadius: 48, background: c as string, color: C.ink, display: 'grid', placeItems: 'center', fontSize: 40, fontWeight: 800 }}>{(n as string)[0]}</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 40, fontWeight: 700 }}>{n}</div><div style={{ fontSize: 30, color: C.muted }}>{(t as number) - (l as number)} de {t} días usados</div></div>
            <div style={{ textAlign: 'right' }}><div style={{ fontSize: 84, fontWeight: 800, color: C.brandLight, lineHeight: 1 }}>{l}</div><div style={{ fontSize: 24, color: C.muted }}>por coger</div></div>
          </Card>
        ))}
        <Card style={useIn(26)}>
          <div style={{ fontSize: 36, fontWeight: 700, marginBottom: 24 }}>Días sin cole sin cubrir</div>
          {months.map(([m, n], i) => {
            const left = Math.round((n as number) * (1 - fix));
            return (
              <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 14 }}>
                <div style={{ width: 80, fontSize: 28, fontWeight: 700 }}>{m}</div>
                <div style={{ flex: 1, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {Array.from({ length: n as number }).map((_, k) => <div key={k} style={{ width: 22, height: 22, borderRadius: 5, background: k < (n as number) - left ? C.green : 'transparent', boxShadow: k < (n as number) - left ? 'none' : `inset 0 0 0 2px ${C.red}` }} />)}
                </div>
                <div style={{ width: 50, textAlign: 'right', fontSize: 30, fontWeight: 700, color: left ? C.red : C.green }}>{left || '✓'}</div>
              </div>
            );
          })}
        </Card>
      </div>
    </Bg>
  );
};

/* 4d · pedir ayuda */
export const FHelp: React.FC = () => {
  const f = useCurrentFrame();
  const ok = f > 95;
  return (
    <Bg>
      <Title title="¿Nadie puede? Pide ayuda en orden" sub="Tus contactos de confianza por prioridad. Un toque y les escribe por WhatsApp." />
      <div style={{ position: 'absolute', top: 640, left: 90, right: 90, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Card style={{ ...useIn(4), background: `linear-gradient(135deg,#5230af,#3a1c84)` }}>
          <div style={{ fontSize: 42, fontWeight: 700 }}>Viernes 15 · Recoger del cole</div>
          <div style={{ fontSize: 30, color: '#e0deff', marginTop: 8 }}>16:30 – 19:00</div>
          <div style={{ marginTop: 28, background: C.wa, color: C.ink, borderRadius: 18, padding: '24px 28px', fontSize: 34, fontWeight: 700, textAlign: 'center', transform: `scale(${f > 40 && f < 50 ? 0.95 : 1})` }}>Pedir a Carmen por WhatsApp</div>
        </Card>
        {[['1', 'Carmen', 'Abuela · por parte de Álex'], ['2', 'Pepe', 'Tío'], ['3', 'Marta', 'Canguro']].map(([p, n, r], i) => (
          <Card key={n} style={{ display: 'flex', alignItems: 'center', gap: 24, padding: 26, ...useIn(14 + i * 8) }}>
            <Pill bg={i === 0 ? C.brandLight : C.brandSoft} fg={i === 0 ? C.ink : C.brandLight}>Prioridad {p}</Pill>
            <div style={{ flex: 1 }}><div style={{ fontSize: 34, fontWeight: 700 }}>{n}</div><div style={{ fontSize: 26, color: C.muted }}>{r}</div></div>
            {i === 0 && ok && <Pill bg={C.green}>Puede ✓</Pill>}
          </Card>
        ))}
        <div style={{ fontSize: 38, color: C.muted, opacity: W(f, 110, 130), marginTop: 12 }}>
          Y en el calendario aparece quién se queda: <span style={{ display: 'inline-grid', placeItems: 'center', width: 56, height: 56, borderRadius: 28, background: C.green, color: C.ink, fontWeight: 800 }}>C</span>
        </div>
      </div>
    </Bg>
  );
};

/* 4e · árbol familiar */
export const FTree: React.FC = () => {
  const f = useCurrentFrame();
  const node = (x: number, y: number, l: string, c: string, d: number, r = 64) => {
    const p = W(f, d, d + 18);
    return (
      <div key={l} style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, textAlign: 'center', opacity: p, transform: `scale(${0.6 + p * 0.4})` }}>
        <div style={{ width: r * 2, height: r * 2, borderRadius: r, background: c, color: C.ink, display: 'grid', placeItems: 'center', fontSize: 44, fontWeight: 800 }}>{l[0]}</div>
        <div style={{ fontSize: 28, marginTop: 10, fontWeight: 600 }}>{l}</div>
      </div>
    );
  };
  const line = W(f, 60, 110);
  return (
    <Bg>
      <Title title="Toda la familia, en su sitio" sub="Abuelos, tíos y canguros ven el calendario y añaden su horario. Solo vosotros dos lo cambiáis todo." />
      <svg style={{ position: 'absolute', inset: 0 }} width={1080} height={1920}>
        <path d="M380 900 H700 M540 900 V1180 M380 1180 H700 M380 1180 V1280 M700 1180 V1280 M300 720 V820 M780 720 V820 M220 720 H380 M700 720 H860" stroke={C.stroke} strokeWidth={6} fill="none" strokeDasharray={2000} strokeDashoffset={2000 * (1 - line)} strokeLinecap="round" />
      </svg>
      {node(380, 1360, 'Lucía', '#c6b1de', 10)}
      {node(700, 1360, 'Marc', '#ecdfa5', 16)}
      {node(380, 900, 'Álex', C.you, 30, 74)}
      {node(700, 900, 'Sara', C.partner, 36, 74)}
      {node(220, 640, 'Carmen', '#cdd6d8', 50)}
      {node(380, 640, 'José', '#cdd6d8', 56)}
      {node(700, 640, 'Rosa', '#cdd6d8', 62)}
      {node(860, 640, 'Laia', '#d2ccf8', 68)}
    </Bg>
  );
};

/* 4f · médico desde Google Calendar */
export const FMedical: React.FC = () => {
  const f = useCurrentFrame();
  const fly = W(f, 50, 90);
  return (
    <Bg>
      <Title title="El pediatra, apuntado solo" sub="Las citas de médico, CAP o vacunas de tu Google Calendar se marcan como «Médico» en Relevo." />
      <Card style={{ position: 'absolute', top: 700, left: 90, right: 90, background: '#ffffff', color: '#1f1f1f', ...useIn(4) }}>
        <div style={{ fontSize: 28, color: '#5f6368', fontWeight: 600 }}>Google Calendar · lunes 15 feb</div>
        <div style={{ marginTop: 20, borderLeft: '10px solid #1a73e8', paddingLeft: 24 }}>
          <div style={{ fontSize: 40, fontWeight: 700 }}>Pediatra Lucía – revisión</div>
          <div style={{ fontSize: 30, color: '#5f6368' }}>09:00 – 10:00 · CAP Sant Andreu</div>
        </div>
      </Card>
      <div style={{ position: 'absolute', top: 1060, left: 0, right: 0, textAlign: 'center', fontSize: 90, color: C.brandLight, opacity: fly }}>↓</div>
      <Card style={{ position: 'absolute', top: 1220, left: 90, right: 90, opacity: fly, transform: `translateY(${(1 - fly) * -120}px)`, display: 'flex', gap: 28, alignItems: 'center' }}>
        <div style={{ width: 96, height: 96, borderRadius: 48, background: '#c6b1de', color: C.ink, display: 'grid', placeItems: 'center', fontSize: 40, fontWeight: 800 }}>L</div>
        <div style={{ flex: 1 }}><div style={{ fontSize: 38, fontWeight: 700 }}>Lucía · Cita médica</div><div style={{ fontSize: 30, color: C.muted }}>lun 15 feb · 09:00–10:00</div></div>
        <Pill bg={C.brandLight}>Médico</Pill>
      </Card>
      <div style={{ position: 'absolute', top: 1500, left: 90, right: 90, fontSize: 36, color: C.muted, opacity: W(f, 110, 130) }}>
        Y al revés: suscríbete desde Google Calendar y verás vacaciones y quién cuida.
      </div>
    </Bg>
  );
};

/* 5 · calidad de vida */
export const Life: React.FC = () => {
  const lines = [['Menos llamadas de última hora.', C.fg], ['Menos discusiones sobre quién cede.', C.fg], ['Más tiempo con ellos.', C.brandLight]] as const;
  return (
    <Bg glow="#3a1c84">
      <div style={{ position: 'absolute', top: 640, left: 90, right: 90, display: 'flex', flexDirection: 'column', gap: 56 }}>
        {lines.map(([t, c], i) => <div key={t} style={{ ...useIn(i * 30), fontSize: i === 2 ? 110 : 76, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2, color: c }}>{t}</div>)}
      </div>
    </Bg>
  );
};

/* 6 · cierre */
export const Outro: React.FC = () => {
  const a = useIn(0), b = useIn(14), c = useIn(26);
  return (
    <Bg>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center' }}>
        <Img src={staticFile('icon.svg')} style={{ width: 260, height: 260, ...a }} />
        <div style={{ ...b, fontSize: 130, fontWeight: 800, letterSpacing: -4, marginTop: 40 }}>Relevo</div>
        <div style={{ ...c, fontSize: 44, color: C.brandLight, marginTop: 12 }}>Organiza el cuidado de tus hijos en pareja</div>
        <div style={{ ...c, fontSize: 34, color: C.muted, marginTop: 60 }}>Castellano · Català · English · Android</div>
      </AbsoluteFill>
    </Bg>
  );
};
