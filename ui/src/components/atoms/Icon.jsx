import { ICON_PATHS } from '../icon-paths.js';
import { cx } from '../../utils.js';

/**
 * A 24-grid stroke icon drawn in `currentColor`. It inherits colour from its
 * parent: set `color` on the parent, never a fill. Decorative by default;
 * pass `title` when the icon carries meaning on its own.
 */
export function Icon({ name, size = 20, title, className, ...rest }) {
  const paths = ICON_PATHS[name] || [];
  return (
    <svg
      className={cx('rl-icon', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      {...rest}
    >
      {title && <title>{title}</title>}
      {paths.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
