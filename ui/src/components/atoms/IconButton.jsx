import { Icon } from './Icon.jsx';
import { cx } from '../../utils.js';

/**
 * An icon-only action. `label` is required: it becomes the accessible name and
 * the native tooltip. For secondary actions in bars, cards and rows.
 */
export function IconButton({ icon, label, variant = 'standard', size = 'md', tone = 'neutral', className, ...rest }) {
  const iconSize = size === 'sm' ? 18 : size === 'lg' ? 24 : 20;
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cx('rl-iconbtn', `rl-iconbtn--${variant}`, size !== 'md' && `rl-iconbtn--${size}`, tone !== 'neutral' && `rl-iconbtn--${tone}`, className)}
      {...rest}
    >
      <Icon name={icon} size={iconSize} />
    </button>
  );
}
