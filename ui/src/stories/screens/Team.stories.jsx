import { TeamScreen } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { SCENARIOS, scenario } from './fixtures.js';
import { storyOf } from './registry.jsx';

/**
 * The Equipo tab in every state the registry lists. Each story is a registry
 * entry; the Playground renders any scenario with the screen's own props.
 */
export default {
  title: 'Screens/Team',
  component: TeamScreen,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'The Equipo tab: Contactos and Eventos as Tabs, then the care circle. Built only from DS components; the copy is the app’s (i18n `v28.*`, `care.*`, `pick.*`, `tree.sec`). Differences from the app: the app orders contacts by priority with up/down arrows and sends WhatsApp from the request card, while here a contact carries an outlined "WhatsApp {name}" button and requests show the DS CoverageCard with "Puedo" / "No puedo"; the circle is a list of tiers (Familia, Cuidadores) under "Tu familia"; there is no WhatsApp icon in the set, so the button uses the mail icon, named in words; the forms open as bottom sheets. Carers see only the requests addressed to them.',
      },
    },
  },
  decorators: [PhoneFrame],
};

export const Contacts = storyOf('Team', 'Contacts');
export const ContactsEmpty = storyOf('Team', 'Contacts empty');
export const Events = storyOf('Team', 'Events');
export const EventsEmpty = storyOf('Team', 'Events empty');
export const Busy = storyOf('Team', 'Busy');
export const ContactForm = storyOf('Team', 'Contact form');
export const AskForm = storyOf('Team', 'Ask form');
export const RequestSent = storyOf('Team', 'Request sent');
export const CarerView = storyOf('Team', 'Carer view');

/** Live: pick any scenario along with the screen's own props. */
export const Playground = {
  args: { scenario: 'family', tab: 'contacts', form: null, offline: false, keyboardOpen: false },
  argTypes: {
    scenario: { control: 'select', options: Object.keys(SCENARIOS) },
    tab: { control: 'inline-radio', options: ['contacts', 'events'] },
    form: { control: 'inline-radio', options: [null, 'contact', 'ask'] },
  },
  render: ({ scenario: key, ...props }) => <TeamScreen s={scenario(key)} {...props} />,
};
