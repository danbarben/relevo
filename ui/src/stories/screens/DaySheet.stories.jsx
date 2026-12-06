import { useState } from 'react';
import { CalendarScreen } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { SCENARIOS, scenario } from './fixtures.js';
import { storyOf } from './registry.jsx';

/**
 * The Calendar screen with a day open in the day sheet. Each story is a
 * registry entry (`Calendar/Day sheet: …`); `Playground` opens any date of any
 * scenario and follows the week strip.
 */
export default {
  title: 'Screens/Calendar/Day sheet',
  component: CalendarScreen,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A tapped day: the DS DaySheet (a BottomSheet variant="day") over the month. Its items come from the scenario: the coverage (an uncovered day leads with a CoverageCard and "Pedir cuidador" for parents), "Los niños" with each kid\'s school status, "Los adultos" for who is off, then the kids\' events on that date, timed ones on the timeline. The week strip names the lines like the month does, so a carer reads the parents\' names.',
      },
    },
  },
  decorators: [PhoneFrame],
};

const story = (name) => ({ ...storyOf('Calendar', `Day sheet: ${name}`), name: name.charAt(0).toUpperCase() + name.slice(1) });

export const NormalDay = story('normal day');
export const EmptyDay = story('empty day');
export const Holiday = story('holiday');
export const Uncovered = story('uncovered');
export const ManyEvents = story('many events');

/** Any scenario and date; tap a day in the week strip to move, close the sheet to pick again. */
export const Playground = {
  args: { scenario: 'family', date: '2026-12-18' },
  argTypes: {
    scenario: { control: 'select', options: Object.keys(SCENARIOS) },
    date: { control: 'select', options: ['2026-12-05', '2026-12-07', '2026-12-10', '2026-12-18', '2026-12-25', '2026-12-28', '2026-12-30', '2026-12-31'] },
  },
  render: ({ scenario: key, date }) => <DayPlayground key={`${key}-${date}`} s={scenario(key)} date={date} />,
};

/** Holds the open day, so the strip, the month and closing the sheet all work; reset when the controls change. */
function DayPlayground({ s, date }) {
  const [day, setDay] = useState(date);
  return <CalendarScreen s={s} daySheet={day} onDaySheetChange={setDay} onDaySheetClose={() => setDay(null)} onSelectDay={setDay} />;
}
