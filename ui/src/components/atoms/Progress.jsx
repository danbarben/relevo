import { cx } from '../../utils.js';

/**
 * An 8px bar for progress, with an optional label and percentage. Determinate
 * when the share is known ("28 de 60 días"); indeterminate while loading.
 */
export function LinearProgress({ label, value = 0, valueText, tone = 'primary', indeterminate = false, className }) {
  return (
    <div className={cx('rl-lprog', tone !== 'primary' && `rl-lprog--${tone}`, className)}>
      {label && !indeterminate && (
        <div className="rl-lprog__head"><span>{label}</span><span>{valueText ?? `${Math.round(value)}%`}</span></div>
      )}
      <div
        className={cx('rl-lprog__track', indeterminate && 'is-indeterminate')}
        role="progressbar"
        aria-label={label || 'Cargando'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={indeterminate ? undefined : Math.round(value)}
        aria-valuetext={indeterminate ? undefined : valueText}
      >
        <span className="rl-lprog__bar" style={indeterminate ? undefined : { width: `${value}%` }} />
      </div>
    </div>
  );
}

/**
 * A ring for progress or loading. Indeterminate for waits under a few seconds;
 * determinate with `showValue` for a share.
 */
export function CircularProgress({ value = 0, size = 48, indeterminate = false, showValue = false, label = 'Cargando', className }) {
  const r = 20;
  const c = 2 * Math.PI * r;
  const offset = indeterminate ? c * 0.7 : c * (1 - value / 100);
  return (
    <span
      className={cx('rl-cprog', indeterminate && 'is-indeterminate', className)}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={indeterminate ? undefined : Math.round(value)}
    >
      <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
        <circle className="rl-cprog__track" cx="24" cy="24" r={r} fill="none" strokeWidth="4" />
        <circle className="rl-cprog__bar" cx="24" cy="24" r={r} fill="none" strokeWidth="4" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} />
      </svg>
      {showValue && !indeterminate && <span className="rl-cprog__value">{Math.round(value)}%</span>}
    </span>
  );
}
