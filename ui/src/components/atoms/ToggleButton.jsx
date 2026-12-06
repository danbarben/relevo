import { useState } from 'react';
import { Icon } from './Icon.jsx';
import { cx } from '../../utils.js';

/**
 * A button that stays on or off (aria-pressed). Two looks:
 * - `tile` (default): a 96px tile with a 16px radius for choosing what a day
 *   is (vacation, unpaid leave, ask for a carer). `line: { kind, mod }`
 *   previews the calendar line the choice draws. When on, it shows a coral
 *   tint, a 2px coral edge and bold text, so colour is never the only cue.
 *   Labels stay on one line; in a group, tiles wrap to a new row instead.
 * - `segment`: one segment of a ToggleButtonGroup ("Mes · Semana · Día").
 * - `round`: a 36px circle (inset 4px) in a 44px hit area for a one-letter
 *   option (a weekday); name it in full with an `aria-label` that contains
 *   the letter shown ("Miércoles (X)"). When on: coral fill, edge and bold,
 *   as a segment.
 * Pass `pressed` to control it, or `defaultPressed` to let it keep its own state.
 */
export function ToggleButton({ pressed, defaultPressed = false, onChange, icon, line, variant = 'tile', disabled = false, children, className, ...rest }) {
  const [inner, setInner] = useState(defaultPressed);
  const on = pressed ?? inner;
  const toggle = () => { setInner(!on); onChange?.(!on); };
  if (variant === 'round') {
    return (
      <button type="button" className={cx('rl-round', className)} aria-pressed={on} disabled={disabled} onClick={toggle} {...rest}>
        <span className="rl-round__label rl-cap">{children}</span>
      </button>
    );
  }
  if (variant === 'segment') {
    return (
      <button type="button" className={cx('rl-toggle__btn', className)} aria-pressed={on} disabled={disabled} onClick={toggle} {...rest}>
        {icon && <Icon name={icon} size={16} />}
        <span className="rl-cap">{children}</span>
      </button>
    );
  }
  return (
    <button type="button" className={cx('rl-tile', className)} aria-pressed={on} disabled={disabled} onClick={toggle} {...rest}>
      {icon && <Icon name={icon} size={24} />}
      <span className="rl-cap">{children}</span>
      {line && <span className={cx('rl-tile__line', 'rl-line', `rl-line--${line.kind}`, line.mod && `rl-line--${line.mod}`)} aria-hidden="true" />}
    </button>
  );
}
