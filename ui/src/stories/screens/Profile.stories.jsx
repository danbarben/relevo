import { ProfileScreen } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { SCENARIOS, scenario } from './fixtures.js';
import { storyOf } from './registry.jsx';

/**
 * The profile page, reached from the avatar menu, in every state the registry
 * lists. Each story is a registry entry; the Playground renders any scenario
 * with the screen's own props.
 */
export default {
  title: 'Screens/Profile',
  component: ProfileScreen,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Perfil, Plan and Horario as Tabs, with the account deletion dialog and the family-code sheet over them. Built only from DS components; the copy is the app’s (i18n `set.*`, `acc.*`, `sched.*`). Differences from the app: the app edits the photo, role and side on this page and renders the plan as a long report, while here Plan is the allowance summary, the year and "Vaciar mis días marcados"; the delete dialog is the DS Dialog (no close icon) with a danger "Eliminar definitivamente"; the failure message is an alert inside it. Carers get no days, job or plan.',
      },
    },
  },
  decorators: [PhoneFrame],
};

export const Me = storyOf('Profile', 'Me');
export const MeAutonomo = storyOf('Profile', 'Me autonomo');
export const Plan = storyOf('Profile', 'Plan');
export const PlanAllowanceSpent = storyOf('Profile', 'Plan allowance spent');
export const PlanAutonomo = storyOf('Profile', 'Plan autonomo');
export const Schedule = storyOf('Profile', 'Schedule');
export const ScheduleEmpty = storyOf('Profile', 'Schedule empty');
export const DeleteDialog = storyOf('Profile', 'Delete dialog');
export const DeleteError = storyOf('Profile', 'Delete error');
export const ShareCode = storyOf('Profile', 'Share code');

/** Live: pick any scenario along with the screen's own props. */
export const Playground = {
  args: { scenario: 'family', tab: 'me', deleting: false, deleteError: false, sharing: false, offline: false },
  argTypes: {
    scenario: { control: 'select', options: Object.keys(SCENARIOS) },
    tab: { control: 'inline-radio', options: ['me', 'plan', 'sched'] },
  },
  render: ({ scenario: key, ...props }) => <ProfileScreen s={scenario(key)} {...props} />,
};
