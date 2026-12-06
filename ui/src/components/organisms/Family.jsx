import { Button } from '../atoms/Button.jsx';
import { Avatar } from '../atoms/Avatar.jsx';
import { Label } from '../atoms/Label.jsx';
import { LinearProgress } from '../atoms/Progress.jsx';
import { AvatarGroup } from '../molecules/Groups.jsx';
import { Alert } from '../molecules/Feedback.jsx';
import { ListItem } from '../molecules/Lists.jsx';
import { EmptyState } from './Surfaces.jsx';
import { Section } from './Layout.jsx';
import { cx, useId } from '../../utils.js';

/** Weekday names, Monday first (index 0 is "Lunes"). */
export const WEEKDAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

const headingTag = (level) => `h${Math.min(Math.max(level, 1), 6)}`;

/**
 * The family code on Settings and the invite sheet: a title, the code in big
 * letter-spaced monospace, a one-line explanation, then Compartir (primary)
 * and "Copiar código" (secondary) in a wrapping action row. The code is a
 * role="img" whose aria-label spells it out character by character
 * ("A B 1 2 C D"), so screen readers never read it as a word.
 * `onShare` and `onCopy` receive the code.
 */
export function InviteCode({
  code = '',
  title = 'Código de familia',
  description = 'Quien lo escriba al entrar en Relevo se une a vuestra familia.',
  headingLevel = 2,
  onShare,
  onCopy,
  className,
}) {
  const id = useId(undefined, 'rl-invite');
  const Heading = headingTag(headingLevel);
  return (
    <section className={cx('rl-invite', className)} aria-labelledby={id}>
      <Heading id={id} className="rl-invite__title">{title}</Heading>
      <p className="rl-invite__code" role="img" aria-label={code.split('').join(' ')}>{code}</p>
      {description && <p className="rl-invite__desc">{description}</p>}
      <div className="rl-invite__actions rl-actions">
        <Button variant="primary" onClick={() => onShare?.(code)}>Compartir</Button>
        <Button variant="secondary" onClick={() => onCopy?.(code)}>Copiar código</Button>
      </div>
    </section>
  );
}

const daysWord = (n) => (n === 1 ? 'día' : 'días');

/**
 * The vacation allowance on the Profile plan: "{left} días libres de {total}",
 * a progress bar for the days taken (used + planned, read as "12 de 22"), and
 * a text legend with the used and planned counts. With no days left a warning
 * Label "Sin días" sits beside the title (a word, not just a colour).
 * `autonomo` swaps all of it for an info Alert: the self-employed have no
 * allowance to count. Counts are clamped so the bar never overflows.
 */
export function AllowanceSummary({ total = 0, used = 0, planned = 0, autonomo = false, className }) {
  if (autonomo) {
    return (
      <div className={cx('rl-allowance', className)}>
        <Alert tone="info">Como autónomo no tienes días de vacaciones que contar</Alert>
      </div>
    );
  }
  const taken = Math.max(0, used) + Math.max(0, planned);
  const left = Math.max(0, total - taken);
  const share = total > 0 ? Math.min(100, (taken / total) * 100) : 0;
  return (
    <div className={cx('rl-allowance', className)}>
      <div className="rl-allowance__head">
        <p className="rl-allowance__title">{`${left} ${daysWord(left)} ${left === 1 ? 'libre' : 'libres'} de ${total}`}</p>
        {left === 0 && <Label tone="warning" icon="warning">Sin días</Label>}
      </div>
      <LinearProgress label="Días usados y planificados" value={share} valueText={`${Math.min(taken, total)} de ${total}`} />
      <ul className="rl-allowance__legend">
        <li>{`${used} usados`}</li>
        <li>{`${planned} planificados`}</li>
      </ul>
    </div>
  );
}

const hour = (t = '') => String(t).replace(/^0(\d):/, '$1:');

/**
 * The weekly schedule on Settings: seven ListItems, Lunes to Domingo, each
 * with its hours ("9:00 – 17:00") or "Libre". `days`: `{ weekday, from, to, off }`,
 * where `weekday` is 1 (Monday) to 7 (Sunday); 0 is also read as Sunday so
 * `Date#getDay()` values work. A weekday missing from `days` reads "Libre".
 * With `onEdit` each row is a button that calls `onEdit(weekday)` (1-7).
 * An empty `days` shows an EmptyState whose "Añadir horario" calls `onAdd`.
 */
export function WeekSchedule({ days = [], onEdit, onAdd, className }) {
  if (days.length === 0) {
    return (
      <EmptyState
        className={className}
        icon="calendar"
        title="Aún no has puesto tu horario"
        description="Sin horario propio, Relevo supone de lunes a viernes de 9:00 a 17:00. Cámbialo si no es tu caso."
        action={{ label: 'Añadir horario', onClick: onAdd, icon: 'plus' }}
      />
    );
  }
  const byDay = new Map(days.map((d) => [d.weekday === 0 ? 7 : d.weekday, d]));
  return (
    <ul className={cx('rl-week', className)}>
      {WEEKDAYS.map((name, i) => {
        const weekday = i + 1;
        const d = byDay.get(weekday);
        const working = d && !d.off && d.from && d.to;
        return (
          <li key={name} className="rl-week__item">
            <ListItem
              title={name}
              detail={working ? `${hour(d.from)} – ${hour(d.to)}` : 'Libre'}
              onClick={onEdit ? () => onEdit(weekday) : undefined}
            />
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The care circle on the Team screen: the kids' AvatarGroup ("Niños") on top,
 * then one Section per tier (Familia, Cuidadores) listing each person with
 * their avatar, name and relation. A tier with no people is skipped; when
 * every tier is empty an EmptyState "Tu equipo está vacío" takes their place
 * (its "Añadir contacto" calls `onAdd`).
 * `kids`: `{ name, photo }`. `tiers`: `{ label, people: [{ name, relation, person }] }`,
 * where `person` is the Avatar colour (me, partner, person3, person4, neutral).
 */
export function CareCircle({ kids = [], tiers = [], headingLevel = 2, onAdd, className }) {
  const filled = tiers.filter((t) => t.people?.length > 0);
  return (
    <div className={cx('rl-circle', className)}>
      {kids.length > 0 && (
        <AvatarGroup
          className="rl-circle__kids"
          label="Niños"
          size={48}
          people={kids.map((k) => ({ name: k.name, src: k.photo || undefined, person: 'kid' }))}
        />
      )}
      {filled.length === 0 ? (
        <EmptyState
          icon="users"
          title="Tu equipo está vacío"
          description="Todavía no hay contactos. Añade a quien pueda quedarse con los niños: abuelos, tíos, canguro…"
          action={onAdd ? { label: 'Añadir contacto', onClick: onAdd, icon: 'user-plus' } : undefined}
        />
      ) : (
        filled.map((tier) => (
          <Section key={tier.label} title={tier.label} headingLevel={headingLevel}>
            <ul className="rl-circle__list">
              {tier.people.map((p, i) => (
                <li key={`${p.name}-${i}`} className="rl-circle__item">
                  <ListItem
                    media={<Avatar name={p.name} person={p.person ?? 'neutral'} aria-hidden="true" />}
                    title={p.name}
                    detail={p.relation}
                  />
                </li>
              ))}
            </ul>
          </Section>
        ))
      )}
    </div>
  );
}
