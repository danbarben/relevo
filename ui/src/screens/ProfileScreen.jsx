import { Section, Stack } from '../components/organisms/Layout.jsx';
import { Dialog, BottomSheet } from '../components/organisms/Overlays.jsx';
import { AllowanceSummary, InviteCode, WeekSchedule } from '../components/organisms/Family.jsx';
import { YearCalendar } from '../components/organisms/Calendar.jsx';
import { ListItem } from '../components/molecules/Lists.jsx';
import { Tabs } from '../components/molecules/Navigation.jsx';
import { Alert } from '../components/molecules/Feedback.jsx';
import { TextField } from '../components/atoms/TextField.jsx';
import { Select } from '../components/atoms/Select.jsx';
import { Button } from '../components/atoms/Button.jsx';
import { Avatar } from '../components/atoms/Avatar.jsx';
import { ScreenShell } from './ScreenShell.jsx';
import { calendarLabels } from './CalendarScreen.jsx';

const noop = () => {};

/** The job options (i18n `set.jobPriv`, `set.jobPub`, `set.jobSelf`). */
const JOBS = [
  { value: 'privada', label: 'Empresa privada' },
  { value: 'publica', label: 'Administración pública' },
  { value: 'autonomo', label: 'Autónomo/a' },
];

/** The default failure text (i18n `acc.delErr`) when `deleteError` is just `true`. */
const DELETE_ERROR = 'No se ha podido eliminar la cuenta. Revisa la conexión e inténtalo de nuevo.';

/** The "Perfil" tab: who you are, your name, days and job, then logout and delete. */
function MeTab({ s, parent, onLogout, onDelete }) {
  const relation = s.contacts.find((c) => c.person === 'me')?.relation;
  return (
    <Stack gap={3}>
      <ListItem
        media={<Avatar name={s.me.name} person="me" size={64} aria-hidden="true" />}
        title={s.me.name}
        detail={relation}
      />
      <Stack gap={2}>
        <TextField label="Tu nombre" maxLength={40} defaultValue={s.me.name} autoComplete="given-name" />
        {parent && s.me.empl !== 'autonomo' && (
          <TextField label="Días de vacaciones" type="number" inputMode="numeric" min={0} max={60} defaultValue={s.me.daysTotal} />
        )}
        {parent && <Select label="Empleo" options={JOBS} defaultValue={s.me.empl} />}
      </Stack>
      <Stack gap={1}>
        <Button variant="secondary" fullWidth onClick={onLogout}>Cerrar sesión</Button>
        <Button variant="tertiary" danger fullWidth startIcon="trash" onClick={onDelete}>Eliminar mi cuenta</Button>
      </Stack>
    </Stack>
  );
}

/** The "Plan" tab: the allowance, the year's marked days and "Vaciar mis días marcados". */
function PlanTab({ s, onClear }) {
  return (
    <Stack gap={3}>
      <AllowanceSummary total={s.me.daysTotal} used={s.me.daysUsed} planned={s.me.daysPlanned} autonomo={s.me.empl === 'autonomo'} />
      <YearCalendar year={s.month.year} days={s.days} today={s.today} labels={calendarLabels(s)} />
      <Button variant="secondary" onClick={onClear}>Vaciar mis días marcados</Button>
    </Stack>
  );
}

/** The "Horario" tab: the week as seven rows (i18n `sched.title`, `sched.lead`). */
function SchedTab({ s, onEditDay, onAddSchedule }) {
  return (
    <Section title="Tu horario">
      <Stack gap={2}>
        <p>Cuándo trabajas o estás ocupado cada semana. Relevo lo usa para saber quién está libre para los niños.</p>
        <WeekSchedule days={s.schedule} onEdit={onEditDay} onAdd={onAddSchedule} />
      </Stack>
    </Section>
  );
}

/**
 * Perfil for a scenario `s`, in a ScreenShell (title "Perfil", `onBack` the AppBar's back button,
 * reached from the avatar menu). Tabs "Perfil" · "Plan" · "Horario" (`tab`: 'me' | 'plan' | 'sched'
 * picks the one shown first; changing it remounts the tabs):
 * - Perfil: the profile head (avatar, name, relation), "Tu nombre", "Días de vacaciones" (not for the
 *   self-employed, who have no allowance), "Empleo", "Cerrar sesión" and "Eliminar mi cuenta";
 * - Plan: the AllowanceSummary, the year's YearCalendar and an outlined "Vaciar mis días marcados";
 * - Horario: the WeekSchedule.
 * Carers read neither days nor plan: no "Días de vacaciones", no "Empleo", no Plan tab.
 * `deleting` opens the "¿Eliminar tu cuenta?" Dialog (Cancelar / Eliminar definitivamente, `onDeleteClose`,
 * `onDeleteConfirm`), with `deleteError` (a message, or `true` for the default one) as an alert inside it; `sharing` opens a BottomSheet with the
 * InviteCode (parents only: a carer never sees the family code). A `tab` the person has no access to (a carer's 'plan') falls back to Perfil. Every other prop goes to the ScreenShell.
 */
export function ProfileScreen({
  s, tab = 'me', deleting = false, deleteError = null, sharing = false, onBack = noop,
  onLogout = noop, onDelete = noop, onDeleteConfirm = noop, onDeleteClose = noop, onClear = noop,
  onEditDay = noop, onAddSchedule = noop, onShare = noop, onCopyCode = noop, onShareClose = noop, ...shell
}) {
  const parent = s.me.role !== 'carer';
  const tabs = [
    { value: 'me', label: 'Perfil', content: <MeTab s={s} parent={parent} onLogout={onLogout} onDelete={onDelete} /> },
    ...(parent ? [{ value: 'plan', label: 'Plan', content: <PlanTab s={s} onClear={onClear} /> }] : []),
    { value: 'sched', label: 'Horario', content: <SchedTab s={s} onEditDay={onEditDay} onAddSchedule={onAddSchedule} /> },
  ];
  const shownTab = tabs.some((t) => t.value === tab) ? tab : 'me';
  let overlay;
  if (deleting) {
    overlay = (
      <Dialog
        title="¿Eliminar tu cuenta?"
        onClose={onDeleteClose}
        actions={[{ label: 'Eliminar definitivamente', danger: true, onClick: onDeleteConfirm }, { label: 'Cancelar', onClick: onDeleteClose }]}
      >
        <Stack gap={2}>
          <p>Se borrarán tu cuenta, tu perfil, tu horario, tus respuestas y tu foto. Si eres la última persona de la familia, también se borrarán todos los datos de la familia. No se puede deshacer.</p>
          {deleteError && <Alert tone="danger">{typeof deleteError === 'string' ? deleteError : DELETE_ERROR}</Alert>}
        </Stack>
      </Dialog>
    );
  } else if (sharing && parent) {
    overlay = (
      <BottomSheet title="Compartir con tu pareja" onClose={onShareClose}>
        <InviteCode code={s.familyCode} headingLevel={3} onShare={onShare} onCopy={onCopyCode} />
      </BottomSheet>
    );
  }
  return (
    <ScreenShell s={s} tab="settings" title="Perfil" onBack={onBack} overlay={overlay} {...shell}>
      <Tabs key={shownTab} label="Perfil" defaultValue={shownTab} tabs={tabs} />
    </ScreenShell>
  );
}
