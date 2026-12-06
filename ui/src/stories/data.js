// Sample data for the stories: December 2026 for a family of two parents.
// Bridge on the 7th (the grandmother covers), your leave on the 9th-11th,
// Sara off the 14th-16th, both of you on the 18th, a half school day on the 4th,
// Christmas break from the 22nd: you take 22-24, Sara 28-29, the grandmother the
// 30th and nobody the 31st.
const d = (day) => `2026-12-${String(day).padStart(2, '0')}`;
const range = (a, b, info) => Object.fromEntries(Array.from({ length: b - a + 1 }, (_, i) => [d(a + i), info]));

export const DECEMBER = {
  ...range(9, 11, { me: 'leave' }),
  ...range(14, 16, { partner: true }),
  ...range(22, 24, { me: true, noschool: true }),
  ...range(28, 29, { partner: true, noschool: true }),
  [d(4)]: { noschool: 'part' },
  [d(6)]: { holiday: true },
  [d(7)]: { noschool: true, covered: true, carer: 'la abuela' },
  [d(8)]: { holiday: true },
  [d(18)]: { me: true, partner: true },
  [d(25)]: { holiday: true },
  [d(30)]: { noschool: true, covered: true, carer: 'la abuela' },
  [d(31)]: { noschool: true, uncovered: true },
};

/** A whole year: the December above plus a few marks in other months. */
export const YEAR_2026 = {
  ...DECEMBER,
  '2026-01-01': { holiday: true }, '2026-01-06': { holiday: true },
  ...Object.fromEntries([2, 3, 4, 5].map((n) => [`2026-01-0${n}`, { noschool: true, covered: true }])),
  ...Object.fromEntries([30, 31].map((n) => [`2026-03-${n}`, { noschool: true, uncovered: true }])),
  ...Object.fromEntries(['01', '02', '03'].map((n) => [`2026-04-${n}`, { me: true, noschool: true }])),
  '2026-05-01': { holiday: true },
  ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`2026-07-${String(i + 6).padStart(2, '0')}`, { partner: true, noschool: true }])),
  ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`2026-08-${String(i + 3).padStart(2, '0')}`, { me: true, noschool: true }])),
  '2026-08-15': { holiday: true },
  '2026-10-12': { holiday: true },
  '2026-11-02': { noschool: true, uncovered: true },
};

export const NAV_ITEMS = [
  { value: 'agenda', label: 'Agenda', icon: 'calendar' },
  { value: 'kids', label: 'Niños', icon: 'child' },
  { value: 'plan', label: 'Plan', icon: 'plan' },
  { value: 'team', label: 'Equipo', icon: 'users', badge: 2 },
  { value: 'settings', label: 'Ajustes', icon: 'settings' },
];
