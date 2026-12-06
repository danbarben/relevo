import { cx, useId } from '../../utils.js';

/** A single native radio. Use it inside a `RadioGroup`, which names the group. */
export function Radio({ label, id, disabled, className, ...rest }) {
  const inputId = useId(id, 'rd');
  return (
    <label className={cx('rl-choice', 'rl-choice--radio', disabled && 'rl-choice--disabled', className)} htmlFor={inputId}>
      <span className="rl-choice__control">
        <input id={inputId} type="radio" disabled={disabled} {...rest} />
        <span className="rl-choice__box" aria-hidden="true" />
      </span>
      <span className="rl-cap">{label}</span>
    </label>
  );
}

/**
 * One choice among two to five options, in a `fieldset` with a `legend`. More
 * options belong in a Select. `options` is a list of `{ value, label, disabled }`.
 */
export function RadioGroup({ legend, name, options = [], value, defaultValue, onChange, className }) {
  const groupName = useId(name, 'rg');
  return (
    <fieldset className={cx('rl-choice-group', className)}>
      {legend && <legend>{legend}</legend>}
      {options.map((o) => (
        <Radio
          key={o.value}
          name={groupName}
          value={o.value}
          label={o.label}
          disabled={o.disabled}
          {...(value !== undefined ? { checked: value === o.value, onChange: () => onChange?.(o.value) } : { defaultChecked: defaultValue === o.value, onChange: () => onChange?.(o.value) })}
        />
      ))}
    </fieldset>
  );
}
