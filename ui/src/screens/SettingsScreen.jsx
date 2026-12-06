import { Section, Stack } from '../components/organisms/Layout.jsx';
import { Banner } from '../components/organisms/Surfaces.jsx';
import { InviteCode } from '../components/organisms/Family.jsx';
import { ListItem } from '../components/molecules/Lists.jsx';
import { Accordion } from '../components/molecules/Disclosure.jsx';
import { TextField } from '../components/atoms/TextField.jsx';
import { Select } from '../components/atoms/Select.jsx';
import { Button } from '../components/atoms/Button.jsx';
import { Avatar } from '../components/atoms/Avatar.jsx';
import { Icon } from '../components/atoms/Icon.jsx';
import { ScreenShell } from './ScreenShell.jsx';
import { isFamily } from './TeamScreen.jsx';

const noop = () => {};

const LANGUAGES = [{ value: 'es', label: 'Español' }, { value: 'ca', label: 'Català' }, { value: 'en', label: 'English' }];
const THEMES = [{ value: 'auto', label: 'Automático' }, { value: 'light', label: 'Claro' }, { value: 'dark', label: 'Oscuro' }];

/** The family members the signed-in person sees listed: the partner's own row aside, everyone in the Familia tier. */
const relatives = (s, skipPartner) => s.contacts.filter((c) => c.person !== 'me' && !(skipPartner && c.person === 'partner') && isFamily(c));

/** One ListItem per family member: avatar, name, relation. */
function Members({ people }) {
  return (
    <Stack gap={1}>
      {people.map((c) => (
        <ListItem key={c.id} media={<Avatar name={c.name} person={c.person} aria-hidden="true" />} title={c.name} detail={c.relation} />
      ))}
    </Stack>
  );
}

/**
 * "Tu familia en Relevo" (i18n `set.family`). Parents see the partner (a row once linked, otherwise
 * the family code to share with them) and the other relatives; carers see only the family members.
 */
function FamilyPanel({ s, parent, onShare, onCopy }) {
  const linked = Boolean(s.partner?.linked);
  const others = relatives(s, parent && linked);
  return (
    <Stack gap={2}>
      {parent && linked && (
        <ListItem
          media={<Avatar name={s.partner.name} person="partner" aria-hidden="true" />}
          title={s.partner.name}
          detail="ya está en vuestra familia"
        />
      )}
      {parent && !linked && <InviteCode code={s.familyCode} headingLevel={4} onShare={onShare} onCopy={onCopy} />}
      {others.length > 0 && (
        <Section title="Miembros" headingLevel={4}>
          <Members people={others} />
        </Section>
      )}
    </Stack>
  );
}

/** "Google Calendar" (i18n `gcal.*`): the link to add (or already created), or who to ask for it. */
function GooglePanel({ s, parent, onConnect, onOpen, onCopy, onRenew }) {
  return (
    <Stack gap={2}>
      <p>Ve la agenda de los niños, vuestras vacaciones y quién cuida en Google Calendar. Se actualiza sola cada pocas horas.</p>
      {s.google ? (
        <>
          <ListItem media={<Icon name="calendar" />} title="Google Calendar" detail="Enlace creado." />
          <Stack gap={1}>
            <Button onClick={onOpen}>Añadir a Google Calendar</Button>
            <Button variant="secondary" onClick={onCopy}>Copiar enlace</Button>
            {parent && <Button variant="tertiary" onClick={onRenew}>Cambiar enlace (el anterior dejará de funcionar)</Button>}
          </Stack>
        </>
      ) : (
        parent
          ? <Button onClick={onConnect}>Crear enlace</Button>
          : <p>Pide a un padre o madre que cree el enlace.</p>
      )}
    </Stack>
  );
}

/** "Preferencias" (i18n `set.prefs`): region and town (parents), language and theme. */
function PrefsPanel({ s, parent }) {
  return (
    <Stack gap={2}>
      {parent && (
        <>
          <TextField label="Comunidad autónoma" maxLength={60} defaultValue={s.place.ccaa} autoComplete="off" />
          <TextField label="Municipio" maxLength={60} defaultValue={s.place.municipio} autoComplete="off" />
        </>
      )}
      <Select label="Idioma" options={LANGUAGES} defaultValue="es" />
      <Select label="Tema" options={THEMES} defaultValue="auto" />
    </Stack>
  );
}

/**
 * Ajustes for a scenario `s`, in a ScreenShell (title "Ajustes"):
 * - a Banner "Invita a tu pareja" (i18n `setup.partner`; action "Invitar a tu pareja", `onInvite`)
 *   while a parent's partner has not joined;
 * - an Accordion keyed on `open` (the ids of the sections shown open: 'family', 'gcal', 'prefs'):
 *   "Tu familia en Relevo", "Google Calendar" and "Preferencias" (i18n `set.family`, `gcal.*`,
 *   `set.*`). The app has no connect/disconnect toggle: Google Calendar is a link, so the section
 *   offers "Crear enlace", or "Añadir a Google Calendar" / "Copiar enlace" / "Cambiar enlace" once it exists.
 * Carers see the family members only: no InviteCode, no banner, no link management, no region.
 * Every other prop goes to the ScreenShell.
 */
export function SettingsScreen({
  s, open = [], onInvite = noop, onShare = noop, onCopyCode = noop, onConnect = noop,
  onOpenCalendar = noop, onCopyLink = noop, onRenewLink = noop, ...shell
}) {
  const parent = s.me.role !== 'carer';
  const items = [
    { id: 'family', title: 'Tu familia en Relevo', content: <FamilyPanel s={s} parent={parent} onShare={onShare} onCopy={onCopyCode} /> },
    {
      id: 'gcal',
      title: 'Google Calendar',
      content: <GooglePanel s={s} parent={parent} onConnect={onConnect} onOpen={onOpenCalendar} onCopy={onCopyLink} onRenew={onRenewLink} />,
    },
    { id: 'prefs', title: 'Preferencias', content: <PrefsPanel s={s} parent={parent} /> },
  ];
  return (
    <ScreenShell s={s} tab="settings" title="Ajustes" {...shell}>
      {parent && !s.partner?.linked && (
        <Banner title="Invita a tu pareja" action={{ label: 'Invitar a tu pareja', icon: 'user-plus', onClick: onInvite }} />
      )}
      <Accordion key={open.join()} multiple defaultOpen={open} items={items} />
    </ScreenShell>
  );
}
