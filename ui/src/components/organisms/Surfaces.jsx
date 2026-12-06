import { Icon } from '../atoms/Icon.jsx';
import { IconButton } from '../atoms/IconButton.jsx';
import { Button } from '../atoms/Button.jsx';
import { Checkbox } from '../atoms/Checkbox.jsx';
import { Badge } from '../atoms/Badge.jsx';
import { Avatar, initialsOf } from '../atoms/Avatar.jsx';
import { cx } from '../../utils.js';

/**
 * A surface for one subject: header, body, footer. Radius 16. `elevated` is
 * the default; `outlined` and `sunken` sit flatter; `hero` is the crimson card
 * that leads the summary. `milestone` (yellow to coral) celebrates an
 * achievement, once per screen; `feature` (soft coral, yellow and mint tints)
 * introduces something new or leads a section. `media` goes before the titles (an Avatar), `action`
 * after them (an IconButton), `footer` holds buttons.
 * A clickable card is a toggle (aria-pressed) only when `selected` is given.
 */
export function Card({ variant = 'elevated', title, subtitle, media, action, footer, selected, onClick, children, className }) {
  // A clickable card stays an <article>; its title becomes the button and
  // stretches over the whole card, so headings never sit inside a button.
  return (
    <article className={cx('rl-card', variant !== 'elevated' && `rl-card--${variant}`, onClick && 'rl-card--interactive', selected && 'rl-card--selected', className)}>
      {(title || media || action) && (
        <header className="rl-card__head">
          {media}
          <div className="rl-card__titles">
            {title && (
              <h3 className="rl-card__title">
                {onClick ? <button type="button" className="rl-card__link" aria-pressed={selected ?? undefined} onClick={onClick}>{title}</button> : title}
              </h3>
            )}
            {subtitle && <p className="rl-card__sub">{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      {children && <div className="rl-card__body">{children}</div>}
      {footer && <footer className="rl-card__foot">{footer}</footer>}
    </article>
  );
}

/**
 * A data table with a sunken head row and dashed row lines. Numbers are
 * tabular and right-aligned (`numeric` columns). With `selectable`, each row
 * gets a checkbox and `selected` lists the chosen row keys.
 * `columns`: `{ key, label, numeric }`; `rows`: objects with an `id`.
 */
export function Table({ caption, columns = [], rows = [], selectable = false, selected = [], onSelect, className }) {
  const toggle = (id) => onSelect?.(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);
  return (
    <div className={cx('rl-table-wrap', className)}>
      <table className="rl-table">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {selectable && <th className="rl-table__check"><span className="rl-sr-only">Seleccionar</span></th>}
            {columns.map((c) => <th key={c.key} scope="col" className={c.numeric ? 'is-num' : undefined}>{c.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} aria-selected={selectable ? selected.includes(r.id) : undefined}>
              {selectable && <td className="rl-table__check"><Checkbox label={<span className="rl-sr-only">{`Seleccionar ${r[columns[0]?.key]}`}</span>} checked={selected.includes(r.id)} onChange={() => toggle(r.id)} /></td>}
              {columns.map((c, i) => i === 0
                ? <th key={c.key} scope="row">{r[c.key]}</th>
                : <td key={c.key} className={c.numeric ? 'is-num' : undefined}>{r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * The top bar: menu, title with subtitle, actions. Blends with the cream page
 * by default; `surface` gives it the white surface and a hairline. Keep two or
 * three actions; the rest go in a Menu. The title ends in an ellipsis before
 * anything else moves. `actions` is a list of `{ icon, label, onClick }`;
 * an action with `badge` (text such as "3" or "99+") wears a Badge, read as
 * `badgeLabel` ("3 notificaciones sin leer"). `account` ends the bar with the
 * signed-in person's avatar as a button that opens a dialog sheet:
 * `{ name, person = 'me', src, label, onClick, expanded }`.
 * It renders a `<header>` (a banner); pass `as="div"` for any second bar on a page.
 */
export function AppBar({ title, subtitle, onMenu, onBack, actions = [], account, variant = 'page', sticky = false, as: Tag = 'header', className }) {
  // The initials are the button's visible text (no photo), so the name starts with them: "Mi cuenta: DH".
  const accountName = account && (account.src ? account.label : `${account.label}: ${initialsOf(account.name)}`);
  return (
    <Tag className={cx('rl-appbar', variant === 'surface' && 'rl-appbar--surface', sticky && 'rl-appbar--sticky', className)}>
      {onBack && <IconButton icon="chevron-left" label="Atrás" onClick={onBack} />}
      {onMenu && <IconButton icon="menu" label="Menú" onClick={onMenu} />}
      <div className="rl-appbar__titles">
        <h1 className="rl-appbar__title">{title}</h1>
        {subtitle && <p className="rl-appbar__sub">{subtitle}</p>}
      </div>
      {(actions.length > 0 || account) && (
        <div className="rl-appbar__actions">
          {actions.map(({ badge, badgeLabel, ...a }) => (badge
            ? <Badge key={a.label} count={badge} label={badgeLabel}><IconButton {...a} /></Badge>
            : <IconButton key={a.label} {...a} />))}
          {account && (
            <button
              type="button"
              className="rl-iconbtn rl-iconbtn--standard"
              aria-label={accountName}
              title={account.label}
              aria-haspopup="dialog"
              aria-expanded={account.expanded ?? false}
              onClick={account.onClick}
            >
              <Avatar name={account.name} person={account.person ?? 'me'} src={account.src} size={32} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </Tag>
  );
}

/**
 * What a screen shows before it has content: name what will appear here and
 * give the first action. No apology, no illustration of people.
 */
export function EmptyState({ icon = 'calendar', title, description, action, className }) {
  return (
    <section className={cx('rl-empty', className)}>
      <span className="rl-empty__art" aria-hidden="true"><Icon name={icon} size={32} /></span>
      <h2 className="rl-empty__title">{title}</h2>
      {description && <p className="rl-empty__desc">{description}</p>}
      {action && <div className="rl-empty__action"><Button startIcon={action.icon} onClick={action.onClick}>{action.label}</Button></div>}
    </section>
  );
}

/**
 * A promotional or onboarding strip. Tones: `accent` (coral tint, default),
 * `primary` (crimson) and `neutral` (white). One banner per screen; `onClose`
 * makes it dismissible.
 */
export function Banner({ tone = 'accent', eyebrow, title, description, action, onClose, className }) {
  return (
    <section className={cx('rl-banner', tone !== 'accent' && `rl-banner--${tone}`, className)}>
      <div className="rl-banner__text">
        {eyebrow && <p className="rl-banner__eyebrow">{eyebrow}</p>}
        <h2 className="rl-banner__title">{title}</h2>
        {description && <p className="rl-banner__desc">{description}</p>}
        {action && <div className="rl-banner__action"><Button startIcon={action.icon} onClick={action.onClick}>{action.label}</Button></div>}
      </div>
      {onClose && <IconButton icon="close" label="Cerrar" className="rl-banner__close" onClick={onClose} />}
    </section>
  );
}
