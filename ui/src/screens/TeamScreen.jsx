import { Section, Stack } from '../components/organisms/Layout.jsx';
import { EmptyState } from '../components/organisms/Surfaces.jsx';
import { BottomSheet } from '../components/organisms/Overlays.jsx';
import { CoverageCard } from '../components/organisms/CoverageCard.jsx';
import { CareCircle } from '../components/organisms/Family.jsx';
import { ListItem } from '../components/molecules/Lists.jsx';
import { Tabs } from '../components/molecules/Navigation.jsx';
import { RadioGroup } from '../components/atoms/Radio.jsx';
import { TextField } from '../components/atoms/TextField.jsx';
import { Select } from '../components/atoms/Select.jsx';
import { Button } from '../components/atoms/Button.jsx';
import { IconButton } from '../components/atoms/IconButton.jsx';
import { Avatar } from '../components/atoms/Avatar.jsx';
import { ScreenShell } from './ScreenShell.jsx';

const noop = () => {};

/** The relations a contact can have (i18n `role.*`). */
const RELATION_OPTIONS = ['Madre', 'Padre', 'Abuela', 'Abuelo', 'Tía', 'Tío', 'Canguro', 'Otra persona']
  .map((value) => ({ value, label: value }));

/** Relations that belong to the family tier of the care circle; everyone else is a carer. */
const FAMILY_RELATIONS = ['Padre', 'Madre', 'Abuela', 'Abuelo', 'Tío', 'Tía'];
export const isFamily = (c) => c.person === 'me' || c.person === 'partner' || FAMILY_RELATIONS.includes(c.relation);

const circleTiers = (contacts) => {
  const person = (c) => ({ name: c.name, relation: c.relation, person: c.person });
  return [
    { label: 'Familia', people: contacts.filter(isFamily).map(person) },
    { label: 'Cuidadores', people: contacts.filter((c) => !isFamily(c)).map(person) },
  ];
};

/** The people a contact list can ask: everyone but the signed-in user and the partner. */
const askable = (contacts) => contacts.filter((c) => c.person !== 'me' && c.person !== 'partner');

/** The contact form: name, relation and WhatsApp number (i18n `care.name`, `care.rel`, `v28.phone`). */
function ContactForm() {
  return (
    <Stack gap={2}>
      <TextField label="Nombre" placeholder="Ej.: Carmen" maxLength={40} autoComplete="off" />
      <Select label="Quién es" options={RELATION_OPTIONS} defaultValue="Abuela" />
      <TextField label="Número de WhatsApp (con prefijo)" type="tel" placeholder="+34 612 345 678" autoComplete="off" />
    </Stack>
  );
}

/** The ask form: dates, what for, and who to ask (i18n `care.from`, `care.to`, `v29.whatFor`, `pick.title`). */
function AskForm({ s }) {
  const options = askable(s.contacts).map((c) => ({ value: c.id, label: c.name }));
  return (
    <Stack gap={2}>
      <TextField label="Desde" type="date" />
      <TextField label="Hasta" type="date" />
      <TextField label="¿Para qué? (opcional)" maxLength={60} autoComplete="off" />
      {options.length > 0
        ? <RadioGroup legend="¿A quién se lo pides?" options={options} defaultValue={options[0].value} />
        : <p>Aún no tienes a nadie en tu lista.</p>}
    </Stack>
  );
}

/**
 * The Equipo tab for a scenario `s`, in a ScreenShell (title "Equipo"):
 * - parents get Tabs "Contactos" / "Eventos" (i18n `v28.tabContacts`, `v28.tabEvents`; `tab`
 *   picks the one shown first, default contacts), then Section "Tu familia" (`tree.sec`) with the
 *   CareCircle: Familia (partner, me, parents' relatives) and Cuidadores, the kids on top;
 * - Contactos: a ListItem per contact (avatar by `person`, relation and number) with an outlined
 *   IconButton "WhatsApp {name}" when it has a `phone` (`onWhatsApp(contact)`), then "Añadir
 *   contacto" (`onAddContact`); no contacts: an EmptyState with that action;
 * - Eventos: the "Pedir cuidador" button (`onAsk`, opens the ask form), then a CoverageCard per
 *   request; "Puedo" / "No puedo" answer a request that is `asked` (`onAnswer(request, 'yes'|'no')`);
 * - carers see only the `asked` requests addressed to them, with those two answers: no tabs, no
 *   ask button, no contact list.
 * `form` ('contact' | 'ask') opens that form as a BottomSheet (`onSubmit`, `onClose`). `toast`
 * and every other prop go to the ScreenShell.
 */
export function TeamScreen({
  s, tab = 'contacts', form = null, onAsk = noop, onAddContact = noop, onWhatsApp = noop,
  onAnswer = noop, onSubmit = noop, onClose = noop, ...shell
}) {
  const parent = s.me.role !== 'carer';
  const person = (name) => s.contacts.find((c) => c.name === name)?.person ?? 'neutral';
  const requestCard = (r) => (
    <CoverageCard
      key={r.id}
      status={r.status}
      title={r.title}
      dates={r.dates}
      people={r.people.map((name) => ({ name, person: person(name) }))}
      actions={r.status === 'asked'
        ? [{ label: 'Puedo', variant: 'primary', onClick: () => onAnswer(r, 'yes') }, { label: 'No puedo', onClick: () => onAnswer(r, 'no') }]
        : []}
    />
  );

  if (!parent) {
    const mine = s.requests.filter((r) => r.status === 'asked' && r.people.includes(s.me.name));
    return (
      <ScreenShell s={s} tab="team" title="Equipo" {...shell}>
        <Section title="Eventos">
          {mine.length ? (
            <Stack gap={2}>{mine.map(requestCard)}</Stack>
          ) : (
            <EmptyState icon="calendar" title="Sin compromisos" description="Cuando la familia te pida que cuides a los niños, lo verás aquí." />
          )}
        </Section>
      </ScreenShell>
    );
  }

  const hasContacts = s.contacts.length > 0;
  const open = s.requests.filter((r) => r.status !== 'covered').length;
  const contacts = hasContacts ? (
    <Stack gap={2}>
      <Stack gap={1}>
        {s.contacts.map((c) => (
          <ListItem
            key={c.id}
            media={<Avatar name={c.name} person={c.person} aria-hidden="true" />}
            title={c.name}
            detail={c.phone ? `${c.relation} · ${c.phone}` : c.relation}
            trailing={c.phone ? <IconButton icon="mail" variant="outlined" label={`WhatsApp ${c.name}`} onClick={() => onWhatsApp(c)} /> : undefined}
          />
        ))}
      </Stack>
      <Button variant="secondary" startIcon="user-plus" onClick={onAddContact}>Añadir contacto</Button>
    </Stack>
  ) : (
    <EmptyState
      icon="users"
      title="Añade a las personas de confianza"
      description="Cuando no puedas estar con los niños, Relevo se lo pide por orden. Empieza por alguien cercano."
      action={{ label: 'Añadir contacto', icon: 'user-plus', onClick: onAddContact }}
    />
  );
  const events = (
    <Stack gap={2}>
      {hasContacts && <Button startIcon="plus" onClick={onAsk}>Pedir cuidador</Button>}
      {s.requests.length ? s.requests.map(requestCard) : (
        <EmptyState
          icon="calendar"
          title={hasContacts ? 'Aún no hay eventos' : 'Primero añade un contacto'}
          description={hasContacts
            ? 'Añade un día u hora en que necesites cuidador y Relevo se lo pide a tus contactos por orden.'
            : 'Los eventos piden ayuda a tus contactos, así que añade al menos a una persona.'}
        />
      )}
    </Stack>
  );

  let overlay;
  if (form === 'contact') {
    overlay = (
      <BottomSheet title="Nuevo contacto" onClose={onClose}
        actions={[{ label: 'Añadir contacto', onClick: onSubmit }, { label: 'Cancelar', onClick: onClose }]}>
        <ContactForm />
      </BottomSheet>
    );
  } else if (form === 'ask') {
    overlay = (
      <BottomSheet title="Pedir cuidador" onClose={onClose}
        actions={[{ label: 'Enviar petición', onClick: onSubmit }, { label: 'Cancelar', onClick: onClose }]}>
        <AskForm s={s} />
      </BottomSheet>
    );
  }

  return (
    <ScreenShell s={s} tab="team" title="Equipo" overlay={overlay} {...shell}>
      <Tabs
        key={tab}
        label="Equipo"
        defaultValue={tab}
        tabs={[
          { value: 'contacts', label: 'Contactos', count: s.contacts.length, content: contacts },
          { value: 'events', label: 'Eventos', count: open, content: events },
        ]}
      />
      {hasContacts && (
        <Section title="Tu familia">
          <CareCircle kids={s.kids} tiers={circleTiers(s.contacts)} headingLevel={3} onAdd={onAddContact} />
        </Section>
      )}
    </ScreenShell>
  );
}
