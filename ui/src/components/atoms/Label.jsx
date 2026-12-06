import { Icon } from './Icon.jsx';
import { cx } from '../../utils.js';

/**
 * A 24px status tag: one or two words of state beside a name ("Cubierto",
 * "Sin cubrir"). Status, never decoration. The word carries the meaning, so
 * colour is never the only signal.
 */
export function Label({ tone = 'neutral', variant = 'soft', icon, dot = false, children, className, ...rest }) {
  return (
    <span className={cx('rl-label', tone !== 'neutral' && `rl-label--${tone}`, variant !== 'soft' && `rl-label--${variant}`, className)} {...rest}>
      {dot && <span className="rl-label__dot" aria-hidden="true" />}
      {icon && <Icon name={icon} size={14} />}
      <span className="rl-cap">{children}</span>
    </span>
  );
}
