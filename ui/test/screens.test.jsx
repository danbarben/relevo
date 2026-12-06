import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { render, screen, within, fireEvent, cleanup } from '@testing-library/react';
import { ScreenShell, CalendarScreen, DaySheet, TeamScreen, SettingsScreen, ProfileScreen, GateScreen, KidCard, eventDetail, eventsOn } from '../src/index.js';
import { ENTRIES, AREAS, byArea } from '../src/stories/screens/registry.jsx';
import { scenario } from '../src/stories/screens/fixtures.js';
import { expectAccessible } from './a11y.js';

const entry = (id) => ENTRIES.find((e) => e.id === id);

test('the registry lists areas in order and every entry has a unique id', () => {
  expect(AREAS).toEqual(['Splash', 'Gate', 'Onboarding', 'Calendar', 'Kids', 'Team', 'Settings', 'Profile']);
  const ids = ENTRIES.map((e) => e.id);
  expect(new Set(ids).size).toBe(ids.length);
  ENTRIES.forEach((e) => expect(AREAS).toContain(e.area));
  expect(byArea('Calendar').map((e) => e.name)).toEqual([
    'Default', 'Setup open', 'Single parent', 'Carer', 'Busy', 'Loading', 'All covered',
    'Notifications', 'Notifications empty', 'Avatar menu', 'Offline',
    'Selection: one day', 'Selection: range', 'Selection: ask mode', 'Selection: weekend only',
    'Selection: allowance spent', 'Selection: autonomo',
    'Day sheet: normal day', 'Day sheet: empty day', 'Day sheet: holiday', 'Day sheet: uncovered', 'Day sheet: many events',
  ]);
  expect(entry('calendar-default')).toBeTruthy();
});

test.each(ENTRIES.map((e) => [e.id, e]))('%s renders and passes axe', async (_id, e) => {
  const { container } = render(e.render());
  expect(container.firstChild).toBeTruthy();
  await expectAccessible(container);
});

test('Calendar/Carer has no "Marcar días" and no setup checklist', () => {
  const { container } = render(entry('calendar-carer').render());
  expect(screen.queryByRole('button', { name: 'Marcar días' })).toBeNull();
  expect(container.querySelector('.rl-setup')).toBeNull();
});

test('a carer gets no selection bar even when one is passed', () => {
  const { container } = render(<CalendarScreen s={scenario('carer')} selection={{ count: 2, rangeLabel: '7–8 dic' }} />);
  expect(container.querySelector('.rl-selbar')).toBeNull();
});

test('Calendar/Default offers parents "Marcar días"', () => {
  render(entry('calendar-default').render());
  expect(screen.getByRole('button', { name: 'Marcar días' })).toBeTruthy();
});

test('Calendar/Setup open shows the open checklist', () => {
  const { container } = render(entry('calendar-setup-open').render());
  expect(container.querySelector('.rl-setup.is-open')).toBeTruthy();
});

test('Calendar/Busy bell badge reads "99+"', () => {
  const { container } = render(entry('calendar-busy').render());
  expect(container.querySelector('.rl-appbar .rl-badge__count').textContent).toBe('99+');
  expect(screen.getByRole('button', { name: 'Notificaciones' })).toBeTruthy();
});

test('the team tab badge counts requests waiting for an answer', () => {
  render(<ScreenShell s={scenario('busy')} tab="calendar" title="Calendario"><p>x</p></ScreenShell>);
  expect(screen.getByRole('button', { name: /Equipo, 3 nuevos/ })).toBeTruthy();
});

test('every empty-scenario entry with a list shows an EmptyState', () => {
  const lists = ENTRIES.filter((e) => e.scenario === 'empty' && e.hasList);
  expect(lists.length).toBeGreaterThan(0);
  lists.forEach((e) => {
    const { container, unmount } = render(e.render());
    expect(container.querySelector('.rl-empty')).toBeTruthy();
    unmount();
  });
});

test('a shell with keyboardOpen has no "Secciones" navigation', () => {
  render(<ScreenShell s={scenario('family')} tab="calendar" title="Calendario" keyboardOpen><p>x</p></ScreenShell>);
  expect(screen.queryByRole('navigation', { name: 'Secciones' })).toBeNull();
});

test('a shell shows the nav, back button and current tab', () => {
  render(<ScreenShell s={scenario('family')} tab="kids" title="Lía" onBack={() => {}}><p>x</p></ScreenShell>);
  expect(screen.getByRole('navigation', { name: 'Secciones' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Atrás' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Niños' }).getAttribute('aria-current')).toBe('page');
  expect(screen.getByRole('heading', { level: 1, name: 'Lía' })).toBeTruthy();
});

test('Calendar/Offline warns "Sin conexión"', () => {
  render(entry('calendar-offline').render());
  expect(screen.getByRole('alert').textContent).toContain('Sin conexión: se guardará al volver.');
});

test('Calendar/Loading shows skeletons instead of the day buttons', () => {
  const { container } = render(entry('calendar-loading').render());
  expect(container.querySelector('.rl-day')).toBeNull();
  expect(container.querySelector('section[aria-busy="true"]')).toBeTruthy();
  expect(container.querySelectorAll('.rl-skeleton').length).toBeGreaterThan(0);
});

test('Calendar/All covered has no uncovered day', () => {
  const { container } = render(entry('calendar-all-covered').render());
  expect(container.querySelector('.rl-month__grid')).toBeTruthy();
  expect(container.querySelector('.rl-month__grid .rl-line--uncovered')).toBeNull();
});

test('Calendar/Avatar menu opens the account menu', () => {
  render(entry('calendar-avatar-menu').render());
  expect(screen.getByRole('menuitem', { name: 'Cerrar sesión' })).toBeTruthy();
});

test('screens compose DS components only: no style= and no CSS imports', () => {
  const dir = resolve(process.cwd(), 'src/screens');
  const files = readdirSync(dir, { recursive: true }).map(String).filter((f) => /\.jsx?$/.test(f));
  expect(files.length).toBeGreaterThan(0);
  files.forEach((f) => {
    const src = readFileSync(join(dir, f), 'utf8');
    expect(src, f).not.toMatch(/\bstyle\s*=/);
    expect(src, f).not.toMatch(/(import\s+|from\s+|require\(\s*)['"][^'"]+\.css['"]/);
  });
});

const legend = (container) => [...container.querySelectorAll('.rl-legend li')].map((li) => li.textContent);

test('Calendar/Busy legend names the partner Daniel', () => {
  const { container } = render(entry('calendar-busy').render());
  expect(legend(container)).toContain('Daniel');
  expect(legend(container)).not.toContain('Sara');
});

test('Calendar/Carer legend names both parents from her contacts, never "Tú"', () => {
  const { container } = render(entry('calendar-carer').render());
  const items = legend(container);
  expect(items).not.toContain('Tú');
  // Her contacts are Daniel (Padre) and Sara (Madre): Sara is the real mother here, not the default label.
  expect(items).toEqual(expect.arrayContaining(['Daniel', 'Sara']));
  expect(screen.queryAllByRole('button', { name: /tus vacaciones/ })).toHaveLength(0);
});

test('Calendar/Single parent legend has no partner line', () => {
  const { container } = render(entry('calendar-single-parent').render());
  expect(container.querySelector('.rl-legend .rl-line--partner')).toBeNull();
  expect(legend(container)).toContain('Tú');
});

// ---- Selection and Day sheet -----------------------------------------------------

test('Selection/Allowance spent has a disabled "Guardar"', () => {
  const { container } = render(entry('calendar-selection-allowance-spent').render());
  expect(container.querySelector('.rl-selbar')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Guardar' }).disabled).toBe(true);
  expect(screen.queryByRole('button', { name: 'Marcar días' })).toBeNull();
});

test('Selection/Range shows its count and range, and the selected days in the month', () => {
  const { container } = render(entry('calendar-selection-range').render());
  expect(container.querySelector('.rl-selbar__title').textContent).toBe('3 días · 15–17 dic');
  expect(screen.getByRole('button', { name: 'Guardar' }).disabled).toBe(false);
});

test('Selection/Ask mode asks for dates; Weekend only costs no days; Autonomo hides the allowance', () => {
  const ask = render(entry('calendar-selection-ask-mode').render());
  expect(screen.getByRole('button', { name: 'Pedir cuidador' })).toBeTruthy();
  ask.unmount();
  const wk = render(entry('calendar-selection-weekend-only').render());
  expect(wk.container.textContent).toContain('Los fines de semana no gastan días');
  wk.unmount();
  const au = render(entry('calendar-selection-autonomo').render());
  expect(au.container.textContent).not.toMatch(/Te queda/);
});

test('Day sheet/Uncovered shows the uncovered CoverageCard with "Pedir cuidador"', () => {
  const { container } = render(entry('calendar-day-sheet-uncovered').render());
  const card = container.querySelector('.rl-dsheet__allday .rl-cover--uncovered');
  expect(card).toBeTruthy();
  expect(card.textContent).toContain('Sin cubrir');
  expect(within(card).getByRole('button', { name: 'Pedir cuidador' })).toBeTruthy();
});

test('Day sheet/Normal day lists who is off and the kids', () => {
  render(entry('calendar-day-sheet-normal-day').render());
  const sheet = screen.getByRole('dialog', { name: 'Viernes 18 de diciembre' });
  expect(sheet.textContent).toContain('Tú');
  expect(sheet.textContent).toContain('Sara');
  expect(sheet.textContent).toContain('Lía');
  expect(sheet.textContent).toContain('Teo');
});

test('Day sheet/Holiday says "Festivo"; Many events lists the kids\' timed events', () => {
  const hol = render(entry('calendar-day-sheet-holiday').render());
  expect(hol.container.querySelector('.rl-dsheet__allday').textContent).toContain('Festivo');
  hol.unmount();
  const busy = render(entry('calendar-day-sheet-many-events').render());
  expect(busy.container.querySelectorAll('.rl-tl__item').length).toBeGreaterThanOrEqual(2);
});

test('a carer\'s day sheet names the parents, never "tus vacaciones"', () => {
  const { container } = render(<CalendarScreen s={scenario('carer')} daySheet="2026-12-18" />);
  const strip = container.querySelector('.rl-wstrip');
  expect(strip.textContent).not.toContain('tus vacaciones');
  expect(strip.textContent).toContain('vacaciones de Daniel');
  expect(screen.getByRole('dialog').textContent).not.toContain('Pedir cuidador');
});

test('DaySheet passes labels.me / labels.partner to the week strip, and keeps "tus vacaciones" without them', () => {
  const days = { '2026-12-18': { me: true, partner: true } };
  const named = render(<DaySheet inline date="2026-12-18" days={days} labels={{ me: 'Ana', partner: 'Luis' }} />);
  expect(named.container.querySelector('.rl-wstrip').textContent).toContain('vacaciones de Ana, vacaciones de Luis');
  named.unmount();
  const own = render(<DaySheet inline date="2026-12-18" days={days} />);
  expect(own.container.querySelector('.rl-wstrip').textContent).toContain('tus vacaciones');
});

// ---- Kids ------------------------------------------------------------------------

test('the Kids area lists its entries in order', () => {
  expect(byArea('Kids').map((e) => e.name)).toEqual([
    'List', 'List adding', 'No kids', 'Busy', 'Long names',
    'Detail', 'Detail no school', 'Detail adding event', 'Detail carer',
  ]);
});

test('Kids/List shows a KidCard per kid under "Hijos"', () => {
  const { container } = render(entry('kids-list').render());
  expect(container.querySelectorAll('.rl-kidcard')).toHaveLength(2);
  expect(screen.getByRole('heading', { level: 1, name: 'Niños' })).toBeTruthy();
  expect(screen.getByRole('heading', { level: 2, name: 'Hijos' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Añadir hijo' }).getAttribute('aria-expanded')).toBe('false');
});

test('Kids/List adding opens the form with Nombre, Escuela and Guardar', () => {
  render(entry('kids-list-adding').render());
  expect(screen.getByRole('button', { name: 'Añadir hijo' }).getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByLabelText('Nombre')).toBeTruthy();
  expect(screen.getByLabelText('Escuela')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Guardar' })).toBeTruthy();
});

test('Kids/No kids shows the empty state "Añade a tus hijos" with its action', () => {
  const { container } = render(entry('kids-no-kids').render());
  expect(container.querySelector('.rl-empty')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Añade a tus hijos' })).toBeTruthy();
  expect(container.querySelector('.rl-empty button')).toBeTruthy();
  expect(container.querySelector('.rl-kidcard')).toBeNull();
});

test('Kids/Busy shows three kids', () => {
  const { container } = render(entry('kids-busy').render());
  expect(container.querySelectorAll('.rl-kidcard')).toHaveLength(3);
});

test('Kids/Detail shows the kid, the school, the agenda and "Eliminar a Lía" for parents', () => {
  render(entry('kids-detail').render());
  expect(screen.getByRole('heading', { level: 1, name: 'Lía' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Atrás' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Escuela' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Agenda' })).toBeTruthy();
  expect(screen.getByText('Inglés')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Eliminar a Lía' }).className).toContain('rl-btn--danger');
});

test('Kids/Detail no school offers "Subir calendario"', () => {
  const { container } = render(entry('kids-detail-no-school').render());
  expect(container.querySelector('.rl-empty').textContent).toContain('Sin calendario escolar');
  expect(screen.getByRole('button', { name: 'Subir calendario' })).toBeTruthy();
});

test('Kids/Detail adding event: the form has the 4 types and a multiple weekday picker', () => {
  render(entry('kids-detail-adding-event').render());
  const type = screen.getByLabelText('Tipo');
  expect([...type.querySelectorAll('option')].map((o) => o.textContent))
    .toEqual(['Extraescolar', 'Casal', 'Enfermo/a', 'Cita médica']);
  const days = screen.getByRole('group', { name: 'Qué días' });
  const dayButtons = within(days).getAllByRole('button');
  expect(dayButtons.map((b) => b.textContent)).toEqual(['L', 'M', 'X', 'J', 'V', 'S', 'D']);
  expect(dayButtons.map((b) => b.getAttribute('aria-label')))
    .toEqual(['Lunes', 'Martes', 'Miércoles (X)', 'Jueves', 'Viernes', 'Sábado', 'Domingo']);
  // WCAG 2.5.3 Label in Name: each accessible name contains the letter shown.
  dayButtons.forEach((b) => expect(b.getAttribute('aria-label').toLowerCase()).toContain(b.textContent.toLowerCase()));
  expect(screen.getByLabelText('Desde')).toBeTruthy();
  expect(screen.getByLabelText('Hasta')).toBeTruthy();
  expect(screen.getByLabelText('Hora de inicio')).toBeTruthy();
  expect(screen.getByLabelText('Hora de fin')).toBeTruthy();
});

test('Kids/Detail carer is read-only: no "Eliminar", no add-event form, no delete', () => {
  render(entry('kids-detail-carer').render());
  expect(screen.queryByRole('button', { name: /Eliminar/ })).toBeNull();
  expect(screen.queryByRole('button', { name: /Añadir a la agenda/ })).toBeNull();
  expect(screen.queryByRole('button', { name: /Quitar/ })).toBeNull();
  expect(screen.getByText('Inglés')).toBeTruthy();
});

test('Kids/No kids uses the same "Añadir hijo" for the empty-state action', () => {
  render(entry('kids-no-kids').render());
  expect(screen.getByRole('button', { name: 'Añadir hijo' })).toBeTruthy();
});

test('eventDetail copes with an event without weekdays', () => {
  expect(eventDetail({ type: 'extra', from: '2026-12-01', to: '2026-12-01', times: null })).toBe('Extraescolar · 1 dic');
});

test('eventsOn copes with an event without weekdays', () => {
  const kid = { id: 'k', name: 'K', school: null, photo: null, events: [{ id: 'e', type: 'sick', label: 'Fiebre', from: '2026-12-01', to: '2026-12-03', times: null }] };
  expect(eventsOn({ ...scenario('family'), kids: [kid] }, '2026-12-02')).toEqual([]);
});

// ---- Team ------------------------------------------------------------------------

test('the Team area lists its entries in order', () => {
  expect(byArea('Team').map((e) => e.name)).toEqual([
    'Contacts', 'Contacts empty', 'Events', 'Events empty', 'Busy',
    'Contact form', 'Ask form', 'Request sent', 'Carer view',
  ]);
});

test('Team/Events (family) renders the 4 distinct CoverageCard statuses', () => {
  const { container } = render(entry('team-events').render());
  const cards = [...container.querySelectorAll('.rl-cover')];
  const statuses = new Set(cards.map((c) => [...c.classList].find((k) => k.startsWith('rl-cover--'))));
  expect([...statuses].sort()).toEqual(['rl-cover--asked', 'rl-cover--asking', 'rl-cover--covered', 'rl-cover--uncovered']);
  expect(screen.getByRole('heading', { level: 1, name: 'Equipo' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Pedir cuidador' })).toBeTruthy();
  expect(screen.getByRole('tab', { name: /Eventos/ }).getAttribute('aria-selected')).toBe('true');
});

test('Team/Contacts lists the contacts, a WhatsApp button per phone, and the care circle', () => {
  const { container } = render(entry('team-contacts').render());
  expect(screen.getByRole('tab', { name: /Contactos/ }).getAttribute('aria-selected')).toBe('true');
  expect(screen.getByRole('button', { name: 'WhatsApp Carmen López' }).className).toContain('rl-iconbtn--outlined');
  expect(container.querySelector('.rl-circle')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Cuidadores' })).toBeTruthy();
});

test('a contact without a phone has no WhatsApp button', () => {
  const s = { ...scenario('longText') };
  render(<TeamScreen s={s} />);
  expect(screen.getByRole('button', { name: 'WhatsApp María de los Remedios Fernández de la Fuente' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'WhatsApp Ana Belén Martínez-Echevarría' })).toBeNull();
});

test('Team/Contacts empty shows the empty state', () => {
  const { container } = render(entry('team-contacts-empty').render());
  expect(container.querySelector('.rl-empty')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Añadir contacto' })).toBeTruthy();
});

test('Team/Busy shows twelve requests', () => {
  const { container } = render(entry('team-busy').render());
  expect(container.querySelectorAll('.rl-cover')).toHaveLength(12);
});

test('Team/Contact form opens a sheet with name, relation and phone', () => {
  render(entry('team-contact-form').render());
  const sheet = screen.getByRole('dialog', { name: 'Nuevo contacto' });
  expect(within(sheet).getByLabelText('Nombre')).toBeTruthy();
  expect(within(sheet).getByLabelText('Quién es')).toBeTruthy();
  expect(within(sheet).getByLabelText('Número de WhatsApp (con prefijo)')).toBeTruthy();
});

test('Team/Ask form opens a sheet with dates and a carer RadioGroup', () => {
  render(entry('team-ask-form').render());
  const sheet = screen.getByRole('dialog', { name: 'Pedir cuidador' });
  expect(within(sheet).getByLabelText('Desde')).toBeTruthy();
  expect(within(sheet).getByLabelText('Hasta')).toBeTruthy();
  expect(within(sheet).getAllByRole('radio').length).toBeGreaterThan(1);
});

test('Team/Request sent shows the toast', () => {
  render(entry('team-request-sent').render());
  expect(screen.getByText(/Hemos avisado a Carmen López en Relevo/)).toBeTruthy();
});

test('Team/Carer view: answers to the asked request, no tabs, no ask button, no contact add', () => {
  render(entry('team-carer-view').render());
  expect(screen.getByRole('button', { name: 'Puedo' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'No puedo' })).toBeTruthy();
  expect(screen.queryByRole('tablist')).toBeNull();
  expect(screen.queryByRole('button', { name: 'Pedir cuidador' })).toBeNull();
  expect(screen.queryByRole('button', { name: 'Añadir contacto' })).toBeNull();
});

// ---- Settings ----------------------------------------------------------------------

test('the Settings area lists its entries in order', () => {
  expect(byArea('Settings').map((e) => e.name)).toEqual([
    'No partner', 'Partner linked', 'Google connected', 'All open', 'Carer',
  ]);
});

test('Settings/No partner invites the partner and shows the family code', () => {
  const { container } = render(entry('settings-no-partner').render());
  expect(screen.getByRole('heading', { level: 1, name: 'Ajustes' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Invita a tu pareja' })).toBeTruthy();
  expect(container.querySelector('.rl-invite')).toBeTruthy();
});

test('Settings with a linked partner has no "Invita a tu pareja" and lists the partner', () => {
  const { container } = render(entry('settings-partner-linked').render());
  expect(screen.queryByText('Invita a tu pareja')).toBeNull();
  expect(container.querySelector('.rl-invite')).toBeNull();
  expect(screen.getByText('Sara Ruiz')).toBeTruthy();
});

test('Settings/Google connected shows the connected calendar, not the create button', () => {
  render(entry('settings-google-connected').render());
  expect(screen.getByText('Enlace creado.')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Copiar enlace' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Crear enlace' })).toBeNull();
});

test('Settings without Google offers "Crear enlace"', () => {
  render(<SettingsScreen s={{ ...scenario('solo') }} open={['gcal']} />);
  expect(screen.getByRole('button', { name: 'Crear enlace' })).toBeTruthy();
});

test('Settings/All open shows the three sections with their fields', () => {
  render(entry('settings-all-open').render());
  ['Tu familia en Relevo', 'Google Calendar', 'Preferencias'].forEach((n) => {
    expect(screen.getByRole('button', { name: n }).getAttribute('aria-expanded')).toBe('true');
  });
  expect(screen.getByLabelText('Comunidad autónoma')).toBeTruthy();
  expect(screen.getByLabelText('Municipio')).toBeTruthy();
  expect(screen.getByLabelText('Idioma').querySelectorAll('option')).toHaveLength(3);
  const theme = [...screen.getByLabelText('Tema').querySelectorAll('option')].map((o) => o.textContent);
  expect(theme).toEqual(['Automático', 'Claro', 'Oscuro']);
});

test('Settings/Carer lists the family but has no InviteCode, banner or partner management', () => {
  const { container } = render(entry('settings-carer').render());
  expect(container.querySelector('.rl-invite')).toBeNull();
  expect(screen.queryByText('Invita a tu pareja')).toBeNull();
  expect(screen.queryByRole('button', { name: 'Crear enlace' })).toBeNull();
  expect(screen.getByText('Daniel Martín')).toBeTruthy();
  expect(screen.getByText('Sara Ruiz')).toBeTruthy();
  expect(screen.queryByLabelText('Comunidad autónoma')).toBeNull();
});

// ---- Profile -----------------------------------------------------------------------

test('the Profile area lists its entries in order', () => {
  expect(byArea('Profile').map((e) => e.name)).toEqual([
    'Me', 'Me autonomo', 'Plan', 'Plan allowance spent', 'Plan autonomo', 'Schedule', 'Schedule empty',
    'Delete dialog', 'Delete error', 'Share code',
  ]);
});

test('Profile/Me has the name, days and job fields, logout and delete', () => {
  render(entry('profile-me').render());
  expect(screen.getByRole('heading', { level: 1, name: 'Perfil' })).toBeTruthy();
  expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['Perfil', 'Plan', 'Horario']);
  expect(screen.getByLabelText('Tu nombre').value).toBe('Daniel Martín');
  expect(screen.getByLabelText('Días de vacaciones').value).toBe('23');
  expect(screen.getByLabelText('Empleo')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Cerrar sesión' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Eliminar mi cuenta' }).className).toContain('rl-btn--danger');
});

test('Profile/Me autonomo has no field labelled "Días de vacaciones"', () => {
  render(entry('profile-me-autonomo').render());
  expect(screen.queryByLabelText('Días de vacaciones')).toBeNull();
  expect(screen.getByLabelText('Empleo').value).toBe('autonomo');
});

test('a carer profile has no days field, no plan tab and no job select', () => {
  render(<ProfileScreen s={scenario('carer')} />);
  expect(screen.queryByLabelText('Días de vacaciones')).toBeNull();
  expect(screen.queryByLabelText('Empleo')).toBeNull();
  expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['Perfil', 'Horario']);
});

test('a carer never gets the invite sheet, and tab="plan" falls back to Perfil', () => {
  render(<ProfileScreen s={scenario('carer')} tab="plan" sharing />);
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.getByRole('tab', { name: 'Perfil', selected: true })).toBeTruthy();
});

test('the avatar button names its initials and opens a dialog', () => {
  render(<ScreenShell s={scenario('family')} tab="calendar" title="Calendario"><p>x</p></ScreenShell>);
  const b = screen.getByRole('button', { name: /^Mi cuenta: / });
  expect(b.getAttribute('aria-haspopup')).toBe('dialog');
  expect(b.textContent.trim().toUpperCase()).toBe(b.getAttribute('aria-label').split(': ')[1]);
});

test('Kids/Detail event remove buttons have unique names', () => {
  render(entry('kids-detail').render());
  const names = screen.getAllByRole('button', { name: /^Quitar de la agenda: / }).map((b) => b.getAttribute('aria-label'));
  expect(names.length).toBeGreaterThan(1);
  expect(new Set(names).size).toBe(names.length);
});

test('a KidCard is not a toggle button', () => {
  render(<KidCard name="Lía" onClick={() => {}} />);
  expect(screen.getByRole('button', { name: 'Lía' }).hasAttribute('aria-pressed')).toBe(false);
});

test('Profile/Plan summarises the allowance, shows the year and offers to clear the days', () => {
  const { container } = render(entry('profile-plan').render());
  expect(screen.getByRole('tab', { name: 'Plan' }).getAttribute('aria-selected')).toBe('true');
  expect(screen.getByText('3 días libres de 23')).toBeTruthy();
  expect(container.querySelector('.rl-year')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Vaciar mis días marcados' }).className).toContain('rl-btn--secondary');
});

test('Profile/Plan allowance spent warns "Sin días"', () => {
  render(entry('profile-plan-allowance-spent').render());
  expect(screen.getByText('Sin días')).toBeTruthy();
});

test('Profile/Plan autonomo shows the autonomo alert instead of a count', () => {
  const { container } = render(entry('profile-plan-autonomo').render());
  expect(screen.getByText('Como autónomo no tienes días de vacaciones que contar')).toBeTruthy();
  expect(container.querySelector('.rl-allowance__legend')).toBeNull();
});

test('Profile/Schedule lists the week and the empty one offers to add a schedule', () => {
  const { container } = render(entry('profile-schedule').render());
  expect(container.querySelector('.rl-week')).toBeTruthy();
  expect(screen.getByRole('tab', { name: 'Horario' }).getAttribute('aria-selected')).toBe('true');
  const empty = render(entry('profile-schedule-empty').render());
  expect(empty.container.querySelector('.rl-empty')).toBeTruthy();
  expect(within(empty.container).getByRole('button', { name: 'Añadir horario' })).toBeTruthy();
});

test('Profile/Delete dialog is a dialog with Cancelar and a danger "Eliminar definitivamente"', () => {
  render(entry('profile-delete-dialog').render());
  const dlg = screen.getByRole('dialog', { name: '¿Eliminar tu cuenta?' });
  expect(within(dlg).getByRole('button', { name: 'Cancelar' })).toBeTruthy();
  expect(within(dlg).getByRole('button', { name: 'Eliminar definitivamente' }).className).toContain('rl-btn--danger');
  expect(within(dlg).queryByRole('alert')).toBeNull();
});

test('Profile/Delete error shows the error inside the dialog', () => {
  render(entry('profile-delete-error').render());
  const dlg = screen.getByRole('dialog', { name: '¿Eliminar tu cuenta?' });
  expect(within(dlg).getByRole('alert').textContent).toContain('No se ha podido eliminar la cuenta');
});

test('Profile/Share code opens a sheet holding the family code', () => {
  render(entry('profile-share-code').render());
  const sheet = screen.getByRole('dialog', { name: 'Compartir con tu pareja' });
  expect(within(sheet).getByRole('img', { name: 'R L V - 3 T 8 M' })).toBeTruthy();
});

test('the Profile tab prop picks the first tab and the back button calls onBack', () => {
  const onBack = vi.fn();
  render(<ProfileScreen s={scenario('family')} tab="sched" onBack={onBack} />);
  expect(screen.getByRole('tab', { name: 'Horario' }).getAttribute('aria-selected')).toBe('true');
  fireEvent.click(screen.getByRole('button', { name: 'Atrás' }));
  expect(onBack).toHaveBeenCalled();
});

// ---- Splash, Gate, Onboarding ----------------------------------------------------------

test('Splash entries: the animated one and the static one', () => {
  expect(byArea('Splash').map((e) => e.name)).toEqual(['Splash', 'Splash static']);
  const a = render(entry('splash-splash').render());
  expect(a.container.querySelector('.rl-splash--animated')).toBeTruthy();
  const b = render(entry('splash-splash-static').render());
  expect(b.container.querySelector('.rl-splash:not(.rl-splash--animated)')).toBeTruthy();
});

test('Gate lists the seven kinds and the four states, with no bottom nav', () => {
  expect(byArea('Gate').map((e) => e.name)).toEqual([
    'Welcome', 'Login', 'Signup', 'Check', 'Forgot', 'Forgot sent', 'Reset',
    'Wrong password', 'Field errors', 'Loading', 'Offline',
  ]);
  const { container } = render(entry('gate-login').render());
  expect(container.querySelector('nav')).toBeNull();
  expect(screen.getByRole('heading', { level: 1, name: 'Entra en Relevo' })).toBeTruthy();
});

test('Gate/Wrong password and Offline show the error as an alert', () => {
  render(entry('gate-wrong-password').render());
  expect(screen.getByRole('alert').textContent).toContain('Email o contraseña incorrectos.');
  cleanup();
  render(entry('gate-offline').render());
  expect(screen.getByRole('alert').textContent).toContain('Sin conexión. Conéctate para entrar.');
});

test('Gate/Field errors marks the inputs invalid with visible text', () => {
  render(entry('gate-field-errors').render());
  const email = screen.getByLabelText('Email');
  expect(email.getAttribute('aria-invalid')).toBe('true');
  expect(screen.getByText('Escribe tu email.')).toBeTruthy();
  expect(screen.getByLabelText('Contraseña').getAttribute('aria-invalid')).toBe('true');
});

test('Gate/Loading disables the primary button', () => {
  render(entry('gate-loading').render());
  const btn = screen.getByRole("button", { name: /Entrando/ });
  expect(btn.disabled).toBe(true);
  expect(btn.className).toContain('rl-btn--primary');
});

test('every Gate kind has one h1 and its primary action', () => {
  const primary = { welcome: 'Crear cuenta con email', login: 'Entrar', signup: 'Crear cuenta', check: 'Ya lo he confirmado', forgot: 'Enviar enlace', forgotSent: 'Volver a entrar', reset: 'Guardar y entrar' };
  Object.entries(primary).forEach(([kind, label]) => {
    const { unmount } = render(<GateScreen kind={kind} />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('button', { name: label }).className).toContain('rl-btn--primary');
    unmount();
  });
});

test('Onboarding steps and the first one has Saltar but no Atrás', () => {
  expect(byArea('Onboarding').map((e) => e.name)).toEqual(['Hi', 'Who', 'Days', 'How', 'Gcal', 'Long name']);
  render(entry('onboarding-hi').render());
  expect(screen.getByRole('button', { name: 'Saltar' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Atrás' })).toBeNull();
  expect(screen.getByRole('heading', { level: 1, name: 'Bienvenido a Relevo' })).toBeTruthy();
});

test('Onboarding last step says Empezar and has no Saltar; Long name shows the long name', () => {
  render(entry('onboarding-gcal').render());
  expect(screen.getByRole('button', { name: 'Empezar' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Saltar' })).toBeNull();
  cleanup();
  render(entry('onboarding-long-name').render());
  expect(screen.getByLabelText('Tu nombre').value).toBe('Francisco Javier Fernández de la Fuente');
});
