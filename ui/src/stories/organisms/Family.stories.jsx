import { InviteCode, AllowanceSummary, WeekSchedule, CareCircle } from '../../index.js';

export default {
  title: 'Organisms/Family',
  parameters: {
    docs: {
      description: {
        component: 'The family organisms used on the Team, Settings and Profile screens: the family code to invite people, the vacation allowance, the weekly schedule and the care circle.',
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 390 }}><Story /></div>],
};

const WEEK = [
  { weekday: 1, from: '9:00', to: '17:00' },
  { weekday: 2, from: '9:00', to: '17:00' },
  { weekday: 3, from: '9:00', to: '14:00' },
  { weekday: 4, from: '9:00', to: '17:00' },
  { weekday: 5, from: '8:00', to: '15:00' },
  { weekday: 6, off: true },
  { weekday: 7, off: true },
];

const KIDS = [{ name: 'Lucía' }, { name: 'Pablo' }];
const TIERS = [
  { label: 'Familia', people: [{ name: 'Carmen', relation: 'Abuela', person: 'person3' }, { name: 'Luis', relation: 'Tío', person: 'person4' }] },
  { label: 'Cuidadores', people: [{ name: 'Sara', relation: 'Canguro', person: 'neutral' }] },
];

/**
 * The family code with Compartir and Copiar código. Screen readers hear it
 * letter by letter ("A B 1 2 C D 3 4").
 */
export const Invite = {
  render: (args) => <InviteCode {...args} />,
  args: { code: 'AB12CD34' },
  parameters: { docs: { description: { story: 'The app\'s code sheet also showed a QR and used "Enviar invitación" as the sheet\'s submit; the DS card has Compartir (primary) and Copiar código (secondary) side by side and no QR (DS wins).' } } },
};

/** Days left with the used and planned counts. */
export const Allowance = {
  render: (args) => <AllowanceSummary {...args} />,
  args: { total: 22, used: 8, planned: 4 },
};

/** No days left: the warning Label "Sin días". */
export const AllowanceSpent = {
  render: (args) => <AllowanceSummary {...args} />,
  args: { total: 22, used: 18, planned: 4 },
};

/** Self-employed: an info Alert and no progress. */
export const AllowanceAutonomo = {
  render: (args) => <AllowanceSummary {...args} />,
  args: { total: 0, used: 0, planned: 0, autonomo: true },
};

/** A week with hours on weekdays and the weekend free; rows open the editor. */
export const Schedule = {
  render: (args) => <WeekSchedule {...args} />,
  args: { days: WEEK, onEdit: () => {} },
  parameters: { docs: { description: { story: 'The app edits time slots ("franjas") inline with day toggles; the DS shows one row per weekday and opens an editor from the row (DS wins).' } } },
};

/** No schedule yet. */
export const ScheduleEmpty = {
  render: (args) => <WeekSchedule {...args} />,
  args: { days: [], onAdd: () => {} },
};

/** Kids on top, then Familia and Cuidadores. */
export const Circle = {
  render: (args) => <CareCircle {...args} />,
  args: { kids: KIDS, tiers: TIERS },
  parameters: { docs: { description: { story: 'The app\'s care tree grouped family by side ("Familia de {n}"); the DS groups people into tiers given by the screen (DS wins).' } } },
};

/** Nobody in the circle yet. */
export const CircleEmpty = {
  render: (args) => <CareCircle {...args} />,
  args: { kids: KIDS, tiers: [{ label: 'Familia', people: [] }, { label: 'Cuidadores', people: [] }], onAdd: () => {} },
};
