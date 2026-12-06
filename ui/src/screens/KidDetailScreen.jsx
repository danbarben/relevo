import { Section, Stack } from '../components/organisms/Layout.jsx';
import { EmptyState } from '../components/organisms/Surfaces.jsx';
import { DEFAULT_LABELS } from '../components/organisms/Calendar.jsx';
import { WEEKDAYS } from '../components/organisms/Family.jsx';
import { ListItem } from '../components/molecules/Lists.jsx';
import { Accordion } from '../components/molecules/Disclosure.jsx';
import { ToggleButtonGroup } from '../components/molecules/Groups.jsx';
import { TextField } from '../components/atoms/TextField.jsx';
import { Select } from '../components/atoms/Select.jsx';
import { Button } from '../components/atoms/Button.jsx';
import { IconButton } from '../components/atoms/IconButton.jsx';
import { Avatar } from '../components/atoms/Avatar.jsx';
import { Icon } from '../components/atoms/Icon.jsx';
import { ScreenShell } from './ScreenShell.jsx';
import { EVENT_TYPES } from './dayItems.jsx';

const noop = () => {};

/** The four agenda types, in the app's order (i18n `type2.*`). */
const TYPE_OPTIONS = Object.entries(EVENT_TYPES).map(([value, label]) => ({ value, label }));
/**
 * Monday to Sunday as 1-7 (the fixtures' numbering): the Spanish one-letter
 * labels on screen (the calendar's L M X J V S D), the full day as each
 * button's accessible name. The name must contain the letter shown (WCAG 2.5.3
 * Label in Name), so Wednesday, whose letter is X, reads "Miércoles (X)".
 */
const nameWithLetter = (name, letter) => (name[0].toUpperCase() === letter ? name : `${name} (${letter})`);
const WEEKDAY_OPTIONS = WEEKDAYS.map((name, i) => ({
  value: i + 1, label: DEFAULT_LABELS.weekdays[i], ariaLabel: nameWithLetter(name, DEFAULT_LABELS.weekdays[i]),
}));

const dayMonth = (iso) => {
  const [, m, d] = iso.split('-').map(Number);
  return `${d} ${DEFAULT_LABELS.months[m - 1].slice(0, 3).toLowerCase()}`;
};
const range = (from, to) => (from === to ? dayMonth(from) : `${dayMonth(from)} – ${dayMonth(to)}`);

/**
 * One agenda entry in words, as the app's `kevDesc` puts it: an Extraescolar
 * says its weekdays ("cada mar, jue") and its span, the others their dates;
 * then the times when it has them. Led by the type, so the type never hangs
 * on colour.
 */
export function eventDetail(ev) {
  const words = [EVENT_TYPES[ev.type] ?? ev.type];
  const weekdays = ev.weekdays ?? [];
  if (ev.type === 'extra' && weekdays.length) {
    words.push(`cada ${weekdays.map((d) => WEEKDAYS[d - 1].slice(0, 3).toLowerCase()).join(', ')}`);
  }
  words.push(range(ev.from, ev.to));
  if (ev.times) words.push(ev.times.join('–'));
  return words.join(' · ');
}

/** The "Añadir a la agenda" form (i18n `kids.*`): type, name, weekdays, dates, times, Guardar. */
function EventForm({ onSave }) {
  return (
    <Stack gap={2}>
      <Select label="Tipo" options={TYPE_OPTIONS} defaultValue="extra" />
      <TextField label="Nombre" placeholder="Ej.: Inglés, pediatra" maxLength={40} autoComplete="off" />
      <ToggleButtonGroup label="Qué días" showLabel multiple variant="round" options={WEEKDAY_OPTIONS} />
      <TextField label="Desde" type="date" />
      <TextField label="Hasta" type="date" />
      <TextField label="Hora de inicio" type="time" />
      <TextField label="Hora de fin" type="time" />
      <Button onClick={onSave}>Guardar</Button>
    </Stack>
  );
}

/** How many no-school days the scenario's calendar holds (the school's card detail). */
const noSchoolDays = (s) => Object.values(s.days).filter((info) => info.noschool).length;

/**
 * One kid's page for a scenario `s` (`kidId`, or the first kid), on the Niños
 * tab with the back button (the AppBar's "Atrás", `onBack`, back to Niños):
 * - the kid's head: their avatar, name and school;
 * - Section "Escuela" (i18n `kids.school`): the school, with its no-school days; with no school, an
 *   EmptyState "Sin calendario escolar" and, for parents, "Subir calendario"
 *   (`onUploadCalendar`);
 * - Section "Agenda": parents get an Accordion "Añadir a la agenda" (open when
 *   `addingEvent`) with the event form, then the kid's events in date order,
 *   each with "Quitar de la agenda" (`onDeleteEvent(ev)`) for parents;
 * - parents end with a danger Button "Eliminar a {name}" (`onDeleteKid`).
 * Carers read only: the school and the agenda, no form and no deleting.
 * Every other prop goes to the ScreenShell.
 */
export function KidDetailScreen({
  s, kidId, addingEvent = false, onBack = noop, onUploadCalendar = noop, onSaveEvent = noop,
  onDeleteEvent = noop, onDeleteKid = noop, ...shell
}) {
  const parent = s.me.role !== 'carer';
  const kid = s.kids.find((k) => k.id === kidId) ?? s.kids[0];
  if (!kid) {
    return (
      <ScreenShell s={s} tab="kids" title="Niños" onBack={onBack} {...shell}>
        <EmptyState icon="child" title="Añade a tus hijos" />
      </ScreenShell>
    );
  }
  const days = noSchoolDays(s);
  const events = [...kid.events].sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : 0));
  return (
    <ScreenShell s={s} tab="kids" title={kid.name} onBack={onBack} {...shell}>
      <ListItem
        media={<Avatar name={kid.name} src={kid.photo || undefined} size={64} aria-hidden="true" />}
        title={kid.name}
        detail={kid.school ?? undefined}
      />
      <Section title="Escuela">
        {kid.school ? (
          <ListItem
            media={<Icon name="school" />}
            title={kid.school}
            detail={days ? `${days} días sin cole` : 'Sin calendario todavía.'}
          />
        ) : (
          <EmptyState
            icon="school"
            title="Sin calendario escolar"
            action={parent ? { label: 'Subir calendario', icon: 'upload', onClick: onUploadCalendar } : undefined}
          />
        )}
      </Section>
      <Section title="Agenda">
        <Stack gap={2}>
          {parent && (
            <Accordion
              key={addingEvent ? 'open' : 'closed'}
              defaultOpen={addingEvent ? ['event'] : []}
              items={[{ id: 'event', title: 'Añadir a la agenda', content: <EventForm onSave={onSaveEvent} /> }]}
            />
          )}
          {events.length ? (
            <Stack gap={1}>
              {events.map((ev) => (
                <ListItem
                  key={ev.id}
                  title={ev.label || EVENT_TYPES[ev.type]}
                  detail={eventDetail(ev)}
                  trailing={parent ? <IconButton icon="close" label={`Quitar de la agenda: ${ev.label || EVENT_TYPES[ev.type]}`} onClick={() => onDeleteEvent(ev)} /> : undefined}
                />
              ))}
            </Stack>
          ) : (
            <EmptyState icon="calendar" title="Nada en la agenda todavía." />
          )}
        </Stack>
      </Section>
      {parent && (
        <Button variant="tertiary" danger fullWidth startIcon="trash" onClick={onDeleteKid}>
          {`Eliminar a ${kid.name}`}
        </Button>
      )}
    </ScreenShell>
  );
}
