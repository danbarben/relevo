import { Icon } from './Icon.jsx';
import { cx } from '../../utils.js';

/**
 * The action control, in three levels of emphasis:
 * - `primary`: filled in the main colour. One per view, for the action with the
 *   verb ("Pedir cuidador", "Guardar").
 * - `secondary`: outlined in the softer coral, for the alternative ("Me quedo yo").
 * - `tertiary`: text only, for low-emphasis actions ("Cancelar", "Ver todo").
 *
 * `danger` marks a destructive action ("Eliminar a Lía") in the danger ink, on
 * top of any variant. The label says what is lost, so colour is never the only
 * cue. Pair it with `tertiary` at the end of a screen.
 *
 * Colours come from the `--rl-btn-*` tokens. Heights are 32 / 40 / 48 (48 for
 * medium and large on touch screens); the hit area is at least 44, 48 on touch.
 * Labels are 14px on small buttons and 16px on medium and large.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  startIcon,
  endIcon,
  loading = false,
  fullWidth = false,
  danger = false,
  disabled,
  type = 'button',
  children,
  className,
  ...rest
}) {
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18;
  return (
    <button
      type={type}
      className={cx('rl-btn', `rl-btn--${variant}`, `rl-btn--${size}`, fullWidth && 'rl-btn--full', danger && 'rl-btn--danger', className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="rl-spinner" aria-hidden="true" /> : startIcon && <Icon name={startIcon} size={iconSize} />}
      <span className="rl-cap">{children}</span>
      {endIcon && !loading && <Icon name={endIcon} size={iconSize} />}
    </button>
  );
}
