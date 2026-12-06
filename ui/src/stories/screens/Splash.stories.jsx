import { Splash } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { storyOf } from './registry.jsx';

/** The launch screen, animated and at rest. */
export default {
  title: 'Screens/Splash',
  component: Splash,
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'The Relevo mark over the wordmark on the page colour. The intro runs once and not at all with reduced motion.' } },
  },
  decorators: [PhoneFrame],
};

export const Animated = storyOf('Splash', 'Splash');
export const Static = storyOf('Splash', 'Splash static');

/** Live: toggle the intro. */
export const Playground = {
  args: { animated: true },
  render: (props) => <Splash {...props} />,
};
