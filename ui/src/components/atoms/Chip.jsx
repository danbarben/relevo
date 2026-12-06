import { Icon } from './Icon.jsx';
import { Avatar } from './Avatar.jsx';
import { cx } from '../../utils.js';

/**
 * A compact choice, filter or entity. With `onClick` it is a toggle button
 * (`selected` sets aria-pressed); with `onDelete` it is a removable value
 * (a person, a filter) with its own "remove" button.
 */
export function Chip({ label, variant = 'outlined', icon, person, selected, onClick, onDelete, className, ...rest }) {
  const lead = person ? (
    <Avatar name={label} person={person} size={24} />
  ) : (icon || selected) ? (
    <Icon name={selected && !icon ? 'check' : icon} size={16} />
  ) : null;
  const classes = cx('rl-chip', variant === 'filled' && 'rl-chip--filled', person && 'rl-chip--has-avatar', className);
  if (onDelete) {
    return (
      <span className={classes} {...rest}>
        {lead}
        <span className="rl-cap">{label}</span>
        <button type="button" className="rl-chip__delete" aria-label={`Quitar ${label}`} onClick={onDelete}>
          <Icon name="close" size={16} />
        </button>
      </span>
    );
  }
  return (
    <button type="button" className={classes} aria-pressed={selected ?? undefined} onClick={onClick} {...rest}>
      {lead}
      <span className="rl-cap">{label}</span>
    </button>
  );
}
