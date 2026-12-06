import { useState } from 'react';
import { ToggleButton, ICON_NAMES } from '../../index.js';

export default {
  title: 'Atoms/ToggleButton',
  component: ToggleButton,
  args: { children: 'Vacaciones', icon: 'sun', line: { kind: 'me' }, variant: 'tile', defaultPressed: true, disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['tile', 'segment'] },
    icon: { control: 'select', options: [undefined, ...ICON_NAMES] },
  },
  render: (args) => <div style={{ width: 120 }}><ToggleButton {...args} /></div>,
};

export const Playground = {};

/** Off, on and disabled. On adds a coral tint, a 2px coral edge and bold text. */
export const States = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 120px)', gap: 8 }}>
      <ToggleButton icon="sun" line={{ kind: 'me' }}>Vacaciones</ToggleButton>
      <ToggleButton icon="sun" line={{ kind: 'me' }} defaultPressed>Vacaciones</ToggleButton>
      <ToggleButton icon="sun" line={{ kind: 'me' }} disabled>Vacaciones</ToggleButton>
    </div>
  ),
};

/** The three day types, each previewing the calendar line it draws. Each one toggles on its own. */
export const DayTypes = {
  render: () => {
    const [on, setOn] = useState({ unpaid: true });
    const t = (k) => (v) => setOn({ ...on, [k]: v });
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, maxWidth: 390 }}>
        <ToggleButton icon="sun" line={{ kind: 'me' }} pressed={!!on.vac} onChange={t('vac')}>Vacaciones</ToggleButton>
        <ToggleButton icon="coin-off" line={{ kind: 'me', mod: 'leave' }} pressed={!!on.unpaid} onChange={t('unpaid')}>Excedencia</ToggleButton>
        <ToggleButton icon="user-plus" line={{ kind: 'covered' }} pressed={!!on.carer} onChange={t('carer')}>Pedir cuidador</ToggleButton>
      </div>
    );
  },
};
