import { Calendar } from '../components/organisms/Calendar.jsx';
import { SetupChecklist } from '../components/organisms/Home.jsx';
import { SelectionBar } from '../components/organisms/SelectionBar.jsx';
import { DaySheet } from '../components/organisms/DaySheet.jsx';
import { Button } from '../components/atoms/Button.jsx';
import { ScreenShell } from './ScreenShell.jsx';
import { dayItems, daySubtitle } from './dayItems.jsx';

/** The first-steps checklist, in the app's order, with its copy (i18n `setup.*`). */
const SETUP_STEPS = [
  { key: 'kids', label: 'Añade a tus hijos', action: 'Añadir' },
  { key: 'partner', label: 'Invita a tu pareja', action: 'Invitar' },
  { key: 'contacts', label: 'Añade a alguien de confianza', action: 'Añadir' },
  { key: 'days', label: 'Marca tus vacaciones', action: 'Marcar' },
];

const noop = () => {};
const firstName = (name = '') => name.trim().split(/\s+/)[0] || '';
const PARENT_RELATIONS = ['Padre', 'Madre'];

/**
 * Who the `me` and `partner` lines name, from the scenario. A parent reads "Tú"
 * and the partner's first name (no partner line without a partner). A carer
 * reads the two parents' first names, taken from their contacts in order (the
 * first parent's days are the `me` lines).
 */
export function calendarLabels(s) {
  if (s.me.role === 'carer') {
    const [a, b] = s.contacts.filter((c) => c.person !== 'me' && PARENT_RELATIONS.includes(c.relation)).map((c) => firstName(c.name));
    return { me: a || 'Madre o padre', partner: b || null };
  }
  return { me: 'Tú', partner: s.partner ? firstName(s.partner.name) : null };
}
/**
 * The Calendar (home) screen for a scenario `s`: the month with its lines and
 * legend, in a ScreenShell on the Calendario tab.
 * - Parents get the first-steps checklist (from `s.setup`; `setupOpen` opens
 *   it, and it hides once every step is done) and a primary "Marcar días"
 *   that starts selection mode. With `selection` (SelectionBar props, plus
 *   `selected`: the chosen 'YYYY-MM-DD' dates) the bar replaces that button.
 * - Carers see the month only: no checklist, no "Marcar días", and
 *   `selection` is ignored.
 * - `loading` shows a skeleton month instead of the grid.
 * - `panel` ('notifications' | 'avatar') opens the bell's or the avatar's sheet;
 *   `daySheet` (a 'YYYY-MM-DD' date) opens that day's sheet (DaySheet with
 *   `dayItems`: coverage, the kids, who is off, the kids' events), named with
 *   the same labels as the month; `onDaySheetChange` moves it along the week
 *   strip and `onAskCarer` is the uncovered card's "Pedir cuidador".
 * Every other prop (`offline`, `keyboardOpen`, `toast`, handlers...) goes to the ScreenShell.
 */
export function CalendarScreen({
  s, setupOpen = false, panel = null, loading = false, selection = null, daySheet = null,
  onSelectDay, onMarkDays, onDaySheetClose = noop, onDaySheetChange, onAskCarer, ...shell
}) {
  const parent = s.me.role !== 'carer';
  const labels = calendarLabels(s);
  const { selected = [], ...bar } = (parent && selection) || {};
  const steps = SETUP_STEPS.map((st) => ({ key: st.key, label: st.label, done: Boolean(s.setup[st.key]), action: { label: st.action } }));
  const overlay = daySheet && !panel
    ? (
      <DaySheet date={daySheet} days={s.days} today={s.today} labels={labels}
        subtitle={daySubtitle(daySheet, s.days[daySheet])} items={dayItems(s, daySheet, labels, { onAsk: onAskCarer })}
        onDayChange={onDaySheetChange} onClose={onDaySheetClose} />
    )
    : null;
  return (
    <ScreenShell s={s} tab="calendar" title="Calendario" panel={panel} overlay={overlay} {...shell}>
      {parent && <SetupChecklist key={String(setupOpen)} items={steps} defaultOpen={setupOpen} />}
      <Calendar
        year={s.month.year}
        month={s.month.month}
        days={s.days}
        today={s.today}
        labels={labels}
        selected={selected}
        loading={loading}
        onSelect={onSelectDay ?? noop}
      />
      {parent && (selection
        ? <SelectionBar {...bar} />
        : <Button startIcon="calendar" fullWidth onClick={onMarkDays}>Marcar días</Button>)}
    </ScreenShell>
  );
}
