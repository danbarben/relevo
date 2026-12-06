import { cx } from '../../utils.js';

/**
 * A 20px count or dot pinned to the corner of an icon or avatar. Counts above
 * `max` show as "99+". `label` is the accessible text ("3 avisos").
 */
export function Badge({ count, max = 99, dot = false, tone = 'accent', label, children, className, ...rest }) {
  const hidden = !dot && (count === undefined || count === null || count === 0);
  const shown = typeof count === 'number' && count > max ? `${max}+` : count;
  return (
    <span className={cx('rl-badge', className)} {...rest}>
      {children}
      {!hidden && (
        <span
          className={cx('rl-badge__count', tone !== 'accent' && `rl-badge__count--${tone}`, dot && 'rl-badge__count--dot')}
          role={label ? 'status' : undefined}
          aria-label={label}
        >
          {dot ? null : <span className="rl-cap">{shown}</span>}
        </span>
      )}
    </span>
  );
}
