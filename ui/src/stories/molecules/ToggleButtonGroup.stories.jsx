import { ToggleButtonGroup } from '../../index.js';

export default {
  title: 'Molecules/ToggleButtonGroup',
  component: ToggleButtonGroup,
  argTypes: { variant: { control: 'inline-radio', options: ['segmented', 'tiles', 'round'] } },
};

/** A segmented control for views and small exclusive filters. */
export const Segmented = {
  args: {
    label: 'Vista',
    options: [{ value: 'month', label: 'Mes' }, { value: 'week', label: 'Semana' }, { value: 'day', label: 'Día' }],
    defaultValue: 'month',
    multiple: false,
    fullWidth: false,
  },
};

export const SegmentedMultiple = {
  args: {
    label: 'Mostrar',
    multiple: true,
    defaultValue: ['me', 'partner'],
    options: [{ value: 'me', label: 'Tú' }, { value: 'partner', label: 'Sara' }, { value: 'carer', label: 'Cuidadores' }],
  },
};

const WEEK = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

/**
 * A week in a form: `variant="round"` gives 36px circles in 44px hit areas
 * (8px apart), showing L M X J V S D and named in full ("Lunes") through each
 * option's `ariaLabel`; the name keeps the letter shown, so Wednesday is
 * "Miércoles (X)" (WCAG 2.5.3 Label in Name). `showLabel` prints "Qué días" above the group like a field label.
 * Seven fit in one row from 308px; narrower (a 320px phone's accordion panel,
 * 256px, shown second) the row wraps instead of shrinking a target.
 */
export const Weekdays = {
  args: {
    label: 'Qué días',
    showLabel: true,
    multiple: true,
    variant: 'round',
    defaultValue: [2, 4],
    options: WEEK.map((name, i) => ({ value: i + 1, label: 'LMXJVSD'[i], ariaLabel: i === 2 ? `${name} (X)` : name })),
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: 32 }}>
      <div style={{ maxWidth: 311 }}><ToggleButtonGroup {...args} /></div>
      <div style={{ maxWidth: 256 }}><ToggleButtonGroup {...args} /></div>
    </div>
  ),
};

/**
 * Tiles for choosing what a day is. Each one previews the calendar line it
 * draws: solid coral for vacation, hatched for unpaid leave, mint for a carer.
 */
export const Tiles = {
  args: {
    label: 'Tipo de día',
    variant: 'tiles',
    defaultValue: 'vacation',
    options: [
      { value: 'vacation', label: 'Vacaciones', icon: 'sun', line: { kind: 'me' } },
      { value: 'unpaid', label: 'Excedencia', icon: 'coin-off', line: { kind: 'me', mod: 'leave' } },
      { value: 'carer', label: 'Pedir cuidador', icon: 'user-plus', line: { kind: 'covered' } },
    ],
  },
  render: (args) => <div style={{ maxWidth: 390 }}><ToggleButtonGroup {...args} /></div>,
};

