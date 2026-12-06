import { SheetCard, SheetRow } from '../components/organisms/Overlays.jsx';
import { CoverageCard } from '../components/organisms/CoverageCard.jsx';
import { EmptyState } from '../components/organisms/Surfaces.jsx';
import { DEFAULT_LABELS } from '../components/organisms/Calendar.jsx';
import { Avatar } from '../components/atoms/Avatar.jsx';
import { Label } from '../components/atoms/Label.jsx';

/** Event types as the app names them (i18n `type2.*`). */
export const EVENT_TYPES = { extra: 'Extraescolar', casal: 'Casal', sick: 'Enfermo/a', med: 'Cita médica' };

const parse = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
/** 1 = Monday ... 7 = Sunday, the fixtures' weekday numbering. */
const weekdayOf = (iso) => ((parse(iso).getUTCDay() + 6) % 7) + 1;
const joinNames = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}` : names[0] ?? '');
const firstName = (name = '') => name.trim().split(/\s+/)[0] || '';

/** The kids' events that fall on `iso`: inside from..to and on one of their weekdays. */
export function eventsOn(s, iso) {
  const wd = weekdayOf(iso);
  return s.kids.flatMap((kid) => kid.events
    .filter((ev) => ev.from <= iso && iso <= ev.to && (ev.weekdays ?? []).includes(wd))
    .map((ev) => ({ kid, ev })));
}

/** The line under the sheet's date: the month, then the day's state in words. */
export function daySubtitle(iso, info = {}) {
  const words = [DEFAULT_LABELS.months[parse(iso).getUTCMonth()]];
  if (info.holiday) words.push('festivo');
  if (info.noschool) words.push(info.noschool === 'part' ? 'media jornada sin cole' : 'sin cole');
  if (info.uncovered) words.push('sin cuidador');
  if (info.covered) words.push('cubierto');
  return words.join(' · ');
}

/** What the kids do that day: festivo, sin cole, media jornada, fin de semana or hay cole. */
function schoolStatus(iso, info) {
  if (info.holiday) return <Label>Festivo</Label>;
  if (info.noschool === 'part') return <Label tone="warning">Media jornada</Label>;
  if (info.noschool) return <Label tone="warning">Sin cole</Label>;
  if (weekdayOf(iso) > 5) return <Label>Fin de semana</Label>;
  return <Label tone="success">Hay cole</Label>;
}

/** The avatar colour of the person behind a calendar line, as the viewer knows them. */
function personOf(s, line, name) {
  if (s.me.role !== 'carer') return line;
  return s.contacts.find((c) => firstName(c.name) === name)?.person ?? 'neutral';
}

/**
 * The DaySheet items for day `iso` of scenario `s`, all built from DS cards:
 * - the coverage first: an uncovered day leads with a CoverageCard "Sin
 *   cubrir" (parents get "Pedir cuidador", `onAsk`); a covered one says who
 *   stays;
 * - "Los niños": each kid with the day's school status;
 * - "Los adultos": who is off (vacaciones or excedencia), named with `labels`
 *   ({ me, partner }, as `calendarLabels` gives them);
 * - the kids' events on that date, timed ones in the timeline.
 * A day with nothing at all (no kids, no marks) gets an EmptyState.
 */
export function dayItems(s, iso, labels, { onAsk } = {}) {
  const info = s.days[iso] || {};
  const parent = s.me.role !== 'carer';
  const kidNames = joinNames(s.kids.map((k) => k.name));
  const items = [];

  if (info.uncovered) {
    items.push({
      time: null,
      children: (
        <CoverageCard
          status="uncovered"
          title={kidNames ? `Cuidar a ${kidNames}` : 'Sin cuidador'}
          dates="Todo el día"
          note={parent ? 'Nadie de la familia está libre: pide a tus contactos' : undefined}
          actions={parent ? [{ label: 'Pedir cuidador', onClick: onAsk }] : []}
        />
      ),
    });
  } else if (info.covered) {
    items.push({
      time: null,
      children: <CoverageCard status="covered" title={info.carer ? `Se queda ${info.carer}` : 'Cubierto'} dates="Todo el día" />,
    });
  }

  if (s.kids.length > 0) {
    items.push({
      time: null,
      children: (
        <SheetCard title="Los niños">
          {s.kids.map((kid) => (
            <SheetRow key={kid.id} media={<Avatar name={kid.name} person="kid" />} title={kid.name} detail={kid.school}
              line={info.noschool ? { kind: 'noschool', mod: info.noschool === 'part' ? 'part' : '' } : undefined}
              status={schoolStatus(iso, info)} />
          ))}
        </SheetCard>
      ),
    });
  }

  const off = ['me', 'partner'].filter((k) => info[k]);
  if (off.length > 0) {
    items.push({
      time: null,
      children: (
        <SheetCard title="Los adultos">
          {off.map((k) => {
            const name = (k === 'me' ? labels.me : labels.partner) || 'Tu pareja';
            const leave = info[k] === 'leave';
            return (
              <SheetRow key={k} media={<Avatar name={name} person={personOf(s, k, name)} />} title={name}
                line={{ kind: k, mod: leave ? 'leave' : '' }} detail={leave ? 'Excedencia' : 'Vacaciones'} status={<Label tone="success">Libre</Label>} />
            );
          })}
        </SheetCard>
      ),
    });
  }

  eventsOn(s, iso).forEach(({ kid, ev }) => {
    const [from, to] = ev.times ?? [];
    items.push({
      time: from ?? null,
      children: (
        <SheetCard>
          <SheetRow media={<Avatar name={kid.name} person="kid" />} title={`${ev.label} de ${kid.name}`}
            detail={from ? `${EVENT_TYPES[ev.type]} · ${from}–${to}` : `${EVENT_TYPES[ev.type]} · Todo el día`} />
        </SheetCard>
      ),
    });
  });

  if (items.length === 0) {
    items.push({ time: null, children: <EmptyState icon="calendar" title="Nada en la agenda todavía." /> });
  }
  return items;
}
