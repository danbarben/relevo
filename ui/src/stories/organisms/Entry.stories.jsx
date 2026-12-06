import { useState } from 'react';
import { AuthLayout, OnboardingStep, Splash, Button, TextField } from '../../index.js';

export default {
  title: 'Organisms/Entry',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'The whole-screen organisms before the app proper: the login layout, one onboarding step and the splash. Each is a full screen with its own single h1 (the splash is a named image instead).',
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 390, height: 720, display: 'flex', flexDirection: 'column' }}><Story /></div>],
};

const STEPS = [
  { title: 'Bienvenido a Relevo', description: 'Organiza el cuidado de tus hijos con tu pareja: vacaciones, días sin cole y quién se queda con ellos.' },
  { title: 'Tu calendario', description: 'Toca un día para marcarlo o desmarcarlo. Mantén y arrastra para marcar varios días seguidos.' },
  { title: 'Escuelas y cuidadores', description: 'Pega el calendario de cada escuela y Relevo calcula tus mejores días. Si un día nadie puede, pide un cuidador a tu familia por WhatsApp.' },
  { title: 'Cuéntanos de ti', description: 'Tu pareja verá tu nombre y tus días. Puedes cambiarlo luego en Ajustes.' },
];

/** The login layout: icon, title, description, the form and a footer link. */
export const Auth = {
  render: (args) => (
    <AuthLayout {...args} footer={<>¿No tienes cuenta? <Button variant="tertiary" size="sm">Crear una</Button></>}>
      <TextField label="Email" type="email" autoComplete="email" />
      <TextField label="Contraseña" type="password" autoComplete="current-password" />
      <Button fullWidth>Entrar</Button>
    </AuthLayout>
  ),
  args: { title: 'Entra en Relevo' },
};

/** With an error: a danger Alert (role="alert") above the form. */
export const AuthError = {
  ...Auth,
  args: { ...Auth.args, error: 'Email o contraseña incorrectos.' },
};

/** The first step: Saltar and the dots, no Atrás. */
export const OnboardingFirst = {
  render: (args) => <OnboardingStep {...args} />,
  args: { step: 0, count: 4, ...STEPS[0], onNext: () => {}, onBack: () => {}, onSkip: () => {} },
  parameters: { docs: { description: { story: 'Saltar sits right of the dots (the brief lists them in either order; DS wins on placement).' } } },
};

/** The last step: the next button reads "Empezar"; the body holds a field. */
export const OnboardingLast = {
  render: (args) => (
    <OnboardingStep {...args}>
      <TextField label="Tu nombre" autoComplete="given-name" />
    </OnboardingStep>
  ),
  args: { step: 3, count: 4, ...STEPS[3], onNext: () => {}, onBack: () => {} },
};

/** All four steps wired together: Siguiente, Atrás, the dots and Saltar move between them. */
export const OnboardingFlow = {
  render: function Flow() {
    const [step, setStep] = useState(0);
    const last = STEPS.length - 1;
    return (
      <OnboardingStep
        step={step}
        count={STEPS.length}
        {...STEPS[step]}
        onNext={() => setStep((s) => Math.min(last, s + 1))}
        onBack={() => setStep((s) => Math.max(0, s - 1))}
        onSkip={() => setStep(last)}
        onStepChange={setStep}
      />
    );
  },
};

/** The animated splash (motion is skipped under prefers-reduced-motion). */
export const SplashAnimated = {
  render: (args) => <Splash {...args} />,
  args: { animated: true },
  parameters: { docs: { description: { story: 'Ported from the app splash; the wordmark uses the DS display type (40/48) rather than the app\'s 44px (DS wins).' } } },
};

/** The splash with no motion: everything in its final state. */
export const SplashStatic = {
  render: (args) => <Splash {...args} />,
  args: { animated: false },
};
