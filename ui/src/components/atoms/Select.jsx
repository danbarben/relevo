import { Icon } from './Icon.jsx';
import { cx, useId } from '../../utils.js';

/**
 * A native select styled as a field, for one choice among many. Same anatomy
 * as TextField; the native element keeps the phone's own picker.
 * `options` is a list of `{ value, label }`.
 */
export function Select({ label, help, error, options = [], variant = 'outlined', size = 'md', id, disabled, className, ...rest }) {
  const inputId = useId(id, 'sel');
  const helpId = `${inputId}-help`;
  return (
    <div className={cx('rl-field', variant === 'filled' && 'rl-field--filled', size === 'sm' && 'rl-field--sm', error && 'rl-field--error', disabled && 'rl-field--disabled', className)}>
      <label className="rl-field__label" htmlFor={inputId}>{label}</label>
      <div className="rl-field__box">
        <select id={inputId} className="rl-field__input" disabled={disabled} aria-invalid={error || undefined} aria-describedby={help ? helpId : undefined} {...rest}>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <Icon name="chevron-down" size={20} className="rl-field__chevron" />
      </div>
      {help && <p className="rl-field__help" id={helpId}>{help}</p>}
    </div>
  );
}
