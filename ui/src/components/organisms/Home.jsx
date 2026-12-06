import { useId, useState } from 'react';
import { Icon } from '../atoms/Icon.jsx';
import { Button } from '../atoms/Button.jsx';
import { LinearProgress } from '../atoms/Progress.jsx';
import { ListItem } from '../molecules/Lists.jsx';
import { EmptyState } from './Surfaces.jsx';
import { cx } from '../../utils.js';

/**
 * The text for a count badge: the number, or "99+" above `max`.
 * The screens' AppBar bell badge uses it.
 * @param {number} n
 * @param {number} [max=99]
 * @returns {string}
 */
export function countLabel(n, max = 99) {
  return n > max ? `${max}+` : String(n);
}

/**
 * The onboarding checklist on the Calendar screen. Its header is one button
 * (`aria-expanded`) that reads "Primeros pasos" and "{done} de {n}", over a
 * progress bar. Each step shows a check and the visually hidden word "Hecho"
 * when done, or an empty ring and its `action` button when not (so state
 * never rests on colour). Renders nothing once every step is done.
 * `items`: `{ key, label, done, action: { label, onClick } }`. Pass `open`
 * and `onToggle` to control it, or `defaultOpen` to let it manage itself.
 */
export function SetupChecklist({ items = [], open, defaultOpen = false, onToggle, className }) {
  const id = useId();
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const isOpen = open ?? ownOpen;
  const done = items.filter((it) => it.done).length;
  const total = items.length;
  if (items.every((it) => it.done)) return null;
  const toggle = () => {
    if (open === undefined) setOwnOpen(!isOpen);
    onToggle?.(!isOpen);
  };
  return (
    <section className={cx('rl-setup', isOpen && 'is-open', className)} aria-labelledby={`${id}-title`}>
      <h2 className="rl-setup__head">
        <button type="button" className="rl-setup__trigger" aria-expanded={isOpen} aria-controls={`${id}-list`} onClick={toggle}>
          <span className="rl-setup__titles">
            <span id={`${id}-title`} className="rl-setup__title">Primeros pasos</span>
            <span className="rl-setup__count rl-cap">{`${done} de ${total}`}</span>
          </span>
          <Icon name="chevron-down" className="rl-setup__chev" />
        </button>
      </h2>
      {/* The trigger already reads the count; the bar is its visual twin. */}
      <div className="rl-setup__progress" aria-hidden="true">
        <LinearProgress value={total ? (done / total) * 100 : 0} />
      </div>
      <ul id={`${id}-list`} className="rl-setup__list" hidden={!isOpen}>
        {items.map((it) => (
          <li key={it.key} className={cx('rl-setup__item', it.done && 'is-done')}>
            <span className="rl-setup__mark" aria-hidden="true">{it.done && <Icon name="check" size={16} />}</span>
            <span className="rl-setup__label">
              {it.done && <span className="rl-sr-only">Hecho: </span>}
              {it.label}
            </span>
            {!it.done && it.action && (
              <Button variant="secondary" size="sm" onClick={it.action.onClick}>{it.action.label}</Button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * The notification list. Unread rows carry a dot and the visually hidden
 * words "Sin leer" (read rows keep an empty slot so titles line up). With
 * `onMarkAll` and something unread, the header offers "Marcar todo como leído".
 * No items shows an EmptyState. `items`: `{ id, title, detail, time, unread,
 * onClick, href }`; rows with `onClick` or `href` are tappable ListItems.
 */
export function NotificationPanel({ items = [], onMarkAll, title = 'Notificaciones', className }) {
  const id = useId();
  const anyUnread = items.some((it) => it.unread);
  return (
    <section className={cx('rl-notif', className)} aria-labelledby={`${id}-title`}>
      <header className="rl-notif__head">
        <h2 id={`${id}-title`} className="rl-notif__title">{title}</h2>
        {onMarkAll && anyUnread && <Button variant="tertiary" size="sm" onClick={onMarkAll}>Marcar todo como leído</Button>}
      </header>
      {items.length === 0 ? (
        <EmptyState icon="bell" title="No tienes notificaciones" />
      ) : (
        <ul className="rl-notif__list">
          {items.map((it) => (
            <li key={it.id} className={cx('rl-notif__item', it.unread && 'is-unread')}>
              <ListItem
                media={<span className="rl-notif__slot" aria-hidden="true">{it.unread && <span className="rl-notif__dot" />}</span>}
                title={it.unread ? <><span className="rl-sr-only">Sin leer: </span>{it.title}</> : it.title}
                detail={it.detail}
                trailing={it.time}
                onClick={it.onClick}
                href={it.href}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
