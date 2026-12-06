import { Children, cloneElement, isValidElement, useState } from 'react';
import { Avatar } from '../atoms/Avatar.jsx';
import { ToggleButton } from '../atoms/ToggleButton.jsx';
import { cx, useId } from '../../utils.js';

/**
 * Buttons joined into one control for closely related actions. The group
 * passes `variant` (secondary by default) and `size` down to its Button children.
 */
export function ButtonGroup({ label, variant = 'secondary', size, fullWidth = false, children, className }) {
  return (
    <div role="group" aria-label={label} className={cx('rl-btngroup', fullWidth && 'rl-btngroup--full', className)}>
      {Children.map(children, (child) => isValidElement(child) ? cloneElement(child, { variant, ...(size && { size }), ...child.props }) : child)}
    </div>
  );
}

/**
 * A segmented control for choosing a view or a small exclusive filter
 * ("Mes · Semana · Día"). `options` is a list of `{ value, label, icon }`.
 * `multiple` lets several be on. Selected items take the coral accent.
 *
 * Built from ToggleButton. `variant="tiles"` makes equal tiles with a 16px radius for choosing what a
 * day is (vacation, unpaid leave, ask for a carer). Each option can add
 * `line: { kind, mod }` to preview the calendar line it will draw. A selected
 * tile shows a coral tint, a 2px coral edge and bold text, so colour
 * is never the only cue.
 *
 * `variant="round"` makes 36px round toggles, each in a 44px hit area (8px
 * apart), that wrap to a new row when the width runs out: for one-letter
 * options such as the weekdays (L M X J V S D). Give such options an
 * `ariaLabel` ("Lunes") so each button is named in full, and keep the letter
 * shown inside that name ("Miércoles (X)") for speech input (WCAG 2.5.3);
 * any variant passes it on.
 *
 * `showLabel` prints `label` above the group in the field-label style, so the
 * group reads like the form fields around it ("Qué días" in a form); the
 * group is then named by that visible label.
 */
export function ToggleButtonGroup({ label, options = [], value, defaultValue, onChange, multiple = false, fullWidth = false, variant = 'segmented', showLabel = false, className }) {
  const labelId = useId(undefined, 'tbg');
  const [inner, setInner] = useState(defaultValue ?? (multiple ? [] : options[0]?.value));
  const current = value ?? inner;
  const isOn = (v) => (multiple ? current.includes(v) : current === v);
  const pick = (v) => {
    const next = multiple ? (isOn(v) ? current.filter((x) => x !== v) : [...current, v]) : v;
    setInner(next);
    onChange?.(next);
  };
  // Single choice: pressing the one that is on keeps it on.
  const set = (v) => (on) => { if (!multiple && !on) return; pick(v); };
  const tiles = variant === 'tiles';
  const round = variant === 'round';
  const group = (
    <div
      role="group"
      {...(showLabel ? { 'aria-labelledby': labelId } : { 'aria-label': label })}
      className={cx(tiles ? 'rl-tiles' : round ? 'rl-rounds' : 'rl-toggle', !tiles && !round && fullWidth && 'rl-toggle--full', !showLabel && className)}
    >
      {options.map((o) => (
        <ToggleButton key={o.value} variant={tiles ? 'tile' : round ? 'round' : 'segment'} icon={o.icon} line={o.line} disabled={o.disabled} pressed={isOn(o.value)} onChange={set(o.value)} aria-label={o.ariaLabel}>
          {o.label}
        </ToggleButton>
      ))}
    </div>
  );
  if (!showLabel) return group;
  return (
    <div className={cx('rl-field', className)}>
      <span id={labelId} className="rl-field__label">{label}</span>
      {group}
    </div>
  );
}

/**
 * Overlapping avatars for the people on a day or a task. Past `max`, the last
 * slot becomes "+N". `people` is a list of `{ name, person, src }`.
 */
export function AvatarGroup({ people = [], max = 4, size = 40, label = 'Personas', className }) {
  const shown = people.length > max ? people.slice(0, max - 1) : people;
  const rest = people.length - shown.length;
  return (
    <div className={cx('rl-avgroup', className)} role="group" aria-label={label} style={{ '--s': `${size}px` }}>
      {shown.map((p) => <Avatar key={p.name} {...p} size={size} ring={people.length > 1} />)}
      {rest > 0 && <Avatar name={`${rest} más`} initials={`+${rest}`} person="neutral" size={size} ring />}
    </div>
  );
}
