import { cx, useId } from '../../utils.js';

/**
 * An on/off setting that applies at once ("Avisarme el día antes"). If the
 * change needs a Save, use a Checkbox instead. Track 40 × 24, touch target 44.
 */
export function Switch({ label, id, disabled, className, ...rest }) {
  const inputId = useId(id, 'sw');
  return (
    <label className={cx('rl-switch', disabled && 'rl-switch--disabled', className)} htmlFor={inputId}>
      <span className="rl-switch__control">
        <input id={inputId} type="checkbox" role="switch" disabled={disabled} {...rest} />
        <span className="rl-switch__track" aria-hidden="true" />
      </span>
      <span className="rl-cap">{label}</span>
    </label>
  );
}
