import { OnboardingScreen, ONBOARDING_STEPS } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { SCENARIOS, scenario } from './fixtures.js';
import { storyOf } from './registry.jsx';

/** The first-run introduction, one story per step. */
export default {
  title: 'Screens/Onboarding',
  component: OnboardingScreen,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Five steps for parents (hi, who, days, how, gcal), four for relatives (no days). Built only from DS components; the copy is the app\'s (i18n `onb2.*`). Differences from the app: Saltar says "Saltar" (the DS button) rather than "Saltar introducción", the "who" step shows the choice as radios with the chosen one\'s description under it, relatives get no role or side selects, and the "how" demo animation is not drawn.',
      },
    },
  },
  decorators: [PhoneFrame],
};

export const Hi = storyOf('Onboarding', 'Hi');
export const Who = storyOf('Onboarding', 'Who');
export const Days = storyOf('Onboarding', 'Days');
export const How = storyOf('Onboarding', 'How');
export const Gcal = storyOf('Onboarding', 'Gcal');
export const LongName = storyOf('Onboarding', 'Long name');

/** Live: pick a scenario and a step ("carer" is the relative's flow). */
export const Playground = {
  args: { scenario: 'family', step: 'hi' },
  argTypes: {
    scenario: { control: 'select', options: Object.keys(SCENARIOS) },
    step: { control: 'select', options: ONBOARDING_STEPS.parent },
  },
  render: ({ scenario: key, ...props }) => <OnboardingScreen s={scenario(key)} {...props} />,
};
