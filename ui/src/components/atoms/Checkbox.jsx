import { Icon } from './Icon.jsx';
import { cx, useId } from '../../utils.js';

/**
 * A native checkbox with a 20px box and a 44px touch target. For independent
 * yes/no choices and multi-select lists. Pass `checked` + `onChange` to control
 * it, or `defaultChecked` to leave it uncontrolled.
 */
export function Checkbox({ label, id, disabled, className, ...rest }) {
  const inputId = useId(id, 'cb');
  return (
    <label className={cx('rl-choice', disabled && 'rl-choice--disabled', className)} htmlFor={inputId}>
      <span className="rl-choice__control">
        <input id={inputId} type="checkbox" disabled={disabled} {...rest} />
        <span className="rl-choice__box" aria-hidden="true"><Icon name="check" size={14} /></span>
      </span>
      <span className="rl-cap">{label}</span>
    </label>
  );
}
