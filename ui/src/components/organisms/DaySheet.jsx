import { BottomSheet } from './Overlays.jsx';
import { DEFAULT_LABELS, describeDay, isoDate, linesOf } from './Calendar.jsx';
import { cx } from '../../utils.js';

export const DAY_SHEET_LABELS = {
  weekdays: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
  weekdaysShort: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
  allDay: 'Todo el día',
  now: 'Ahora',
  week: 'Semana',
};

const parse = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const toIso = (dt) => isoDate(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
const weekdayOf = (dt) => (dt.getUTCDay() + 6) % 7; // Monday = 0

/**
 * The sheet for a selected day. It opens over the calendar and reads top to bottom:
 * - the weekday in large Castoro, and the date number on the right;
 * - a week strip (three days either side, weekday over the number) where each day shows its calendar lines in
 *   miniature, so you can hop to a neighbour with `onDayChange`;
 * - the all-day cards (no school, who covers), then a timeline of timed cards with
 *   the time on the left and, when `now` is given, a coral line at the current time.
 *
 * `items` is a list of `{ time: 'HH:MM' | null, children }`; `null` puts it in
 * "Todo el día". Children are cards: SheetCard or CoverageCard. `days` is the
 * calendar's days object; `subtitle` names the month and the day's state.
 * `labels` overrides the copy (DAY_SHEET_LABELS, `months`) and, like Calendar's
 * labels, takes `me` / `partner`: the names the week strip reads for those two
 * lines (a carer's sheet reads the parents' names, never "tus vacaciones").
 * Like every BottomSheet it closes by dragging the handle, tapping outside or Escape.
 */
export function DaySheet({
  date, days = {}, today, now, items = [], subtitle, onDayChange, onClose, actions = [], labels = {}, inline = false, className,
}) {
  const L = { ...DAY_SHEET_LABELS, ...labels };
  const months = labels.months ?? DEFAULT_LABELS.months;
  const dt = parse(date);
  const wd = weekdayOf(dt);
  const week = [-3, -2, -1, 0, 1, 2, 3].map((o) => new Date(dt.getTime() + o * 864e5));
  const allDay = items.filter((it) => !it.time);
  const timed = items.filter((it) => it.time).sort((a, b) => a.time.localeCompare(b.time));
  const nowAt = now ? timed.findIndex((it) => it.time > now) : -1;
  const title = `${L.weekdays[wd]} ${dt.getUTCDate()} de ${months[dt.getUTCMonth()].toLowerCase()}`;

  const nowRow = now && (
    <li key="now" className="rl-tl__now">
      <span className="rl-tl__pill"><span className="rl-sr-only">{L.now}, </span>{now}</span>
      <span className="rl-tl__nowline" aria-hidden="true" />
    </li>
  );

  const head = (
    <div className="rl-dsheet__head">
      <div className="rl-dsheet__date">
        <h2 className="rl-dsheet__wd">{L.weekdays[wd]}</h2>
        <span className="rl-dsheet__num" aria-hidden="true">{dt.getUTCDate()}</span>
      </div>
      {subtitle && <p className="rl-dsheet__sub">{subtitle}</p>}
    </div>
  );

  return (
    <BottomSheet inline={inline} variant="day" title={title} head={head} onClose={onClose} actions={actions} className={className}>
      <div className="rl-wstrip" role="group" aria-label={L.week}>
        {week.map((d) => {
          const iso = toIso(d);
          const info = days[iso] || {};
          const sel = iso === date;
          const isToday = iso === today;
          return (
            <button key={iso} type="button" className={cx('rl-wstrip__day', isToday && 'is-today')} aria-pressed={sel}
              onClick={() => onDayChange?.(iso)}>
              <span className="rl-wstrip__wd">{L.weekdaysShort[weekdayOf(d)]}</span>
              <span className="rl-wstrip__n"><span className="rl-cap">{d.getUTCDate()}</span></span>
              {/* The name is the visible text plus the rest of the day read aloud. */}
              <span className="rl-sr-only">{describeDay(d.getUTCDate(), months[d.getUTCMonth()], info, { today: isToday, me: labels.me, partner: labels.partner }).replace(/^\d+ /, ' ')}</span>
              <span className="rl-wstrip__lines" aria-hidden="true">
                {linesOf(info).slice(0, 4).map((l) => <span key={l.key} className={cx('rl-line', `rl-line--${l.kind}`, l.mod && `rl-line--${l.mod}`)} />)}
              </span>
            </button>
          );
        })}
      </div>

      {allDay.length > 0 && (
        <section className="rl-dsheet__allday" aria-label={L.allDay}>
          <h3 className="rl-dsheet__label">{L.allDay}</h3>
          {allDay.map((it, i) => <div key={i}>{it.children}</div>)}
        </section>
      )}

      {(timed.length > 0 || now) && (
        <ol className="rl-tl">
          {timed.map((it, i) => [
            i === nowAt ? nowRow : null,
            <li key={`${it.time}-${i}`} className="rl-tl__item">
              <span className="rl-tl__time">{it.time}</span>
              <div className="rl-tl__body">{it.children}</div>
            </li>,
          ])}
          {nowAt === -1 && nowRow}
        </ol>
      )}
    </BottomSheet>
  );
}
