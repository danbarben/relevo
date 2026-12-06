import { Icon } from './Icon.jsx';
import { cx, useId } from '../../utils.js';

/**
 * A labelled text input. The label sits above the field so it never collides
 * with the value. 48 high (`md`) or 40 (`sm`); `error` turns the border and the
 * help text red, and the help text then says what to fix.
 */
export function TextField({ label, help, error, variant = 'outlined', size = 'md', icon, id, disabled, className, ...rest }) {
  const inputId = useId(id, 'tf');
  const helpId = `${inputId}-help`;
  return (
    <div className={cx('rl-field', variant === 'filled' && 'rl-field--filled', size === 'sm' && 'rl-field--sm', error && 'rl-field--error', disabled && 'rl-field--disabled', className)}>
      <label className="rl-field__label" htmlFor={inputId}>{label}</label>
      <div className="rl-field__box">
        {icon && <Icon name={icon} size={20} />}
        <input
          id={inputId}
          className="rl-field__input"
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={help ? helpId : undefined}
          {...rest}
        />
      </div>
      {help && (
        <p className="rl-field__help" id={helpId}>
          {error && <Icon name="error" size={16} />}
          {help}
        </p>
      )}
    </div>
  );
}
