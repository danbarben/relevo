import { useState } from 'react';
import { SelectionBar } from '../../index.js';

export default {
  title: 'Organisms/SelectionBar',
  component: SelectionBar,
  parameters: {
    docs: {
      description: {
        component: 'The bar on the Calendar screen while a parent marks days (the app\'s dock). Mark mode picks what the days are and checks the vacation allowance; ask mode picks the dates to ask a carer for. CalendarScreen renders it in selection mode.',
      },
    },
  },
  args: { count: 3, rangeLabel: 'del 2 al 4 de marzo', allowanceLeft: 12 },
  argTypes: {
    mode: { control: 'inline-radio', options: ['mark', 'ask'] },
    kind: { control: 'inline-radio', options: ['vacation', 'leave', 'ask'] },
  },
  render: (args) => {
    const [kind, setKind] = useState(args.kind ?? 'vacation');
    return <div style={{ maxWidth: 390 }}><SelectionBar {...args} kind={kind} onKindChange={setKind} /></div>;
  },
};

/** Vacation within the allowance: "Te quedan 12 días" under the tiles. */
export const Mark = {};

/**
 * Vacation over the allowance: a warning and a disabled Guardar.
 * The app's dock acted straight from three buttons and skipped days it could
 * not mark; the DS asks for the kind first and blocks the save instead.
 */
export const OverAllowance = {
  args: { count: 2, rangeLabel: '2 y 3 de marzo', allowanceLeft: 0 },
  parameters: { docs: { description: { story: 'The app\'s dock had three action buttons and no allowance warning; the DS uses kind tiles plus Guardar and blocks the save when vacation runs out (DS wins).' } } },
};

/** One day left reads in the singular. */
export const OneDayLeft = { args: { count: 2, rangeLabel: '2 y 3 de marzo', allowanceLeft: 1 } };

/** A weekend-only selection costs no days, so the hint replaces the allowance. */
export const WeekendOnly = { args: { count: 2, rangeLabel: '6 y 7 de marzo', allowanceLeft: 0, weekendOnly: true } };

/** Self-employed: no allowance line, never blocked. */
export const Autonomo = { args: { autonomo: true, allowanceLeft: 0 } };

/** Unpaid leave: the hatched line, no allowance. */
export const Leave = { args: { kind: 'leave' } };

/** Ask mode: Desde / Hasta and a primary "Pedir cuidador". */
export const Ask = {
  args: { mode: 'ask', count: 2, rangeLabel: '2 y 3 de marzo', from: '2027-03-02', to: '2027-03-03' },
};
