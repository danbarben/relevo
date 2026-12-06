import { useState } from 'react';
import { Icon } from './Icon.jsx';
import { cx } from '../../utils.js';

/**
 * A five-star score, interactive or read-only. For rating a carer or a day.
 * Read-only ratings announce "N de 5"; interactive stars are 44px buttons.
 */
export function Rating({ value, defaultValue = 0, max = 5, readOnly = false, onChange, label = 'Valoración', className }) {
  const [inner, setInner] = useState(defaultValue);
  const v = value ?? inner;
  const stars = Array.from({ length: max }, (_, i) => i + 1);
  if (readOnly) {
    return (
      <span className={cx('rl-rating', 'rl-rating--readonly', className)} role="img" aria-label={`${label}: ${v} de ${max}`}>
        {stars.map((n) => <span key={n} className={cx('rl-rating__star', n <= v && 'is-on')}><Icon name="star" size={20} /></span>)}
      </span>
    );
  }
  return (
    <span className={cx('rl-rating', className)} role="group" aria-label={label}>
      {stars.map((n) => (
        <button
          key={n}
          type="button"
          className={cx('rl-rating__star', n <= v && 'is-on')}
          aria-label={`${n} de ${max}`}
          aria-pressed={n === v}
          onClick={() => { setInner(n); onChange?.(n); }}
        >
          <Icon name="star" size={24} />
        </button>
      ))}
    </span>
  );
}
