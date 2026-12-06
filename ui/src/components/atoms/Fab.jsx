import { Icon } from './Icon.jsx';
import { cx } from '../../utils.js';

/**
 * The floating action button for the one creation action on a screen
 * ("Añadir"). One per screen, bottom right, above the safe area. Without
 * `extended`, `label` is used as the accessible name only.
 */
export function Fab({ icon = 'plus', label, extended = false, tone = 'primary', size = 'md', className, ...rest }) {
  return (
    <button
      type="button"
      aria-label={extended ? undefined : label}
      className={cx('rl-fab', tone !== 'primary' && `rl-fab--${tone}`, size === 'sm' && 'rl-fab--sm', extended && 'rl-fab--extended', className)}
      {...rest}
    >
      <Icon name={icon} size={24} />
      {extended && <span className="rl-cap">{label}</span>}
    </button>
  );
}
