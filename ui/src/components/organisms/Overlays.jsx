import { useEffect, useRef, useState } from 'react';
import { Button } from '../atoms/Button.jsx';
import { IconButton } from '../atoms/IconButton.jsx';
import { cx, useId } from '../../utils.js';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Modal behaviour shared by Dialog, BottomSheet and Drawer: initial focus, focus trap, Escape, focus return. */
function useModal(open, onClose, trap) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open || !trap) return undefined;
    const back = document.activeElement;
    const el = ref.current;
    (el?.querySelector('[data-autofocus]') || el?.querySelector(FOCUSABLE) || el)?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose?.(); return; }
      if (e.key !== 'Tab' || !el) return;
      const f = [...el.querySelectorAll(FOCUSABLE)];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    el?.addEventListener('keydown', onKey);
    return () => { el?.removeEventListener('keydown', onKey); back?.focus?.(); };
  }, [open, onClose, trap]);
  return ref;
}

const renderActions = (actions) => actions.map((a, i) => (
  <Button key={a.label} variant={a.variant ?? (i === 0 ? 'primary' : 'tertiary')} onClick={a.onClick} fullWidth={a.fullWidth} danger={a.danger} data-autofocus={a.autoFocus || undefined}>{a.label}</Button>
));

/**
 * A modal decision: a title, a short body and at most two actions. Ask one
 * question; the primary button repeats its verb ("Borrar el evento"). On phones
 * prefer a BottomSheet. `inline` renders it inside its container (for docs).
 * `actions` is a list of `{ label, onClick, variant, danger }`, primary first; `danger` marks a destructive verb ("Eliminar") in the danger ink.
 */
export function Dialog({ open = true, title, children, actions = [], onClose, inline = false, className }) {
  const titleId = useId(undefined, 'dlg');
  const ref = useModal(open, onClose, !inline);
  if (!open) return null;
  // Primary first in the prop; rendered last so it sits at the right edge.
  const ordered = actions.map((a, i) => ({ ...a, variant: a.variant ?? (i === 0 ? 'primary' : 'tertiary') })).reverse();
  return (
    <div className={cx('rl-overlay', 'rl-overlay--center', inline && 'is-inline')}>
      <div className="rl-overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div ref={ref} role="dialog" aria-modal={!inline} aria-labelledby={titleId} tabIndex={-1} className={cx('rl-dialog', className)}>
        <h2 id={titleId} className="rl-dialog__title">{title}</h2>
        <div className="rl-dialog__body">{children}</div>
        {actions.length > 0 && <div className="rl-dialog__actions">{renderActions(ordered)}</div>}
      </div>
    </div>
  );
}

/**
 * The phone's modal: slides up from the bottom (the day sheet, choosing who
 * covers, quick forms). Max 88 % of the screen; actions stack full width at the
 * bottom, primary first, within thumb reach.
 * There is no close icon: people close it the usual way, by dragging the grab
 * handle down, tapping outside or pressing Escape. The handle is also a 44px
 * button named "Cerrar", so a screen reader or keyboard can close it too.
 * `variant="cards"` (and `"day"`, used by DaySheet) puts the content in white
 * cards on the cream page colour, 8px apart with 16px side margins.
 * `subtitle` adds a line under the title; `head` replaces the whole title row
 * (then `title` stays as the sheet's accessible name).
 */
export function BottomSheet({ open = true, title, subtitle, head, children, actions = [], onClose, variant = 'default', closeLabel = 'Cerrar', inline = false, className }) {
  const titleId = useId(undefined, 'sheet');
  const ref = useModal(open, onClose, !inline);
  const [drag, setDrag] = useState(0);
  const start = useRef(null);
  const moved = useRef(0);
  if (!open) return null;
  const onDown = (e) => { start.current = e.clientY; moved.current = 0; e.currentTarget.setPointerCapture?.(e.pointerId); };
  const onMove = (e) => {
    if (start.current == null) return;
    moved.current = Math.max(moved.current, Math.abs(e.clientY - start.current));
    setDrag(Math.max(0, e.clientY - start.current));
  };
  const onUp = (e) => {
    if (start.current == null) return;
    const dy = e.clientY - start.current;
    const travel = Math.max(moved.current, Math.abs(dy));
    start.current = null;
    setDrag(0);
    if (dy > 96) onClose?.();
    else if (travel < 4) onClose?.(); // a tap on the handle closes too
  };
  const style = drag ? { transform: `translateY(${drag}px)`, transition: 'none' } : undefined;
  return (
    <div className={cx('rl-overlay', 'rl-overlay--bottom', inline && 'is-inline')}>
      <div className="rl-overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div ref={ref} role="dialog" aria-modal={!inline} aria-labelledby={head ? undefined : titleId} aria-label={head ? title : undefined} tabIndex={-1}
        className={cx('rl-sheet', variant !== 'default' && 'rl-sheet--cards', variant === 'day' && 'rl-sheet--day', className)} style={style}>
        <button type="button" className="rl-sheet__handle" aria-label={closeLabel} onClick={(e) => { if (e.detail === 0) onClose?.(); }}
          onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => { start.current = null; setDrag(0); }} />
        {head ? <div className="rl-sheet__head">{head}</div> : (
          <div className="rl-sheet__head">
            <div className="rl-sheet__titles">
              <h2 id={titleId} className="rl-sheet__title">{title}</h2>
              {subtitle && <p className="rl-sheet__sub">{subtitle}</p>}
            </div>
          </div>
        )}
        <div className="rl-sheet__body">{children}</div>
        {actions.length > 0 && <div className="rl-sheet__actions">{renderActions(actions.map((a) => ({ ...a, fullWidth: true })))}</div>}
      </div>
    </div>
  );
}

/**
 * A white card inside a `cards` BottomSheet: one subject of the day ("Los
 * adultos", "Los niños"). `title` is a Castoro h3; `aside` sits at its right
 * (a Label or a text button). Put SheetRows in it, or any content.
 */
export function SheetCard({ title, aside, children, as: Tag = 'section', className }) {
  const titleId = useId(undefined, 'scard');
  return (
    <Tag className={cx('rl-scard', className)} aria-labelledby={title ? titleId : undefined}>
      {(title || aside) && (
        <div className="rl-scard__head">
          {title && <h3 id={titleId} className="rl-scard__title">{title}</h3>}
          {aside && <div className="rl-scard__aside">{aside}</div>}
        </div>
      )}
      <div className="rl-scard__rows">{children}</div>
    </Tag>
  );
}

/**
 * One person or fact in a SheetCard: a leading Avatar or icon, a title, a
 * detail line and a status at the right. `line: { kind, mod }` draws the
 * calendar line this row explains before the detail, like the legend does.
 * Rows are at least 48px tall with a hairline between them.
 */
export function SheetRow({ media, title, detail, line, status, className }) {
  return (
    <div className={cx('rl-srow', className)}>
      {media && <div className="rl-srow__media">{media}</div>}
      <div className="rl-srow__text">
        <span className="rl-srow__title">{title}</span>
        {(detail || line) && (
          <span className="rl-srow__detail">
            {line && <span className={cx('rl-srow__line', 'rl-line', `rl-line--${line.kind}`, line.mod && `rl-line--${line.mod}`)} aria-hidden="true" />}
            {detail}
          </span>
        )}
      </div>
      {status && <div className="rl-srow__status">{status}</div>}
    </div>
  );
}

/** A side sheet for navigation or a detail panel, 280px wide, over the backdrop. */
export function Drawer({ open = true, title, children, footer, side = 'left', onClose, inline = false, className }) {
  const titleId = useId(undefined, 'drawer');
  const ref = useModal(open, onClose, !inline);
  if (!open) return null;
  return (
    <div className={cx('rl-overlay', side === 'right' && 'rl-overlay--right', inline && 'is-inline')}>
      <div className="rl-overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div ref={ref} role="dialog" aria-modal={!inline} aria-labelledby={titleId} tabIndex={-1} className={cx('rl-drawer', className)}>
        <div className="rl-drawer__head">
          <h2 id={titleId} className="rl-drawer__title">{title}</h2>
          {onClose && <IconButton icon="close" label="Cerrar" onClick={onClose} />}
        </div>
        <div className="rl-drawer__body">{children}</div>
        {footer && <div className="rl-drawer__foot">{footer}</div>}
      </div>
    </div>
  );
}
