import { useState } from 'react';
import { DaySheet, SheetCard, SheetRow, Avatar, Label, CoverageCard, Button } from '../../index.js';

export default {
  title: 'Organisms/DaySheet',
  component: DaySheet,
  parameters: { layout: 'fullscreen' },
};

const days = {
  '2026-12-20': { holiday: true },
  '2026-12-21': { me: true },
  '2026-12-22': { me: true, noschool: true, covered: true },
  '2026-12-23': { partner: true, noschool: true, covered: true },
  '2026-12-24': { me: true, partner: true, noschool: true },
  '2026-12-25': { holiday: true, noschool: true },
  '2026-12-26': { noschool: true, uncovered: true },
};

const Phone = ({ children }) => (
  <div style={{ position: 'relative', height: 844, overflow: 'hidden', background: 'var(--rl-bg)' }}>
    <div style={{ maxWidth: 390, height: '100%', margin: '0 auto', position: 'relative' }}>{children}</div>
  </div>
);

const coveredItems = [
  { time: null, children: <CoverageCard status="covered" title="Se queda Sara" dates="Todo el día" people={[{ name: 'Sara', person: 'partner' }]} note="Está de vacaciones" /> },
  {
    time: null,
    children: (
      <SheetCard>
        <SheetRow media={<Avatar name="Leo" person="kid" />} title="Leo" line={{ kind: 'noschool' }} detail="Escola Pau Casals" status={<Label tone="warning">Sin cole</Label>} />
        <SheetRow media={<Avatar name="Mia" person="kid" />} title="Mia" line={{ kind: 'noschool', mod: 'part' }} detail="Sale a las 13:00" status={<Label tone="warning">Media</Label>} />
      </SheetCard>
    ),
  },
  { time: '08:00', children: <SheetCard><SheetRow media={<Avatar name="Tú" person="me" />} title="Trabajas" detail="Hasta las 15:00" status={<Label>Ocupado</Label>} /></SheetCard> },
  { time: '13:00', children: <SheetCard><SheetRow media={<Avatar name="Mia" person="kid" />} title="Recoger a Mia" detail="Escola Bressol · va Sara" /></SheetCard> },
  { time: '17:30', children: <SheetCard><SheetRow media={<Avatar name="Leo" person="kid" />} title="Natación de Leo" detail="Club Natació Sant Andreu" /></SheetCard> },
];

/**
 * A selected day: the weekday and number lead, the week strip shows the
 * neighbours with their lines, all-day cards come first, then the timeline with
 * the current time. Tap another day in the strip to move. No close icon: drag the
 * handle down, tap it or outside, or press Escape.
 */
export const Covered = {
  render: () => {
    const [date, setDate] = useState('2026-12-23');
    return (
      <Phone>
        <DaySheet inline date={date} days={days} today="2026-12-23" now="12:36" onDayChange={setDate} onClose={() => {}}
          subtitle="Diciembre · sin cole, vacaciones de Navidad" items={coveredItems} actions={[{ label: 'Editar el día', variant: 'secondary' }]} />
      </Phone>
    );
  },
};

/** When nobody covers, the coverage card leads and the sheet offers the two ways out. */
export const Uncovered = {
  render: () => (
    <Phone>
      <DaySheet inline date="2026-12-26" days={days} today="2026-12-23" onClose={() => {}} subtitle="Diciembre · sin cole"
        actions={[{ label: 'Pedir cuidador' }, { label: 'Me quedo yo', variant: 'secondary' }]}
        items={[
          { time: null, children: <CoverageCard status="uncovered" title="Nadie se queda con los niños" dates="De 8:00 a 17:00" /> },
          { time: '08:00', children: <SheetCard><SheetRow media={<Avatar name="Tú" person="me" />} title="Trabajas" detail="Hasta las 15:00" status={<Label>Ocupado</Label>} /></SheetCard> },
          { time: '09:00', children: <SheetCard><SheetRow media={<Avatar name="Sara" person="partner" />} title="Sara trabaja" detail="Hasta las 17:00" status={<Label>Ocupada</Label>} /></SheetCard> },
        ]} />
    </Phone>
  ),
};

/** The real thing: opens over the page, traps focus, and closes by dragging the handle, tapping outside or Escape. */
export const TryIt = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [date, setDate] = useState('2026-12-23');
    return (
      <div style={{ padding: 24 }}>
        <Button onClick={() => setOpen(true)}>Ver el día</Button>
        {open && <DaySheet date={date} days={days} today="2026-12-23" now="12:36" onDayChange={setDate} onClose={() => setOpen(false)} subtitle="Diciembre · sin cole" items={coveredItems} />}
      </div>
    );
  },
};
