import { useId } from 'react';
import { Icon } from '../atoms/Icon.jsx';
import { Avatar } from '../atoms/Avatar.jsx';
import { Label } from '../atoms/Label.jsx';
import { Card } from '../organisms/Surfaces.jsx';
import { cx } from '../../utils.js';

/**
 * One row of a list: contacts, kids, schedule entries, notifications.
 * `media` (an Avatar or Icon) leads, `title` is one line with an ellipsis,
 * `detail` sits under it, `trailing` (a Label, a time) closes the row.
 * With `onClick` the row is a <button>, with `href` an <a>, otherwise a <div>.
 * A clickable row is named by its title, described by its detail and trailing
 * content (a button's children are otherwise presentational), and ends in
 * a chevron so the affordance never depends on colour. Min height 56px.
 * `media` and `trailing` sit inside the button or link: keep them non-interactive.
 */
export function ListItem({ media, title, detail, trailing, onClick, href, className }) {
  const id = useId();
  const titleId = `${id}-title`;
  const detailId = `${id}-detail`;
  const trailingId = `${id}-trailing`;
  const clickable = Boolean(onClick || href);
  const Tag = onClick ? 'button' : href ? 'a' : 'div';
  const tagProps = onClick
    ? { type: 'button', onClick }
    : href
      ? { href }
      : {};
  const a11y = clickable
    ? {
        'aria-labelledby': titleId,
        'aria-describedby': [detail && detailId, trailing && trailingId].filter(Boolean).join(' ') || undefined,
      }
    : {};
  return (
    <Tag className={cx('rl-listitem', clickable && 'rl-listitem--clickable', className)} {...tagProps} {...a11y}>
      {media && <span className="rl-listitem__media">{media}</span>}
      <span className="rl-listitem__text">
        <span id={titleId} className="rl-listitem__title" title={typeof title === 'string' ? title : undefined}>{title}</span>
        {detail && <span id={detailId} className="rl-listitem__detail">{detail}</span>}
      </span>
      {trailing && <span id={trailingId} className="rl-listitem__trailing">{trailing}</span>}
      {clickable && <Icon name="chevron-right" className="rl-listitem__chev" />}
    </Tag>
  );
}

/**
 * A child's card: avatar (photo or initials on the kid colour), name as an
 * ellipsized h3, the school (or "Sin calendario escolar" when there is none),
 * and the next event as a Label. With `onClick` the whole card is tappable.
 * The avatar is hidden from assistive tech: the h3 already says the name.
 */
export function KidCard({ name, school, photo, next, onClick, className }) {
  return (
    <Card
      className={cx('rl-kidcard', className)}
      media={<Avatar name={name} src={photo || undefined} person="kid" size={48} aria-hidden="true" />}
      title={<span className="rl-kidcard__name" title={name}>{name}</span>}
      subtitle={school ?? 'Sin calendario escolar'}
      onClick={onClick}
    >
      {next && <Label icon="calendar">{next}</Label>}
    </Card>
  );
}
