import { useState } from 'react';
import { MonthStepper } from '../molecules/Navigation.jsx';
import { Skeleton } from '../atoms/Skeleton.jsx';
import { cx } from '../../utils.js';

/* --------------------------------------------------------------------------
   Data model. A day is described by what happens on it:
     { me: true | 'leave', partner: true | 'leave', holiday: true,
       noschool: true | 'part', uncovered: true, covered: true, carer: 'la abuela' }
   Each truthy key becomes one 8px line. `days` maps 'YYYY-MM-DD' to that object.
   -------------------------------------------------------------------------- */

/** The fixed stacking order of the lines, top to bottom. */
export const LINE_ORDER = ['me', 'partner', 'holiday', 'noschool', 'uncovered', 'covered'];
/** Five slots, but a cell is sized for four lines (80px): nobody covers and a carer covers never
 * happen on the same day, so they share the last slot. */
export const SLOT_ORDER = ['me', 'partner', 'holiday', 'noschool', 'cover'];
const slotOf = (kind) => (kind === 'uncovered' || kind === 'covered' ? 'cover' : kind);

export const DEFAULT_LABELS = {
  months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
  weekdays: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
  me: 'Tú',
  partner: 'Sara',
  legend: { leave: 'Excedencia', holiday: 'Festivo', noschool: 'Sin cole', part: 'Media jornada', uncovered: 'Nadie cubre', covered: 'Cuidador' },
};

const pad = (n) => String(n).padStart(2, '0');
export const isoDate = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;

/** The lines of one day, in order, as { kind, mod, key } (key identifies a line for joins). */
export function linesOf(info = {}) {
  return LINE_ORDER.filter((k) => info[k]).map((kind) => {
    const v = info[kind];
    const mod = v === 'leave' || v === 'part' ? v : '';
    return { kind, mod, key: mod ? `${kind}:${mod}` : kind };
  });
}

/** Words for the day's aria-label, so the state never depends on colour. */
export function describeDay(day, monthName, info = {}, { today, selected, me = DEFAULT_LABELS.me, partner = DEFAULT_LABELS.partner } = {}) {
  const words = [`${day} de ${monthName.toLowerCase()}`];
  // `me` other than "Tú" names a parent seen by someone else (a carer's view).
  const own = !me || me === DEFAULT_LABELS.me;
  if (info.me) words.push(own ? (info.me === 'leave' ? 'tu excedencia' : 'tus vacaciones') : `${info.me === 'leave' ? 'excedencia' : 'vacaciones'} de ${me}`);
  if (info.partner) words.push(`${info.partner === 'leave' ? 'excedencia' : 'vacaciones'} de ${partner || 'tu pareja'}`);
  if (info.holiday) words.push('festivo');
  if (info.noschool) words.push(info.noschool === 'part' ? 'media jornada sin cole' : 'sin cole');
  if (info.uncovered) words.push('nadie cubre');
  if (info.covered) words.push(info.carer ? `cubre ${info.carer}` : 'cubierto');
  if (today) words.push('hoy');
  if (selected) words.push('seleccionado');
  return words.join(', ');
}

/**
 * One calendar day: an empty cell with its number and one 8px line per state.
 * Inside a Calendar the slots and joins are computed for you; on its own, pass
 * `info` and optionally `joinLeft` / `joinRight` (line keys that continue).
 */
export function Day({
  day, info = {}, slots, joinLeft = [], joinRight = [], weekend = false, today = false, selected = false,
  state, blank = false, readOnly = false, label, isNew = false, index = 0, standalone = false, onSelect, className,
}) {
  if (blank) return <span className={cx('rl-day', 'rl-day--blank', className)} aria-hidden="true" />;
  const lines = linesOf(info);
  const used = (slots ?? lines.map((l) => l.kind)).map(slotOf);
  let rendered = SLOT_ORDER.filter((k) => used.includes(k)).map((k) => {
    const line = lines.find((l) => slotOf(l.kind) === k);
    if (!line) return { spacer: true, k };
    return { ...line, l: joinLeft.includes(line.key), r: joinRight.includes(line.key) };
  });
  while (rendered.length && rendered[rendered.length - 1].spacer) rendered = rendered.slice(0, -1);
  const content = (
    <>
      <span className="rl-day__n" aria-hidden="true"><span className="rl-cap">{day}</span></span>
      {rendered.length > 0 && (
        <span className="rl-day__lines" aria-hidden="true">
          {rendered.map((x) => x.spacer
            ? <span key={x.k} className="rl-line rl-line--spacer" />
            : <span key={x.key} className={cx('rl-line', `rl-line--${x.kind}`, x.mod && `rl-line--${x.mod}`, x.l && 'rl-line--l', x.r && 'rl-line--r')} />)}
        </span>
      )}
    </>
  );
  const classes = cx('rl-day', weekend && 'rl-day--weekend', today && 'is-today', state && `is-${state}`, isNew && 'is-new', standalone && 'rl-day--standalone', className);
  const style = isNew ? { '--i': index } : undefined;
  if (readOnly) return <span className={classes} style={style} role="img" aria-label={label}>{content}</span>;
  return (
    <button type="button" className={classes} style={style} aria-pressed={selected} aria-label={label} onClick={onSelect}>
      {content}
    </button>
  );
}

/**
 * Names every line used in the calendar; the lines carry no text of their own.
 * A falsy `labels.partner` (a parent with no partner yet) leaves the partner line out.
 */
export function CalendarLegend({ labels = DEFAULT_LABELS, standalone = false, className }) {
  const L = { ...DEFAULT_LABELS, ...labels, legend: { ...DEFAULT_LABELS.legend, ...labels.legend } };
  const items = [
    ['me', '', L.me], ['partner', '', L.partner], ['me', 'leave', L.legend.leave], ['holiday', '', L.legend.holiday],
    ['noschool', '', L.legend.noschool], ['noschool', 'part', L.legend.part], ['uncovered', '', L.legend.uncovered], ['covered', '', L.legend.covered],
  ].filter(([kind, , text]) => kind !== 'partner' || text);
  return (
    <ul className={cx('rl-legend', standalone && 'rl-legend--standalone', className)} aria-label="Leyenda">
      {items.map(([kind, mod, text]) => (
        <li key={`${kind}${mod}`}><span className={cx('rl-line', `rl-line--${kind}`, mod && `rl-line--${mod}`)} aria-hidden="true" />{text}</li>
      ))}
    </ul>
  );
}

/** The grid of one month (Monday first), without the stepper. Used by Calendar and YearCalendar. */
export function MonthGrid({ year, month, days = {}, today, selected = [], onSelect, size = 'md', labels = DEFAULT_LABELS, showLegend = false, fresh = [], loading = false }) {
  const L = { ...DEFAULT_LABELS, ...labels };
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const first = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const sel = [].concat(selected);
  const info = (d) => days[isoDate(year, month, d)] || {};
  const keys = (d) => (d >= 1 && d <= count ? linesOf(info(d)).map((l) => l.key) : []);
  const readOnly = size === 'sm';
  if (loading) {
    // One day-sized block per cell of the month, in the grid's own rhythm.
    const total = Math.ceil((first + count) / 7) * 7;
    return (
      <div className={cx('rl-month', size === 'sm' && 'rl-month--sm')}>
        <div className="rl-month__head" aria-hidden="true">{L.weekdays.map((x, i) => <span key={i}>{x}</span>)}</div>
        <div className="rl-month__grid">
          {Array.from({ length: total }, (_, i) => <Skeleton key={i} variant="rect" height={80} />)}
        </div>
      </div>
    );
  }
  const cells = [];
  for (let i = 0; i < first; i++) cells.push(<Day key={`b${i}`} blank />);
  let slots = [];
  for (let d = 1; d <= count; d++) {
    const w = (first + d - 1) % 7;
    if (w === 0 || d === 1) {
      const kinds = new Set();
      for (let e = d; e <= count && (e === d || (first + e - 1) % 7 > 0); e++) linesOf(info(e)).forEach((l) => kinds.add(l.kind));
      slots = [...kinds];
    }
    const iso = isoDate(year, month, d);
    const isToday = iso === today;
    const isSel = !readOnly && sel.includes(iso);
    const freshIndex = fresh.indexOf(iso);
    cells.push(
      <Day
        key={iso}
        day={d}
        info={info(d)}
        slots={slots}
        joinLeft={w > 0 ? keys(d - 1).filter((k) => keys(d).includes(k)) : []}
        joinRight={w < 6 ? keys(d + 1).filter((k) => keys(d).includes(k)) : []}
        weekend={w >= 5}
        today={isToday}
        selected={isSel}
        readOnly={readOnly}
        isNew={freshIndex > -1}
        index={freshIndex}
        label={describeDay(d, L.months[month], info(d), { today: isToday, selected: isSel, me: L.me, partner: L.partner })}
        onSelect={onSelect ? () => onSelect(iso) : undefined}
      />,
    );
  }
  const tail = (7 - ((first + count) % 7)) % 7;
  for (let i = 0; i < tail; i++) cells.push(<Day key={`t${i}`} blank />);
  return (
    <div className={cx('rl-month', size === 'sm' && 'rl-month--sm')}>
      <div className="rl-month__head" aria-hidden="true">{L.weekdays.map((x, i) => <span key={i}>{x}</span>)}</div>
      <div className="rl-month__grid">{cells}</div>
      {showLegend && <CalendarLegend labels={labels} />}
    </div>
  );
}

/**
 * Relevo's main screen: the month stepper, the month grid and its legend.
 * Each state of a day is an 8px line under its number; consecutive days join
 * into one line and two parents stack. Pass `days` (see the data model),
 * `today` and `selected` as 'YYYY-MM-DD'. Uncontrolled month by default: it
 * starts at `year` / `month` (0-11) and reports changes with `onMonthChange`.
 * `loading` swaps the grid for day-sized skeletons (aria-busy) and freezes the stepper.
 */
export function Calendar({
  year: startYear = new Date().getFullYear(), month: startMonth = new Date().getMonth(), days = {}, today, selected = [],
  onSelect, onMonthChange, onMenu, min, max, showLegend = true, showStepper = true, labels = DEFAULT_LABELS, fresh = [], loading = false, className,
}) {
  const L = { ...DEFAULT_LABELS, ...labels };
  const [ym, setYm] = useState({ y: startYear, m: startMonth });
  const idx = ym.y * 12 + ym.m;
  const toIdx = (s) => { if (!s) return null; const [y, m] = s.split('-').map(Number); return y * 12 + m - 1; };
  const go = (delta) => {
    const n = idx + delta;
    const next = { y: Math.floor(n / 12), m: n % 12 };
    setYm(next);
    onMonthChange?.(next.y, next.m);
  };
  return (
    <section className={cx('rl-cal', className)} aria-label="Calendario" aria-busy={loading || undefined}>
      {showStepper && (
        <MonthStepper
          month={L.months[ym.m]}
          year={ym.y}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          canPrev={!loading && (toIdx(min) === null || idx > toIdx(min))}
          canNext={!loading && (toIdx(max) === null || idx < toIdx(max))}
          onMenu={onMenu}
        />
      )}
      <MonthGrid year={ym.y} month={ym.m} days={days} today={today} selected={selected} onSelect={onSelect} labels={labels} showLegend={showLegend && !loading} fresh={fresh} loading={loading} />
    </section>
  );
}

/** The read-only year view: twelve small months with 3px lines and one legend. */
export function YearCalendar({ year, days = {}, today, labels = DEFAULT_LABELS, onMonthClick, className }) {
  const L = { ...DEFAULT_LABELS, ...labels };
  return (
    <section className={cx('rl-cal', className)} aria-label={`Año ${year}`}>
      <div className="rl-year">
        {L.months.map((name, m) => (
          <div key={name} className="rl-year__month">
            <h3 className="rl-year__title">
              {onMonthClick ? <button type="button" className="rl-btn rl-btn--tertiary rl-btn--sm" onClick={() => onMonthClick(m)}>{name}</button> : name}
            </h3>
            <MonthGrid year={year} month={m} days={days} today={today} size="sm" labels={labels} />
          </div>
        ))}
      </div>
      <CalendarLegend labels={labels} standalone />
    </section>
  );
}
