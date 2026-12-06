import { useRef, useState } from 'react';
import { Icon } from '../atoms/Icon.jsx';
import { cx, useId } from '../../utils.js';

/**
 * A list of actions or options. Arrow keys, Home and End move between items;
 * Escape calls `onClose`. Items are 44px tall. `items` is a list of
 * `{ label, icon, onClick, danger, checked }` or `{ separator: true }`.
 */
export function Menu({ label, items = [], onClose, className }) {
  const refs = useRef([]);
  const actionable = items.map((it, i) => (it.separator ? null : i)).filter((i) => i !== null);
  const onKey = (e, i) => {
    const pos = actionable.indexOf(i);
    const last = actionable.length - 1;
    const to = { ArrowDown: pos === last ? 0 : pos + 1, ArrowUp: pos === 0 ? last : pos - 1, Home: 0, End: last }[e.key];
    if (e.key === 'Escape') { e.preventDefault(); onClose?.(); return; }
    if (to === undefined) return;
    e.preventDefault();
    refs.current[actionable[to]]?.focus();
  };
  return (
    <ul role="menu" aria-label={label} className={cx('rl-menu', className)}>
      {items.map((it, i) => it.separator ? (
        <li key={`sep-${i}`} role="separator" className="rl-menu__sep" />
      ) : (
        <li key={it.label} role="none">
          <button
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role={it.checked !== undefined ? 'menuitemradio' : 'menuitem'}
            aria-checked={it.checked}
            tabIndex={i === actionable[0] ? 0 : -1}
            className={cx('rl-menu__item', it.danger && 'rl-menu__item--danger')}
            onClick={it.onClick}
            onKeyDown={(e) => onKey(e, i)}
          >
            {it.icon && <Icon name={it.icon} size={20} />}
            <span className="rl-cap">{it.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/**
 * Expandable sections for FAQs and long settings; the open one lifts. Keep
 * titles short and put the summary line in `summary`. `items` is a list of
 * `{ id, title, summary, content }`; `multiple` lets several stay open.
 */
export function Accordion({ items = [], defaultOpen = [], multiple = false, headingLevel = 3, className }) {
  const base = useId(undefined, 'acc');
  const [open, setOpen] = useState(defaultOpen);
  const toggle = (id) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : multiple ? [...o, id] : [id]));
  const H = `h${headingLevel}`;
  return (
    <div className={cx('rl-acc', className)}>
      {items.map((it) => {
        const isOpen = open.includes(it.id);
        return (
          <div key={it.id} className={cx('rl-acc__item', isOpen && 'is-open')}>
            <H className="rl-acc__head">
              <button type="button" className="rl-acc__trigger" aria-expanded={isOpen} aria-controls={`${base}-${it.id}`} id={`${base}-${it.id}-h`} onClick={() => toggle(it.id)}>
                <span className="rl-acc__titles rl-cap">
                  <span className="rl-acc__title">{it.title}</span>
                  {it.summary && <span className="rl-acc__summary">{it.summary}</span>}
                </span>
                <Icon name="chevron-down" size={20} className="rl-acc__chev" />
              </button>
            </H>
            <div id={`${base}-${it.id}`} role="region" aria-labelledby={`${base}-${it.id}-h`} className="rl-acc__panel" hidden={!isOpen}>
              {it.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
