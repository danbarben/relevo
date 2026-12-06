import { GateScreen, GATE_KINDS } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { storyOf } from './registry.jsx';

/** The sign-in flow: welcome to reset, plus the error and busy states. */
export default {
  title: 'Screens/Gate',
  component: GateScreen,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Seven AuthLayout screens with no navigation. Built only from DS components; the copy is the app\'s (i18n `gate.*`, `gate2.*`). Differences from the app: no back arrow or "Paso 1 de 2" marker (AuthLayout has no slot for them), no show/hide password toggle, and the Google button has no logo. The offline entry uses the offline sentence from the controller, not `gate.offline`.',
      },
    },
  },
  decorators: [PhoneFrame],
};

export const Welcome = storyOf('Gate', 'Welcome');
export const Login = storyOf('Gate', 'Login');
export const Signup = storyOf('Gate', 'Signup');
export const Check = storyOf('Gate', 'Check');
export const Forgot = storyOf('Gate', 'Forgot');
export const ForgotSent = storyOf('Gate', 'Forgot sent');
export const Reset = storyOf('Gate', 'Reset');
export const WrongPassword = storyOf('Gate', 'Wrong password');
export const FieldErrors = storyOf('Gate', 'Field errors');
export const Loading = storyOf('Gate', 'Loading');
export const Offline = storyOf('Gate', 'Offline');

/** Live: pick the kind and the screen's own props. */
export const Playground = {
  args: { kind: 'login', error: '', loading: false },
  argTypes: { kind: { control: 'select', options: GATE_KINDS } },
  render: ({ error, ...props }) => <GateScreen error={error || undefined} {...props} />,
};
