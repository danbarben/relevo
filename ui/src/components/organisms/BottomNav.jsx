import { useState } from 'react';
import { Icon } from '../atoms/Icon.jsx';
import { cx } from '../../utils.js';

/**
 * The floating tab bar: up to five sections, one thumb away, 16px above the
 * home indicator. Each section is a 56px square tile, 8px apart, icon and
 * label 4px apart; the bar hugs them (328px for five) with a 24px radius.
 * The glass lets colour through (56-72 % opaque, 20px blur) and catches light
 * on a 1px edge and a top sheen; labels use full ink so they stay readable
 * over anything. Keep labels to one short word (about 8 letters). `solid` (or
 * the user's reduced transparency setting) makes it opaque. The active section
 * takes the coral tint with coral-ink bold text and aria-current.
 * `items` is a list of `{ value, label, icon, badge }`. A badge is read after
 * the label ("Equipo, 2 nuevos"); `badgeLabel` sets the word.
 */
export function BottomNav({ items = [], value, defaultValue, onChange, solid = false, inline = false, label = 'Secciones', badgeLabel = 'nuevos', className }) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  return (
    <nav aria-label={label} className={cx('rl-bnav', solid && 'rl-bnav--solid', inline && 'is-inline', className)}>
      <ul className="rl-bnav__list">
        {items.map((it) => (
          <li key={it.value}>
            <button
              type="button"
              className="rl-bnav__item"
              aria-current={it.value === current ? 'page' : undefined}
              onClick={() => { setInner(it.value); onChange?.(it.value); }}
            >
              <span className="rl-bnav__icon">
                <Icon name={it.icon} size={24} />
                {it.badge ? <span className="rl-bnav__badge" aria-hidden="true"><span className="rl-cap">{it.badge}</span></span> : null}
              </span>
              <span className="rl-cap">{it.label}</span>
              {it.badge ? <span className="rl-sr-only">, {it.badge} {badgeLabel}</span> : null}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
