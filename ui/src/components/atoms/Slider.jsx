import { useState } from 'react';
import { cx, useId } from '../../utils.js';

/**
 * A range input for a value a person tunes by feel (days, hours). The current
 * value shows in the head; `format` turns it into words ("5 días").
 */
export function Slider({ label, min = 0, max = 100, step = 1, value, defaultValue = min, onChange, format = (v) => v, id, className, ...rest }) {
  const inputId = useId(id, 'sl');
  const [inner, setInner] = useState(defaultValue);
  const v = value ?? inner;
  const pct = `${((v - min) / (max - min)) * 100}%`;
  return (
    <div className={cx('rl-slider', className)}>
      <div className="rl-slider__head">
        <label htmlFor={inputId}>{label}</label>
        <output className="rl-slider__value" htmlFor={inputId}>{format(v)}</output>
      </div>
      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={v}
        aria-valuetext={String(format(v))}
        style={{ '--p': pct }}
        onChange={(e) => { const n = Number(e.target.value); setInner(n); onChange?.(n); }}
        {...rest}
      />
    </div>
  );
}
