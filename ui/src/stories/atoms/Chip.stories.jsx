import { useState } from 'react';
import { Chip, ICON_NAMES } from '../../index.js';

export default {
  title: 'Atoms/Chip',
  component: Chip,
  args: { label: 'Vacaciones', variant: 'outlined', selected: true },
  argTypes: {
    variant: { control: 'inline-radio', options: ['outlined', 'filled'] },
    icon: { control: 'select', options: [undefined, ...ICON_NAMES] },
    person: { control: 'select', options: [undefined, 'me', 'partner', 'person3', 'person4', 'kid'] },
  },
};

export const Playground = {};

/** Filters toggle with aria-pressed; the selected one takes the coral accent and a check. */
export const Filters = {
  render: () => {
    const [on, setOn] = useState(['vac']);
    const opts = [['vac', 'Vacaciones'], ['leave', 'Excedencia'], ['local', 'Festivo local'], ['carer', 'Cuidador']];
    return (
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {opts.map(([v, l]) => (
          <Chip key={v} label={l} selected={on.includes(v)} onClick={() => setOn((o) => (o.includes(v) ? o.filter((x) => x !== v) : [...o, v]))} />
        ))}
      </div>
    );
  },
};

export const People = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Chip label="Ana" person="me" variant="filled" onDelete={() => {}} />
      <Chip label="Sara" person="partner" onDelete={() => {}} />
      <Chip label="La abuela" person="person3" onDelete={() => {}} />
    </div>
  ),
};
