import { SettingsScreen } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { SCENARIOS, scenario } from './fixtures.js';
import { storyOf } from './registry.jsx';

/**
 * The Ajustes tab in every state the registry lists. Each story is a registry
 * entry; the Playground renders any scenario with the screen's own props.
 */
export default {
  title: 'Screens/Settings',
  component: SettingsScreen,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'The Ajustes tab: a Banner while the partner has not joined, then three Accordion sections (Tu familia en Relevo, Google Calendar, Preferencias). Built only from DS components; the copy is the app’s (i18n `set.*`, `gcal.*`, `setup.partner`). Differences from the app: Google Calendar is a link in the app (Crear enlace, then add, copy or renew), so there is no connect/disconnect toggle and no "Desconectar"; the family code is the DS InviteCode (Compartir, Copiar código); sections start closed unless `open` lists them. Carers see only the family members.',
      },
    },
  },
  decorators: [PhoneFrame],
};

export const NoPartner = storyOf('Settings', 'No partner');
export const PartnerLinked = storyOf('Settings', 'Partner linked');
export const GoogleConnected = storyOf('Settings', 'Google connected');
export const AllOpen = storyOf('Settings', 'All open');
export const Carer = storyOf('Settings', 'Carer');

/** Live: pick any scenario along with the screen's own props. */
export const Playground = {
  args: { scenario: 'family', open: ['family'], offline: false, keyboardOpen: false },
  argTypes: {
    scenario: { control: 'select', options: Object.keys(SCENARIOS) },
    open: { control: 'check', options: ['family', 'gcal', 'prefs'] },
  },
  render: ({ scenario: key, ...props }) => <SettingsScreen s={scenario(key)} {...props} />,
};
