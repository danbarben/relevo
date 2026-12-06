// The screen registry: every app screen state, by area. It drives the
// Screens/* stories (one named export per entry), the Board story and the test
// that renders and axe-checks every entry. Each area appends its entries to
// ENTRIES below; ids are `<area>-<kebab-name>` and story exports are the
// PascalCase of the name.
import { CalendarScreen, KidsScreen, KidDetailScreen, TeamScreen, SettingsScreen, ProfileScreen, GateScreen, OnboardingScreen, Splash } from '../../index.js';
import { scenario } from './fixtures.js';

/** Areas in the order the app reaches them. */
export const AREAS = ['Splash', 'Gate', 'Onboarding', 'Calendar', 'Kids', 'Team', 'Settings', 'Profile'];

const kebab = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * Builds an entry. `scenario` is the fixture key it renders (for tests and the
 * Board), `hasList` marks entries whose main content is a list (so the empty
 * scenario must show an EmptyState), `description` becomes the story's docs.
 * @returns {{ id: string, area: string, name: string, scenario?: string, hasList: boolean, description?: string, render: () => JSX.Element }}
 */
export const entry = (area, name, { scenario: key, hasList = false, description, render }) => ({
  id: `${area.toLowerCase()}-${kebab(name)}`, area, name, scenario: key, hasList, description, render,
});

/** A copy of a scenario's days without the uncovered lines (fixtures are frozen, so this clones). */
const withoutUncovered = (s) => ({
  ...s,
  days: Object.fromEntries(Object.entries(s.days)
    .map(([iso, info]) => [iso, Object.fromEntries(Object.entries(info).filter(([k]) => k !== 'uncovered'))])
    .filter(([, info]) => Object.keys(info).length > 0)),
});

// ---- Splash ----------------------------------------------------------------------

const SPLASH = [
  entry('Splash', 'Splash', { description: 'The launch screen: the mark over the "Relevo" wordmark. The tile pops, the arcs draw, the heads land and the word rises, unless the user prefers reduced motion.', render: () => <Splash /> }),
  entry('Splash', 'Splash static', { description: 'The same screen at rest, with no intro animation.', render: () => <Splash animated={false} /> }),
];

// ---- Gate ------------------------------------------------------------------------

const gate = (name, props, description, key = 'family') => entry('Gate', name, { scenario: key, description, render: () => <GateScreen {...props} /> });

const GATE = [
  gate('Welcome', { kind: 'welcome' }, 'First screen for someone signed out: the tagline, Google, "Crear cuenta con email" and "Ya tengo cuenta".'),
  gate('Login', { kind: 'login' }, 'Entra en Relevo: Google, then email and password, "¿Has olvidado la contraseña?" and a link to create an account. The app’s back arrow is not drawn: AuthLayout has no slot for it.'),
  gate('Signup', { kind: 'signup' }, 'Crea tu cuenta: Google, email and a new password with its "Al menos 6 caracteres" hint. The app’s "Paso 1 de 2" marker is not drawn.'),
  gate('Check', { kind: 'check' }, '"Revisa tu correo" after signing up: the address the link went to, the spam hint, "Ya lo he confirmado", "Reenviar el correo" and "Usar otro email".'),
  gate('Forgot', { kind: 'forgot' }, 'Recupera tu contraseña: an email field and "Enviar enlace".'),
  gate('Forgot sent', { kind: 'forgotSent' }, 'The reset link was sent (it never says whether the account exists): "Volver a entrar".'),
  gate('Reset', { kind: 'reset' }, 'Reached from the emailed link: a new password and "Guardar y entrar".'),
  gate('Wrong password', { kind: 'login', error: 'Email o contraseña incorrectos.' }, 'A failed sign-in: the message is an alert above the form.'),
  gate('Field errors', { kind: 'login', fieldErrors: { email: 'Escribe tu email.', password: 'Escribe tu contraseña.' } }, 'Both inputs invalid: each says what is missing under it (an icon and text, not only colour).'),
  gate('Loading', { kind: 'login', loading: true }, 'Signing in: the primary button is busy and disabled and reads "Entrando…".'),
  gate('Offline', { kind: 'login', error: 'Sin conexión. Conéctate para entrar.' }, 'No connection while signing in: the alert asks to connect first.'),
];

// ---- Onboarding --------------------------------------------------------------------

const onboarding = (name, step, description, key = 'family') => entry('Onboarding', name, {
  scenario: key,
  description,
  render: () => <OnboardingScreen step={step} s={scenario(key)} />,
});

const ONBOARDING = [
  onboarding('Hi', 'hi', 'Step 1: what Relevo does (calendar, kids, carers). Saltar is there and Atrás is not.'),
  onboarding('Who', 'who', 'Step 2: the name (from the account) and who you are: parent or relative.'),
  onboarding('Days', 'days', 'Step 3, parents only: the vacation days of the year, with "Más tarde" to answer later.'),
  onboarding('How', 'how', 'Step 4: how a day is marked. The app animates a demo of days being selected; it is not drawn here.'),
  onboarding('Gcal', 'gcal', 'The last step: the optional Google Calendar link. The button says "Empezar" (the app says "Ahora no, empezar" while the link is empty) and Saltar is hidden.'),
  onboarding('Long name', 'who', 'A name of 39 characters wraps inside the field and the page.', 'longText'),
];

// ---- Calendar ------------------------------------------------------------------

const calendar = (name, key, props = {}, extra = {}) => entry('Calendar', name, {
  scenario: key,
  ...extra,
  render: () => <CalendarScreen s={extra.derive ? extra.derive(scenario(key)) : scenario(key)} {...props} />,
});

const CALENDAR = [
  calendar('Default', 'family', {}, { description: 'A family in December: both parents, the grandmother covering some days, one day still uncovered. Parents get "Marcar días" to start selecting.' }),
  calendar('Setup open', 'empty', { setupOpen: true }, { description: 'A new account: nothing set, the first-steps checklist open over an empty month.' }),
  calendar('Single parent', 'solo', {}, { description: 'One parent, one child, no partner linked: the checklist still offers "Invita a tu pareja".' }),
  calendar('Carer', 'carer', {}, { description: 'The grandmother\'s view: the month only. Carers get no checklist and no "Marcar días"; the Equipo tab counts the request waiting for her answer.' }),
  calendar('Busy', 'busy', {}, { description: 'Three kids and a month and a half uncovered: over 99 unread notifications show "99+" on the bell.' }),
  calendar('Loading', 'family', { loading: true }, { description: 'While the month loads, a skeleton month stands in for the grid (aria-busy).' }),
  calendar('All covered', 'family', {}, { derive: withoutUncovered, description: 'The family month with every uncovered day solved: no coral "sin cubrir" line left.' }),
  calendar('Notifications', 'family', { panel: 'notifications' }, { hasList: true, description: 'The bell opens the notification list in a bottom sheet.' }),
  calendar('Notifications empty', 'empty', { panel: 'notifications' }, { hasList: true, description: 'No notifications yet: the sheet shows the empty state.' }),
  calendar('Avatar menu', 'family', { panel: 'avatar' }, { description: 'The avatar opens the account menu in a bottom sheet: Mi perfil, Ajustes, Cerrar sesión.' }),
  calendar('Offline', 'family', { offline: true }, { description: 'No connection: a warning on top says changes are saved when it comes back.' }),
];

// ---- Calendar: selection bar ------------------------------------------------------

/** Vacation days still free to plan: the total less those used and those planned. */
const allowanceLeft = (s) => Math.max(0, s.me.daysTotal - s.me.daysUsed - s.me.daysPlanned);

/** A parent marking days: the SelectionBar replaces "Marcar días", the chosen days are selected in the month. */
const selection = (name, key, { selected, ...bar }, description) => entry('Calendar', `Selection: ${name}`, {
  scenario: key,
  description,
  render: () => {
    const s = scenario(key);
    return <CalendarScreen s={s} selection={{ selected, allowanceLeft: allowanceLeft(s), ...bar }} />;
  },
});

const SELECTION = [
  selection('one day', 'family', { selected: ['2026-12-21'], count: 1, rangeLabel: '21 dic' },
    'One day picked: the bar counts it, offers Vacaciones / Excedencia / Pedir cuidador and shows the days left (23 − 14 used − 6 planned = 3).'),
  selection('range', 'family', { selected: ['2026-12-15', '2026-12-16', '2026-12-17'], count: 3, rangeLabel: '15–17 dic' },
    'A three-day stretch, exactly the three days left: Guardar stays enabled.'),
  selection('ask mode', 'family', { selected: ['2026-12-31'], count: 1, rangeLabel: '31 dic', mode: 'ask', from: '2026-12-31', to: '2026-12-31' },
    'Asking for a carer: Desde / Hasta seeded from the selection and a primary "Pedir cuidador".'),
  selection('weekend only', 'family', { selected: ['2026-12-19', '2026-12-20'], count: 2, rangeLabel: '19–20 dic', weekendOnly: true },
    'A Saturday and Sunday: the bar says weekends cost no days instead of counting the allowance.'),
  selection('allowance spent', 'allowanceSpent', { selected: ['2026-12-21'], count: 1, rangeLabel: '21 dic' },
    'Every vacation day already used: a warning says none are left and Guardar is disabled until another kind is picked.'),
  selection('autonomo', 'autonomo', { selected: ['2026-12-15', '2026-12-16', '2026-12-17'], count: 3, rangeLabel: '15–17 dic', autonomo: true },
    'Self-employed: no paid allowance, so the bar shows no days left and never blocks Guardar.'),
];

// ---- Calendar: day sheet ----------------------------------------------------------

const daySheet = (name, key, date, { hasList = false, description } = {}) => entry('Calendar', `Day sheet: ${name}`, {
  scenario: key,
  hasList,
  description,
  render: () => <CalendarScreen s={scenario(key)} daySheet={date} />,
});

const DAY_SHEET = [
  daySheet('normal day', 'family', '2026-12-18', {
    description: 'Friday 18 December: both parents are off and the kids have school. The sheet lists the kids with their school status and who is off.',
  }),
  daySheet('empty day', 'empty', '2026-12-18', {
    hasList: true,
    description: 'A new account: no kids and nothing marked, so the sheet shows the empty state under the week strip.',
  }),
  daySheet('holiday', 'family', '2026-12-25', {
    description: 'Christmas Day: a public holiday, so each kid reads "Festivo".',
  }),
  daySheet('uncovered', 'family', '2026-12-31', {
    description: 'No school and nobody free: the uncovered CoverageCard leads, with "Pedir cuidador".',
  }),
  daySheet('many events', 'busy', '2026-12-30', {
    description: 'Three kids on a day with no school and nobody covering: the coverage card, the kids, then Casal, Natación and Música on the timeline.',
  }),
];

// ---- Kids ----------------------------------------------------------------------

const kids = (name, key, props = {}, { hasList = false, description } = {}) => entry('Kids', name, {
  scenario: key,
  hasList,
  description,
  render: () => <KidsScreen s={scenario(key)} {...props} />,
});

/** A copy of a scenario whose first kid has no school yet (fixtures are frozen, so this clones). */
const firstKidWithoutSchool = (s) => ({ ...s, kids: s.kids.map((k, i) => (i === 0 ? { ...k, school: null } : k)) });

const kidDetail = (name, key, props = {}, { derive, description } = {}) => entry('Kids', name, {
  scenario: key,
  description,
  render: () => {
    const s = derive ? derive(scenario(key)) : scenario(key);
    return <KidDetailScreen s={s} kidId={s.kids[0].id} onBack={() => {}} {...props} />;
  },
});

const KIDS = [
  kids('List', 'family', {}, { description: 'Lía and Teo as KidCards with their school; parents get "Añadir hijo" folded below.' }),
  kids('List adding', 'family', { adding: true }, { description: '"Añadir hijo" open: Nombre, Escuela and Guardar.' }),
  kids('No kids', 'empty', {}, { hasList: true, description: 'A new account: the empty state "Añade a tus hijos" with "Añadir hijo", the same words as the form it opens.' }),
  kids('Busy', 'busy', {}, { description: 'Three kids, two schools.' }),
  kids('Long names', 'longText', {}, { description: 'A long name and a long school: the card title ellipsizes, the school wraps.' }),
  kidDetail('Detail', 'family', {}, { description: 'Lía’s page: her head, the school with its days without class, her agenda (Inglés, Pediatra, Casal) and "Eliminar a Lía" at the foot.' }),
  kidDetail('Detail no school', 'family', {}, {
    derive: firstKidWithoutSchool,
    description: 'Lía without a school: the Escuela section offers "Subir calendario".',
  }),
  kidDetail('Detail adding event', 'family', { addingEvent: true }, { description: '"Añadir a la agenda" open: Tipo (the four types), Nombre, Qué días (L M X J V S D, each named in full for screen readers), Desde / Hasta and the times.' }),
  kidDetail('Detail carer', 'carer', {}, { description: 'The grandmother reads only: the school and the agenda, no form, no "Quitar" and no "Eliminar".' }),
];

// ---- Team ----------------------------------------------------------------------

const team = (name, key, props = {}, { derive, hasList = false, description } = {}) => entry('Team', name, {
  scenario: key,
  hasList,
  description,
  render: () => <TeamScreen s={derive ? derive(scenario(key)) : scenario(key)} {...props} />,
});

/** The family plus a request from the partner waiting for the signed-in parent (the fixtures hold only parents' own asks). */
const withAskedRequest = (s) => ({
  ...s,
  requests: [...s.requests, { id: 'r-asked', status: 'asked', title: 'Recoger a Lía a las 16:00', dates: '11 dic', people: ['Sara Ruiz'] }],
});
const withoutRequests = (s) => ({ ...s, requests: [] });

const TEAM = [
  team('Contacts', 'family', {}, { description: 'Contactos: each person with their relation and number, an outlined "WhatsApp {name}" button when they have a phone, then "Añadir contacto" and the care circle (Familia, Cuidadores).' }),
  team('Contacts empty', 'empty', {}, { hasList: true, description: 'A new account: the empty state "Añade a las personas de confianza" with "Añadir contacto". The care circle waits for the first contact.' }),
  team('Events', 'family', { tab: 'events' }, { derive: withAskedRequest, description: 'Eventos: "Pedir cuidador" over one CoverageCard per request, here with all four statuses (sin cubrir, esperando respuesta, te lo piden, cubierto).' }),
  team('Events empty', 'family', { tab: 'events' }, { derive: withoutRequests, description: 'Contacts but no requests yet: "Pedir cuidador" and the empty state "Aún no hay eventos".' }),
  team('Busy', 'busy', { tab: 'events' }, { description: 'Twelve requests, cycling through the four statuses; the tab counts the open ones.' }),
  team('Contact form', 'family', { form: 'contact' }, { description: '"Nuevo contacto" in a bottom sheet: Nombre, Quién es and the WhatsApp number.' }),
  team('Ask form', 'family', { tab: 'events', form: 'ask' }, { description: '"Pedir cuidador" in a bottom sheet: Desde, Hasta, what for, and a RadioGroup with who to ask.' }),
  team('Request sent', 'family', { tab: 'events', toast: 'Hemos avisado a Carmen López en Relevo. Te diremos lo que conteste.' }, { description: 'After asking someone with the app: the confirmation toast over the list.' }),
  team('Carer view', 'carer', {}, { description: 'The grandmother sees only the requests addressed to her, with "Puedo" / "No puedo": no tabs, no ask button, no contact list.' }),
];

// ---- Settings ------------------------------------------------------------------

const settings = (name, key, props = {}, { derive, description } = {}) => entry('Settings', name, {
  scenario: key,
  description,
  render: () => <SettingsScreen s={derive ? derive(scenario(key)) : scenario(key)} {...props} />,
});

/** A copy of a scenario with Google Calendar not linked (fixtures are frozen, so this clones). */
const withoutGoogle = (s) => ({ ...s, google: false });

const SETTINGS = [
  settings('No partner', 'solo', { open: ['family'] }, { description: 'A parent whose partner has not joined: the "Invita a tu pareja" banner, and Tu familia en Relevo open on the family code to share.' }),
  settings('Partner linked', 'family', { open: ['family'] }, { derive: withoutGoogle, description: 'The partner has joined: no banner and no code, just Sara as a family row above the other relatives.' }),
  settings('Google connected', 'family', { open: ['gcal'] }, { description: 'Google Calendar open with the link created: "Añadir a Google Calendar", "Copiar enlace" and "Cambiar enlace". The app has no connect/disconnect toggle, so there is no "Desconectar".' }),
  settings('All open', 'family', { open: ['family', 'gcal', 'prefs'] }, { description: 'The three sections open: family, Google Calendar and Preferencias (Comunidad autónoma, Municipio, Idioma, Tema).' }),
  settings('Carer', 'carer', { open: ['family', 'gcal', 'prefs'] }, { description: 'The grandmother sees the family members only: no banner, no family code, no link management (she is asked to have a parent create it) and no region fields.' }),
];

// ---- Profile -------------------------------------------------------------------

const profile = (name, key, props = {}, { description } = {}) => entry('Profile', name, {
  scenario: key,
  description,
  render: () => <ProfileScreen s={scenario(key)} onBack={() => {}} {...props} />,
});

const PROFILE = [
  profile('Me', 'family', {}, { description: 'Perfil: the head with avatar, name and relation, then Tu nombre, Días de vacaciones and Empleo, Cerrar sesión and the danger "Eliminar mi cuenta".' }),
  profile('Me autonomo', 'autonomo', {}, { description: 'The self-employed have no vacation allowance, so "Días de vacaciones" is not asked.' }),
  profile('Plan', 'family', { tab: 'plan' }, { description: 'Plan: the allowance summary, the year with every marked day and an outlined "Vaciar mis días marcados".' }),
  profile('Plan allowance spent', 'allowanceSpent', { tab: 'plan' }, { description: 'Every holiday day used: the summary says "0 días libres de 23" and a warning label "Sin días".' }),
  profile('Plan autonomo', 'autonomo', { tab: 'plan' }, { description: 'The self-employed get an info alert in place of the allowance count.' }),
  profile('Schedule', 'family', { tab: 'sched' }, { description: 'Horario: the seven weekdays with their hours or "Libre".' }),
  profile('Schedule empty', 'empty', { tab: 'sched' }, { description: 'No schedule yet: the empty state with "Añadir horario" (Relevo assumes Monday to Friday, 9:00 to 17:00).' }),
  profile('Delete dialog', 'family', { deleting: true }, { description: '"¿Eliminar tu cuenta?" as a dialog: what is lost, "Cancelar" and the danger "Eliminar definitivamente". The app’s dialog has a close icon; the DS Dialog has none.' }),
  profile('Delete error', 'family', { deleting: true, deleteError: true }, { description: 'The deletion failed: the connection message sits inside the dialog as an alert.' }),
  profile('Share code', 'solo', { sharing: true }, { description: 'The family code in a bottom sheet, with Compartir and Copiar código.' }),
];

/** Every screen entry, area by area. */
export const ENTRIES = [...SPLASH, ...GATE, ...ONBOARDING, ...CALENDAR, ...SELECTION, ...DAY_SHEET, ...KIDS, ...TEAM, ...SETTINGS, ...PROFILE];

/** The entries of one area, in order. */
export const byArea = (area) => ENTRIES.filter((e) => e.area === area);

/** The story for one entry: its render, plus its description as the story docs. */
export const storyOf = (area, name) => {
  const e = ENTRIES.find((x) => x.area === area && x.name === name);
  if (!e) throw new Error(`No screen entry ${area}/${name}`);
  return {
    name: e.name,
    render: e.render,
    parameters: e.description ? { docs: { description: { story: e.description } } } : undefined,
  };
};
