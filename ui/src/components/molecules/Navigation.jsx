import { useRef, useState } from 'react';
import { Icon } from '../atoms/Icon.jsx';
import { IconButton } from '../atoms/IconButton.jsx';
import { cx, useId } from '../../utils.js';

/**
 * Tabs with an optional count. The active tab is bold with a coral underline.
 * Arrow keys, Home and End move between tabs (automatic activation).
 * `tabs` is a list of `{ value, label, count, alert, content }`.
 */
export function Tabs({ label, tabs = [], value, defaultValue, onChange, className }) {
  const base = useId(undefined, 'tabs');
  const [inner, setInner] = useState(defaultValue ?? tabs[0]?.value);
  const current = value ?? inner;
  const refs = useRef([]);
  const select = (v) => { setInner(v); onChange?.(v); };
  const onKey = (e, i) => {
    const last = tabs.length - 1;
    const to = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    refs.current[to]?.focus();
    select(tabs[to].value);
  };
  const active = tabs.find((t) => t.value === current);
  return (
    <div className={cx('rl-tabs', className)}>
      <div role="tablist" aria-label={label} className="rl-tabs__list">
        {tabs.map((t, i) => (
          <button
            key={t.value}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${base}-tab-${t.value}`}
            aria-controls={`${base}-panel-${t.value}`}
            aria-selected={t.value === current}
            tabIndex={t.value === current ? 0 : -1}
            className="rl-tab"
            onClick={() => select(t.value)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="rl-cap">{t.label}</span>
            {t.count !== undefined && <span className={cx('rl-tab__count', t.alert && 'rl-tab__count--alert')}><span className="rl-cap">{t.count}</span></span>}
          </button>
        ))}
      </div>
      {active?.content !== undefined && (
        <div role="tabpanel" id={`${base}-panel-${active.value}`} aria-labelledby={`${base}-tab-${active.value}`} className="rl-tabs__panel" tabIndex={0}>
          {active.content}
        </div>
      )}
    </div>
  );
}

/**
 * The path to the current page; the last item is not a link. For desktop
 * pages two or more levels deep. `items` is a list of `{ label, href, icon }`.
 */
export function Breadcrumbs({ items = [], label = 'Ruta', className }) {
  return (
    <nav aria-label={label} className={cx('rl-crumbs', className)}>
      <ol>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.label}>
              {last ? (
                <span aria-current="page">{it.label}</span>
              ) : (
                <a href={it.href}>{it.icon && <Icon name={it.icon} size={16} />}{it.label}</a>
              )}
              {!last && <Icon name="chevron-right" size={16} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * The calendar's month stepper: ‹ Diciembre 2026 ›. Two 40px round outlined
 * buttons around the month (Castoro) and the year; they dim at `canPrev` /
 * `canNext` limits. `onMenu` adds the calendar-view menu button. The title is
 * announced politely when it changes, and stays on the true centre of the row
 * (over the calendar's middle column) even with the menu button on one side.
 */
export function MonthStepper({ month, year, onPrev, onNext, canPrev = true, canNext = true, onMenu, prevLabel = 'Mes anterior', nextLabel = 'Mes siguiente', className }) {
  return (
    <div className={cx('rl-mstep', className)}>
      <div className="rl-mstep__side">
        {onMenu && <IconButton icon="menu" label="Vista del calendario" variant="outlined" onClick={onMenu} aria-haspopup="menu" />}
        <IconButton icon="chevron-left" label={prevLabel} variant="outlined" onClick={onPrev} disabled={!canPrev} />
      </div>
      <h2 className="rl-mstep__title" aria-live="polite"><span className="rl-cap">{month}<small>{year}</small></span></h2>
      <div className="rl-mstep__side rl-mstep__side--end">
        <IconButton icon="chevron-right" label={nextLabel} variant="outlined" onClick={onNext} disabled={!canNext} />
      </div>
    </div>
  );
}

/** Numbered pages, for long lists on desktop. Shows first, last and a window around the current page. */
export function Pagination({ count, page, onChange, label = 'Páginas', className }) {
  const pages = [];
  for (let p = 1; p <= count; p++) if (p === 1 || p === count || Math.abs(p - page) <= 1) pages.push(p);
  const withGaps = pages.flatMap((p, i) => (i && p - pages[i - 1] > 1 ? ['…', p] : [p]));
  return (
    <nav aria-label={label} className={cx('rl-pages', className)}>
      <IconButton icon="chevron-left" label="Página anterior" disabled={page <= 1} onClick={() => onChange?.(page - 1)} />
      {withGaps.map((p, i) => p === '…'
        ? <span key={`gap-${i}`} aria-hidden="true">…</span>
        : <button key={p} type="button" className="rl-pages__btn" aria-current={p === page ? 'page' : undefined} aria-label={`Página ${p}`} onClick={() => onChange?.(p)}><span className="rl-cap">{p}</span></button>)}
      <IconButton icon="chevron-right" label="Página siguiente" disabled={page >= count} onClick={() => onChange?.(page + 1)} />
    </nav>
  );
}

/**
 * Onboarding dots: where you are in a short sequence. With `onChange` each dot
 * is a button with its own 44x44 target; without it the dots are one image
 * ("Pasos: paso 2 de 4"), not dead buttons.
 */
export function PageDots({ count, current = 0, onChange, label = 'Pasos', className }) {
  if (!onChange) {
    return (
      <div className={cx('rl-dots', className)} role="img" aria-label={`${label}: paso ${current + 1} de ${count}`}>
        {Array.from({ length: count }, (_, i) => <span key={i} className="rl-dots__dot" aria-current={i === current ? 'step' : undefined} />)}
      </div>
    );
  }
  return (
    <div className={cx('rl-dots rl-dots--tap', className)} role="group" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" className="rl-dots__tap" aria-label={`Paso ${i + 1} de ${count}`} aria-current={i === current ? 'step' : undefined} onClick={() => onChange(i)}>
          <span className="rl-dots__dot" aria-current={i === current ? 'step' : undefined} />
        </button>
      ))}
    </div>
  );
}

/**
 * Numbered steps for a short guided flow (onboarding, inviting the family).
 * Done steps show a check; the active one is outlined in the primary colour.
 */
export function Stepper({ steps = [], active = 0, label = 'Progreso', className }) {
  return (
    <ol className={cx('rl-stepper', className)} aria-label={label}>
      {steps.map((s, i) => (
        <li key={s} className={cx('rl-step', i < active && 'is-done', i === active && 'is-active')} aria-current={i === active ? 'step' : undefined}>
          <span className="rl-step__dot" aria-hidden="true">{i < active ? <Icon name="check" size={16} /> : <span className="rl-cap">{i + 1}</span>}</span>
          <span>{s}{i < active && <span className="rl-sr-only"> (hecho)</span>}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * A navigation row: icon, label, optional count. Active on the coral tint with
 * bold text (aria-current). `mini` stacks the icon over a small label.
 */
export function NavItem({ icon, label, count, active = false, mini = false, href, className, ...rest }) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag href={href} type={href ? undefined : 'button'} className={cx('rl-navitem', mini && 'rl-navitem--mini', className)} aria-current={active ? 'page' : undefined} {...rest}>
      {icon && <Icon name={icon} size={mini ? 22 : 20} />}
      <span className="rl-navitem__label rl-cap">{label}</span>
      {count !== undefined && !mini && <span className="rl-navitem__count"><span className="rl-cap">{count}</span></span>}
    </Tag>
  );
}
