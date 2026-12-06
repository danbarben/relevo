import { CalendarScreen } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { SCENARIOS, scenario } from './fixtures.js';
import { storyOf } from './registry.jsx';

/**
 * The Calendar (home) screen in every state the registry lists. Each story is
 * a registry entry; `Playground` renders any scenario with the screen's props.
 */
export default {
  title: 'Screens/Calendar',
  component: CalendarScreen,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'The home screen: AppBar (bell and avatar), the first-steps checklist for parents, the month with its lines and legend, "Marcar días" for parents, and the four-tab BottomNav. Built only from DS components. Where the app and the DS differ, the DS wins: the tab reads "Calendario" (the app says "Agenda") and the bell and its panel say "Notificaciones" (the app says "Avisos").',
      },
    },
  },
  decorators: [PhoneFrame],
};

export const Default = storyOf('Calendar', 'Default');
export const SetupOpen = storyOf('Calendar', 'Setup open');
export const SingleParent = storyOf('Calendar', 'Single parent');
export const Carer = storyOf('Calendar', 'Carer');
export const Busy = storyOf('Calendar', 'Busy');
export const Loading = storyOf('Calendar', 'Loading');
export const AllCovered = storyOf('Calendar', 'All covered');
export const Notifications = storyOf('Calendar', 'Notifications');
export const NotificationsEmpty = storyOf('Calendar', 'Notifications empty');
export const AvatarMenu = storyOf('Calendar', 'Avatar menu');
export const Offline = storyOf('Calendar', 'Offline');

/** Any scenario, live: pick it in the controls along with the screen's own props. */
export const Playground = {
  args: { scenario: 'family', setupOpen: false, panel: null, loading: false, offline: false, keyboardOpen: false, daySheet: null },
  argTypes: {
    scenario: { control: 'select', options: Object.keys(SCENARIOS) },
    panel: { control: 'select', options: [null, 'notifications', 'avatar'] },
    daySheet: { control: 'select', options: [null, '2026-12-05', '2026-12-18', '2026-12-25', '2026-12-31'] },
  },
  render: ({ scenario: key, ...props }) => <CalendarScreen key={`${key}-${props.setupOpen}`} s={scenario(key)} {...props} />,
};
