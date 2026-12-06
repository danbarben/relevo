import { useState } from 'react';
import { Calendar, YearCalendar, Day, CalendarLegend } from '../../index.js';
import { DECEMBER, YEAR_2026 } from '../data.js';

export default {
  title: 'Organisms/Calendar',
  component: Calendar,
  args: { year: 2026, month: 11, days: DECEMBER, today: '2026-12-04', selected: ['2026-12-17'], showLegend: true, showStepper: true },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
};

/** The month with its stepper and legend. Click days to select them. */
export const Month = {
  render: (args) => {
    const [sel, setSel] = useState(args.selected);
    return <Calendar {...args} selected={sel} onSelect={(iso) => setSel((s) => (s.includes(iso) ? s.filter((x) => x !== iso) : [...s, iso]))} />;
  },
};

/** The stepper stops at the edges of the plan (min / max as 'YYYY-MM'). */
export const WithLimitsAndMenu = {
  args: { min: '2026-09', max: '2026-12', onMenu: () => {} },
};

/** Lines draw in from left to right when days are marked (is-new). */
export const NewLines = {
  args: { fresh: ['2026-12-22', '2026-12-23', '2026-12-24'] },
};

/** The read-only year view: small months, 3px lines, one legend. */
export const Year = {
  decorators: [(Story) => <div style={{ maxWidth: 960 }}><Story /></div>],
  render: () => <YearCalendar year={2026} days={YEAR_2026} today="2026-12-04" />,
};

export const Legend = {
  render: () => <CalendarLegend standalone />,
};

const STATES = [
  ['Default', {}], ['Weekend', { weekend: true }], ['Hover', { state: 'hover' }], ['Focus', { state: 'focus' }],
  ['Selected', { selected: true }], ['Today', { today: true }], ['Today + selected', { today: true, selected: true }],
];
const LINES = [
  ['None', {}], ['You', { me: true }], ['Partner', { partner: true }], ['Both', { me: true, partner: true }], ['Your leave', { me: 'leave' }],
  ['Holiday', { holiday: true }], ['No school', { noschool: true }], ['Half day', { noschool: 'part' }],
  ['No school + covered', { noschool: true, covered: true }], ['No school + nobody', { noschool: true, uncovered: true }],
];

/** Every line against every state: the Day component on its own. */
export const DayMatrix = {
  decorators: [(Story) => <div style={{ maxWidth: 'none', overflowX: 'auto' }}><Story /></div>],
  render: () => (
    <table style={{ borderCollapse: 'separate', borderSpacing: 8, font: '600 12px/16px var(--rl-font-body)', color: 'var(--rl-ink-2)' }}>
      <thead>
        <tr><th scope="col" style={{ textAlign: 'left' }}>Lines \ State</th>{STATES.map(([s]) => <th key={s} scope="col">{s}</th>)}</tr>
      </thead>
      <tbody>
        {LINES.map(([name, info]) => (
          <tr key={name}>
            <th scope="row" style={{ textAlign: 'left', whiteSpace: 'nowrap' }}>{name}</th>
            {STATES.map(([s, o]) => (
              <td key={s}><Day standalone day={12} info={info} label={`12, ${name}, ${s}`} {...o} /></td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

/** A single day with controls. */
export const SingleDay = {
  args: { day: 16, info: { noschool: true, covered: true }, weekend: false, today: false, selected: false },
  argTypes: { info: { control: 'object', description: '{ me, partner, holiday, noschool, uncovered, covered }' } },
  render: ({ day, info, weekend, today, selected }) => <Day standalone day={day} info={info} weekend={weekend} today={today} selected={selected} label={`${day} de diciembre`} />,
};
