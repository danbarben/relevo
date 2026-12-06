import { OnboardingStep } from '../components/organisms/Entry.jsx';
import { Stack } from '../components/organisms/Layout.jsx';
import { ListItem } from '../components/molecules/Lists.jsx';
import { TextField } from '../components/atoms/TextField.jsx';
import { RadioGroup } from '../components/atoms/Radio.jsx';
import { Button } from '../components/atoms/Button.jsx';
import { Icon } from '../components/atoms/Icon.jsx';

const noop = () => {};

/** The steps of app.js `onbSteps()`: parents also set their vacation days; relatives skip that one. */
export const ONBOARDING_STEPS = { parent: ['hi', 'who', 'days', 'how', 'gcal'], family: ['hi', 'who', 'how', 'gcal'] };

/** What the first step lists (i18n `onb2.cal`, `onb2.kids`, `onb2.care`). */
const HIGHLIGHTS = [
  { icon: 'calendar', title: 'Calendario', detail: 'Quién libra cada día y qué días faltan por cubrir.' },
  { icon: 'school', title: 'Niños', detail: 'Escuelas, horarios y agenda de cada hijo.' },
  { icon: 'users', title: 'Cuidadores', detail: 'Pide ayuda a la familia cuando no podéis.' },
];

const WHO = [
  { value: 'parent', label: 'Madre o padre', detail: 'Organizas las vacaciones, las escuelas y las peticiones de ayuda.' },
  { value: 'family', label: 'Familiar o cuidador', detail: 'Abuelos, tíos, canguro… Ves el calendario y añades tu horario. No cambias nada más.' },
];

/**
 * One onboarding step (app.js `drawOnb`), an OnboardingStep with the step's own fields. `step` is a
 * step key ('hi', 'who', 'days', 'how', 'gcal') or its index. Relatives (a `carer` scenario) have no
 * "days" step. The name field starts from the scenario's name; the last step says "Empezar".
 */
export function OnboardingScreen({ step = 'hi', s, onNext = noop, onBack = noop, onSkip = noop, onStepChange }) {
  const family = s.me.role === 'carer';
  const steps = ONBOARDING_STEPS[family ? 'family' : 'parent'];
  const index = typeof step === 'number' ? Math.min(Math.max(step, 0), steps.length - 1) : Math.max(steps.indexOf(step), 0);
  const key = steps[index];
  const common = { step: index, count: steps.length, onNext, onBack, onSkip, onStepChange };

  if (key === 'who') {
    const who = WHO.find((w) => w.value === (family ? 'family' : 'parent'));
    return (
      <OnboardingStep {...common} title="¿Quién eres?">
        <TextField label="Tu nombre" autoComplete="given-name" maxLength={40} defaultValue={s.me.name} />
        <RadioGroup legend="Soy" name="onb-kind" options={WHO.map(({ value, label }) => ({ value, label }))} defaultValue={who.value} />
        <p>{who.detail}</p>
      </OnboardingStep>
    );
  }
  if (key === 'days') {
    return (
      <OnboardingStep {...common} title="Tus vacaciones" description="¿Cuántos días laborables de vacaciones tienes este año? Lo puedes cambiar cuando quieras en Ajustes.">
        <TextField label="Días de vacaciones" type="number" inputMode="numeric" min={0} max={60} defaultValue={s.me.daysTotal} />
        <Button variant="tertiary" onClick={onNext}>Más tarde</Button>
      </OnboardingStep>
    );
  }
  if (key === 'how') {
    return family
      ? <OnboardingStep {...common} title="Así se usa" description="Toca un día para ver quién está con los niños. En Ajustes añades tu horario para que sepan cuándo puedes ayudar." />
      : <OnboardingStep {...common} title="Así se marca un día" description="Toca uno o varios días: verás un check. Abajo eliges qué son: vacaciones, excedencia o pedir un cuidador." />;
  }
  if (key === 'gcal') {
    return (
      <OnboardingStep {...common} title="Conecta tu Google Calendar" description="Opcional. Las citas de médico, pediatra, CAP o vacunas se marcarán solas en Relevo.">
        <TextField
          label="Dirección secreta en formato iCal"
          type="url"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          placeholder="https://calendar.google.com/calendar/ical/…/basic.ics"
          help="En Google Calendar (web): Configuración → tu calendario → Integrar el calendario → Dirección secreta en formato iCal. Se guarda solo en este móvil."
        />
      </OnboardingStep>
    );
  }
  return (
    <OnboardingStep {...common} title="Bienvenido a Relevo" description="Os ayuda a la pareja a decidir quién se queda con los niños cada día.">
      <Stack gap={1}>
        {HIGHLIGHTS.map((h) => <ListItem key={h.title} media={<Icon name={h.icon} size={24} />} title={h.title} detail={h.detail} />)}
      </Stack>
    </OnboardingStep>
  );
}
