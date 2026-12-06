import { CalendarScreen } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { SCENARIOS, scenario } from './fixtures.js';
import { storyOf } from './registry.jsx';

/**
 * The Calendar screen while a parent marks days: the SelectionBar replaces
 * "Marcar días" and the chosen days are selected in the month. Each story is a
 * registry entry (`Calendar/Selection: …`); `Playground` drives the bar's props.
 */
export default {
  title: 'Screens/Calendar/Selection',
  component: CalendarScreen,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Selection mode on the Calendar screen, built from the DS SelectionBar: the count and range, the kind tiles (Vacaciones / Excedencia / Pedir cuidador), the days left and Cancelar / Guardar; in ask mode, Desde / Hasta and "Pedir cuidador". Carers never get the bar.',
      },
    },
  },
  decorators: [PhoneFrame],
};

const story = (name) => ({ ...storyOf('Calendar', `Selection: ${name}`), name: name.charAt(0).toUpperCase() + name.slice(1) });

export const OneDay = story('one day');
export const Range = story('range');
export const AskMode = story('ask mode');
export const WeekendOnly = story('weekend only');
export const AllowanceSpent = story('allowance spent');
export const Autonomo = story('autonomo');

/** Any scenario with the bar's own props in the controls (a carer shows no bar). */
export const Playground = {
  args: {
    scenario: 'family', count: 3, rangeLabel: '15–17 dic', mode: 'mark', allowanceLeft: 3,
    autonomo: false, weekendOnly: false, from: '2026-12-15', to: '2026-12-17',
  },
  argTypes: {
    scenario: { control: 'select', options: Object.keys(SCENARIOS) },
    mode: { control: 'inline-radio', options: ['mark', 'ask'] },
  },
  render: ({ scenario: key, ...bar }) => (
    <CalendarScreen key={`${key}-${bar.mode}-${bar.from}-${bar.to}`} s={scenario(key)}
      selection={{ selected: ['2026-12-15', '2026-12-16', '2026-12-17'], ...bar }} />
  ),
};
