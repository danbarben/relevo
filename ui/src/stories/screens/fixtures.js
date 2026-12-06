// Screen fixtures: one family per scenario, all seen on Saturday 5 December 2026.
// Screens stories read a scenario with `scenario(key)`; every scenario has the
// same top-level shape, so a screen never has to guard against missing keys.
// Copy is Spanish (from the `es` block of relevo/app/i18n.js where it exists).
// Contacts' `person` uses the Avatar vocabulary directly: `me` (the signed-in
// user), `partner`, `person3`, `person4` (one colour per carer where possible),
// `neutral` (no account or no colour left). The data is deep-frozen: stories
// must copy before changing anything.
import { DECEMBER } from '../data.js';

/** The app's four tabs; they live with the screens and are re-exported here for stories and tests. */
export { APP_NAV } from '../../screens/nav.js';

/** Freezes an object and everything inside it (shared objects are frozen once). */
const deepFreeze = (value) => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    Object.values(value).forEach(deepFreeze);
  }
  return value;
};

const TODAY = '2026-12-05';
const MONTH = { year: 2026, month: 11 }; // month is 0-based: 11 is December

const iso = (y, m, day) => `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
const isWeekend = (y, m, day) => [0, 6].includes(new Date(y, m - 1, day).getDay());

/** Monday to Friday, 9:00 to 17:00 (the app's default when no schedule is set). */
const OFFICE = [1, 2, 3, 4, 5].map((weekday) => ({ weekday, from: '09:00', to: '17:00', off: false }))
  .concat([6, 7].map((weekday) => ({ weekday, from: null, to: null, off: true })));

const SETUP_DONE = { kids: true, partner: true, contacts: true, days: true };
const SETUP_NONE = { kids: false, partner: false, contacts: false, days: false };

// ---- family: two parents, two kids, the grandmother covers some days ----------

const LIA = {
  id: 'lia', name: 'Lía', school: 'Escola Els Pinetons', photo: null,
  events: [
    { id: 'lia-ingles', type: 'extra', label: 'Inglés', from: '2026-09-15', to: '2027-06-18', weekdays: [2, 4], times: ['16:30', '17:30'] },
    { id: 'lia-casal', type: 'casal', label: 'Casal de Navidad', from: '2026-12-28', to: '2026-12-30', weekdays: [1, 2, 3], times: ['09:00', '13:00'] },
    { id: 'lia-pediatra', type: 'med', label: 'Pediatra', from: '2026-12-10', to: '2026-12-10', weekdays: [4], times: ['10:15', '10:45'] },
  ],
};
const TEO = {
  id: 'teo', name: 'Teo', school: 'Escola Els Pinetons', photo: null,
  events: [
    { id: 'teo-natacion', type: 'extra', label: 'Natación', from: '2026-09-14', to: '2027-06-18', weekdays: [1, 3], times: ['17:00', '18:00'] },
    { id: 'teo-fiebre', type: 'sick', label: 'Fiebre', from: '2026-12-02', to: '2026-12-03', weekdays: [3, 4], times: null },
  ],
};

const FAMILY_CONTACTS = [
  { id: 'c-carmen', name: 'Carmen López', relation: 'Abuela', phone: '+34 612 345 678', person: 'person3' },
  { id: 'c-jordi', name: 'Jordi Puig', relation: 'Tío', phone: '+34 655 210 984', person: 'person4' },
  { id: 'c-aitana', name: 'Aitana Serra', relation: 'Canguro', phone: '+34 690 112 233', person: 'neutral' },
  { id: 'c-sara', name: 'Sara Ruiz', relation: 'Madre', phone: '+34 611 908 776', person: 'partner' },
  { id: 'c-you', name: 'Daniel Martín', relation: 'Padre', phone: '+34 622 450 318', person: 'me' },
];

const FAMILY_REQUESTS = [
  { id: 'r-31', status: 'uncovered', title: 'Cuidar a Lía y Teo', dates: '31 dic', people: [] },
  { id: 'r-30', status: 'covered', title: 'Cuidar a Lía y Teo', dates: '30 dic', people: ['Carmen López'] },
  { id: 'r-07', status: 'covered', title: 'Cuidar a Lía y Teo', dates: '7 dic', people: ['Carmen López'] },
  { id: 'r-04', status: 'asking', title: 'Recoger a Teo a las 13:00', dates: '4 dic', people: ['Jordi Puig', 'Aitana Serra'] },
];

const FAMILY_NOTIFICATIONS = [
  { id: 'n1', title: 'Carmen López puede el 30 de diciembre', detail: 'Se queda con Lía y Teo todo el día.', time: 'Hace 2 h', unread: true },
  { id: 'n2', title: 'Sara ha marcado vacaciones', detail: 'Del 28 al 29 de diciembre.', time: 'Ayer', unread: true },
  { id: 'n3', title: 'El 31 de diciembre sigue sin cubrir', detail: 'Nadie de la familia está libre: pide a tus contactos.', time: 'Hace 3 días', unread: false },
];

const family = {
  key: 'family', label: 'Familia (diciembre)', today: TODAY, month: MONTH,
  me: { name: 'Daniel Martín', role: 'parent', empl: 'privada', daysTotal: 23, daysUsed: 14, daysPlanned: 6 },
  partner: { name: 'Sara Ruiz', linked: true, code: 'RLV-48K2' },
  kids: [LIA, TEO],
  contacts: FAMILY_CONTACTS,
  requests: FAMILY_REQUESTS,
  days: structuredClone(DECEMBER),
  notifications: FAMILY_NOTIFICATIONS,
  setup: SETUP_DONE,
  familyCode: 'RLV-48K2',
  place: { ccaa: 'Cataluña', municipio: 'Barcelona' },
  google: true,
  schedule: OFFICE,
};

// ---- empty: a new account, nothing set -----------------------------------------

const empty = {
  key: 'empty', label: 'Vacío (cuenta nueva)', today: TODAY, month: MONTH,
  me: { name: '', role: 'parent', empl: 'privada', daysTotal: 0, daysUsed: 0, daysPlanned: 0 },
  partner: null,
  kids: [], contacts: [], requests: [], days: {}, notifications: [],
  setup: SETUP_NONE,
  familyCode: 'RLV-5N2D',
  place: { ccaa: '', municipio: '' },
  google: false,
  schedule: [],
};

// ---- solo: one parent, one child, partner not linked ---------------------------

const solo = {
  key: 'solo', label: 'Madre sola, un hijo', today: TODAY, month: MONTH,
  me: { name: 'Lucía Fernández', role: 'parent', empl: 'publica', daysTotal: 22, daysUsed: 10, daysPlanned: 4 },
  partner: null,
  kids: [{
    id: 'marc', name: 'Marc', school: 'CEIP Joan Miró', photo: null,
    events: [{ id: 'marc-futbol', type: 'extra', label: 'Fútbol', from: '2026-09-14', to: '2027-06-18', weekdays: [1, 3], times: ['17:00', '18:30'] }],
  }],
  contacts: [
    { id: 'c-pilar', name: 'Pilar Gómez', relation: 'Abuela', phone: '+34 633 781 902', person: 'person3' },
    { id: 'c-you', name: 'Lucía Fernández', relation: 'Madre', phone: '+34 644 120 557', person: 'me' },
  ],
  requests: [
    { id: 'r-s1', status: 'asking', title: 'Cuidar a Marc', dates: '23 dic', people: ['Pilar Gómez'] },
  ],
  days: {
    '2026-12-07': { noschool: true, me: true },
    '2026-12-08': { holiday: true },
    '2026-12-23': { noschool: true, uncovered: true },
    '2026-12-24': { noschool: true, me: true },
    '2026-12-25': { holiday: true },
  },
  notifications: [
    { id: 'n1', title: 'Esperando la respuesta de Pilar', detail: 'Cuidar a Marc el 23 de diciembre.', time: 'Hace 1 h', unread: true },
  ],
  setup: { kids: true, partner: false, contacts: true, days: true },
  familyCode: 'RLV-3T8M',
  place: { ccaa: 'Cataluña', municipio: 'Sabadell' },
  google: false,
  schedule: OFFICE,
};

// ---- carer: the grandmother's view (sees the kids' agenda only) -----------------

const carer = {
  key: 'carer', label: 'Abuela (cuidadora)', today: TODAY, month: MONTH,
  me: { name: 'Carmen López', role: 'carer', empl: 'privada', daysTotal: 0, daysUsed: 0, daysPlanned: 0 },
  partner: null,
  kids: [LIA, TEO],
  contacts: [
    { id: 'c-daniel', name: 'Daniel Martín', relation: 'Padre', phone: '+34 622 450 318', person: 'person3' },
    { id: 'c-sara', name: 'Sara Ruiz', relation: 'Madre', phone: '+34 611 908 776', person: 'person4' },
    { id: 'c-you', name: 'Carmen López', relation: 'Abuela', phone: '+34 612 345 678', person: 'me' },
  ],
  requests: [
    { id: 'r-31', status: 'asked', title: 'Cuidar a Lía y Teo', dates: '31 dic', people: ['Carmen López'] },
    { id: 'r-30', status: 'covered', title: 'Cuidar a Lía y Teo', dates: '30 dic', people: ['Carmen López'] },
  ],
  days: structuredClone(DECEMBER),
  notifications: [
    { id: 'n1', title: 'Daniel te pide que te quedes con Lía y Teo', detail: 'El 31 de diciembre, todo el día.', time: 'Hace 20 min', unread: true },
  ],
  setup: { kids: true, partner: false, contacts: true, days: false },
  familyCode: 'RLV-48K2',
  place: { ccaa: 'Cataluña', municipio: 'Barcelona' },
  google: false,
  schedule: [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, from: null, to: null, off: true })),
};

// ---- busy: three kids, a month and a half uncovered, a full inbox ---------------

const busyDays = {};
for (let day = 1; day <= 31; day += 1) {
  if (!isWeekend(2026, 12, day)) busyDays[iso(2026, 12, day)] = { noschool: true, uncovered: true };
}
for (let day = 1; day <= 22; day += 1) {
  if (!isWeekend(2027, 1, day)) busyDays[iso(2027, 1, day)] = { noschool: true, uncovered: true };
}
busyDays['2026-12-08'] = { holiday: true };
busyDays['2026-12-25'] = { holiday: true };
busyDays['2027-01-01'] = { holiday: true };
busyDays['2027-01-06'] = { holiday: true };

const BUSY_KIDS = [
  { ...LIA },
  { ...TEO },
  {
    id: 'nora', name: 'Nora', school: 'Escoleta Patufet', photo: null,
    events: [
      { id: 'nora-logopeda', type: 'med', label: 'Logopeda', from: '2026-10-05', to: '2027-03-29', weekdays: [1], times: ['15:30', '16:15'] },
      { id: 'nora-musica', type: 'extra', label: 'Música', from: '2026-09-16', to: '2027-06-16', weekdays: [3], times: ['17:15', '18:00'] },
    ],
  },
];
const BUSY_PEOPLE = ['Carmen López', 'Jordi Puig', 'Aitana Serra', 'Montse Vidal'];
const STATUSES = ['uncovered', 'asking', 'asked', 'covered'];
const busyRequests = Array.from({ length: 12 }, (_, i) => {
  const status = STATUSES[i % 4];
  return {
    id: `r-b${i + 1}`,
    status,
    title: `Cuidar a ${BUSY_KIDS[i % 3].name}`,
    dates: `${i + 9} dic`,
    people: status === 'uncovered' ? [] : BUSY_PEOPLE.slice(0, (i % 3) + 1),
  };
});
const busyNotifications = Array.from({ length: 120 }, (_, i) => ({
  id: `n-b${i + 1}`,
  title: i % 2 ? `${BUSY_PEOPLE[i % 4]} no puede el ${(i % 28) + 1} de diciembre` : `El ${(i % 28) + 1} de diciembre sigue sin cubrir`,
  detail: i % 2 ? 'Se lo pedirán a otra persona.' : 'Nadie de la familia está libre: pide a tus contactos.',
  time: i < 5 ? `Hace ${i + 1} h` : `Hace ${Math.floor(i / 5) + 1} días`,
  unread: i < 110, // more than 99 unread, so the bell badge reads "99+"
}));

const busy = {
  key: 'busy', label: 'Muy ocupada (3 niños)', today: TODAY, month: MONTH,
  me: { name: 'Sara Ruiz', role: 'parent', empl: 'privada', daysTotal: 23, daysUsed: 19, daysPlanned: 4 },
  partner: { name: 'Daniel Martín', linked: true, code: 'RLV-48K2' },
  kids: BUSY_KIDS,
  contacts: [
    ...FAMILY_CONTACTS.filter((c) => !['me', 'partner'].includes(c.person)),
    { id: 'c-montse', name: 'Montse Vidal', relation: 'Otra persona', phone: '+34 677 300 145', person: 'neutral' },
    { id: 'c-daniel', name: 'Daniel Martín', relation: 'Padre', phone: '+34 622 450 318', person: 'partner' },
    { id: 'c-you', name: 'Sara Ruiz', relation: 'Madre', phone: '+34 611 908 776', person: 'me' },
  ],
  requests: busyRequests,
  days: busyDays,
  notifications: busyNotifications,
  setup: SETUP_DONE,
  familyCode: 'RLV-48K2',
  place: { ccaa: 'Cataluña', municipio: 'Barcelona' },
  google: true,
  schedule: OFFICE,
};

// ---- longText: long names and school, to test wrapping and truncation -----------

const LONG_KID = 'María Concepción de los Ángeles';
const LONG_SCHOOL = 'Escola Pública Mare de Déu de Montserrat de Sant Cugat';
const longText = {
  key: 'longText', label: 'Textos largos', today: TODAY, month: MONTH,
  me: { name: 'Francisco Javier Fernández de la Fuente', role: 'parent', empl: 'publica', daysTotal: 26, daysUsed: 8, daysPlanned: 10 },
  partner: { name: 'María Inmaculada Rodríguez-Villanueva', linked: false, code: 'RLV-9QX7' },
  kids: [
    {
      id: 'conchi', name: LONG_KID, school: LONG_SCHOOL, photo: null,
      events: [
        { id: 'conchi-extra', type: 'extra', label: 'Taller de robótica y programación creativa', from: '2026-09-15', to: '2027-06-17', weekdays: [2, 4], times: ['16:30', '18:00'] },
        { id: 'conchi-med', type: 'med', label: 'Revisión en el Centro de Atención Primaria de Sant Cugat del Vallès', from: '2026-12-15', to: '2026-12-15', weekdays: [2], times: ['11:30', '12:00'] },
      ],
    },
    { id: 'juanjo', name: 'Juan José Bartolomé', school: LONG_SCHOOL, photo: null, events: [] },
  ],
  contacts: [
    { id: 'c-abuela', name: 'María de los Remedios Fernández de la Fuente', relation: 'Abuela', phone: '+34 600 123 456', person: 'person3' },
    { id: 'c-canguro', name: 'Ana Belén Martínez-Echevarría', relation: 'Canguro', phone: null, person: 'person4' },
    { id: 'c-you', name: 'Francisco Javier Fernández de la Fuente', relation: 'Padre', phone: '+34 600 654 321', person: 'me' },
  ],
  requests: [
    { id: 'r-l1', status: 'asking', title: `Cuidar a ${LONG_KID} y Juan José Bartolomé`, dates: '22, 23 y 24 dic', people: ['María de los Remedios Fernández de la Fuente', 'Ana Belén Martínez-Echevarría'] },
  ],
  days: structuredClone(DECEMBER),
  notifications: [
    { id: 'n1', title: 'María de los Remedios Fernández de la Fuente puede el 22, 23 y 24 de diciembre', detail: `Se queda con ${LONG_KID} y Juan José Bartolomé.`, time: 'Hace 5 min', unread: true },
  ],
  setup: { kids: true, partner: false, contacts: true, days: true },
  familyCode: 'RLV-9QX7',
  place: { ccaa: 'Comunidad de Madrid', municipio: 'Alcalá de Henares' },
  google: false,
  schedule: OFFICE,
};

// ---- autonomo: self-employed, no paid leave allowance ---------------------------

const autonomo = {
  ...family,
  key: 'autonomo', label: 'Autónomo/a (sin días)',
  me: { name: 'Daniel Martín', role: 'parent', empl: 'autonomo', daysTotal: 0, daysUsed: 0, daysPlanned: 0 },
  schedule: [1, 2, 3, 4, 5, 6].map((weekday) => ({ weekday, from: '08:00', to: weekday === 6 ? '14:00' : '19:00', off: false }))
    .concat({ weekday: 7, from: null, to: null, off: true }),
};

// ---- allowanceSpent: every holiday day already used -----------------------------

const allowanceSpent = {
  ...family,
  key: 'allowanceSpent', label: 'Vacaciones agotadas',
  me: { name: 'Daniel Martín', role: 'parent', empl: 'privada', daysTotal: 23, daysUsed: 23, daysPlanned: 0 },
};

/** Every scenario by key. */
export const SCENARIOS = deepFreeze({ family, empty, solo, carer, busy, longText, autonomo, allowanceSpent });

/** One scenario by key; falls back to `family`. */
export const scenario = (key) => SCENARIOS[key] ?? SCENARIOS.family;
