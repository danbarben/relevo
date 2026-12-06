import { KidsScreen, KidDetailScreen } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { SCENARIOS, scenario } from './fixtures.js';
import { storyOf } from './registry.jsx';

/**
 * The Niños tab and a kid's page in every state the registry lists. Each story
 * is a registry entry; the Playgrounds render any scenario with the screens'
 * own props.
 */
export default {
  title: 'Screens/Kids',
  component: KidsScreen,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'The Niños tab: the kids under "Hijos" as KidCards and "Añadir hijo", then each kid’s page with the Escuela, the Agenda and its form. Built only from DS components; the copy is the app’s (i18n `kids.*`, `type2.*`, `sch.*`, `v28.addKid`). Differences from the app: the tab and the screen title say "Niños" (the app’s nav name); the empty state and the add form share one "Añadir hijo"; the agenda form opens from "Añadir a la agenda" with no leading "+"; a kid without a school offers "Subir calendario"; the way back is the AppBar’s "Atrás" icon button, which has no text label. The weekday picker shows L M X J V S D, as the app does, and names each day in full for screen readers. Parents delete with a tertiary danger Button; carers read only.',
      },
    },
  },
  decorators: [PhoneFrame],
};

export const List = storyOf('Kids', 'List');
export const ListAdding = storyOf('Kids', 'List adding');
export const NoKids = storyOf('Kids', 'No kids');
export const Busy = storyOf('Kids', 'Busy');
export const LongNames = storyOf('Kids', 'Long names');
export const Detail = storyOf('Kids', 'Detail');
export const DetailNoSchool = storyOf('Kids', 'Detail no school');
export const DetailAddingEvent = storyOf('Kids', 'Detail adding event');
export const DetailCarer = storyOf('Kids', 'Detail carer');

/** The list, live: pick any scenario along with the screen's own props. */
export const Playground = {
  args: { scenario: 'family', adding: false, offline: false, keyboardOpen: false },
  argTypes: { scenario: { control: 'select', options: Object.keys(SCENARIOS) } },
  render: ({ scenario: key, ...props }) => <KidsScreen s={scenario(key)} {...props} />,
};

/** A kid's page, live: the scenario's first kid (scenarios with no kids show the empty state). */
export const DetailPlayground = {
  args: { scenario: 'family', addingEvent: false, offline: false, keyboardOpen: false },
  argTypes: { scenario: { control: 'select', options: Object.keys(SCENARIOS) } },
  render: ({ scenario: key, ...props }) => <KidDetailScreen s={scenario(key)} onBack={() => {}} {...props} />,
};
