import { APP_NAV, SCENARIOS, scenario } from '../src/stories/screens/fixtures.js';

const KEYS = ['family', 'empty', 'solo', 'carer', 'busy', 'longText', 'autonomo', 'allowanceSpent'];
const TOP = ['key', 'label', 'today', 'month', 'me', 'partner', 'kids', 'contacts', 'requests', 'days', 'notifications', 'setup', 'familyCode', 'place', 'google', 'schedule'];

test('all eight scenarios exist', () => {
  expect(Object.keys(SCENARIOS).sort()).toEqual([...KEYS].sort());
  KEYS.forEach((k) => expect(scenario(k).key).toBe(k));
});

test.each(KEYS)('%s has every top-level key', (k) => {
  const s = scenario(k);
  TOP.forEach((key) => expect(s).toHaveProperty(key));
  expect(s.today).toBe('2026-12-05');
  expect(s.month).toEqual({ year: 2026, month: 11 });
});

test('edge scenarios carry their edge', () => {
  const empty = scenario('empty');
  expect(empty.kids.length === 0 && empty.contacts.length === 0 && Object.keys(empty.days).length === 0).toBe(true);
  expect(Object.values(empty.setup).every((v) => v === false)).toBe(true);
  expect(scenario('busy').notifications.length).toBeGreaterThan(99);
  expect(scenario('busy').kids.length).toBe(3);
  expect(scenario('busy').requests.length).toBe(12);
  expect(Object.values(scenario('busy').days).filter((d) => d.uncovered).length).toBeGreaterThanOrEqual(30);
  expect(scenario('carer').me.role).toBe('carer');
  expect(scenario('autonomo').me.empl).toBe('autonomo');
  expect(scenario('autonomo').me.daysTotal).toBe(0);
  const spent = scenario('allowanceSpent').me;
  expect(spent.daysUsed).toBe(spent.daysTotal);
});

test('APP_NAV is the four app tabs', () => {
  expect(APP_NAV.map((i) => i.value)).toEqual(['calendar', 'kids', 'team', 'settings']);
});

test('contacts use the Avatar person vocabulary, with one me per scenario that has contacts', () => {
  const PEOPLE = ['me', 'partner', 'person3', 'person4', 'neutral'];
  Object.values(SCENARIOS).forEach((s) => {
    s.contacts.forEach((c) => expect(PEOPLE).toContain(c.person));
    if (s.contacts.length) expect(s.contacts.filter((c) => c.person === 'me')).toHaveLength(1);
  });
  expect(scenario('carer').contacts.filter((c) => c.person !== 'me').map((c) => c.person)).toEqual(['person3', 'person4']);
});

test('scenarios are deep-frozen', () => {
  const s = scenario('family');
  expect(Object.isFrozen(SCENARIOS)).toBe(true);
  expect(Object.isFrozen(s)).toBe(true);
  expect(Object.isFrozen(s.kids[0].events[0])).toBe(true);
  expect(Object.isFrozen(s.days['2026-12-31'])).toBe(true);
  expect(() => { s.kids.push({}); }).toThrow(TypeError);
});
