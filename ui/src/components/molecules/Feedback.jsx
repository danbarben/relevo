import { useEffect, useState } from 'react';
import { Icon } from '../atoms/Icon.jsx';
import { IconButton } from '../atoms/IconButton.jsx';
import { Button } from '../atoms/Button.jsx';
import { cx, useId } from '../../utils.js';

/**
 * A pill search field with an icon and a one-tap clear button. Escape keeps
 * the browser's native behaviour.
 */
export function SearchField({ label = 'Buscar', placeholder = 'Buscar', value, defaultValue = '', onChange, id, className, ...rest }) {
  const inputId = useId(id, 'search');
  const [inner, setInner] = useState(defaultValue);
  const v = value ?? inner;
  const set = (next) => { setInner(next); onChange?.(next); };
  return (
    <div className={cx('rl-search', className)} role="search">
      <Icon name="search" size={20} />
      <label className="rl-sr-only" htmlFor={inputId}>{label}</label>
      <input id={inputId} type="search" placeholder={placeholder} value={v} onChange={(e) => set(e.target.value)} {...rest} />
      {v && <IconButton icon="close" label="Borrar búsqueda" size="sm" onClick={() => set('')} />}
    </div>
  );
}

const ALERT_ICON = { info: 'info', success: 'success', warning: 'warning', danger: 'error' };

/**
 * An inline message that belongs to a section. `tone` picks the icon and
 * colour; the text still says the state, so colour is never the only signal.
 * `action` is a `{ label, onClick }`; `onClose` adds a close button.
 */
export function Alert({ tone = 'info', variant = 'soft', title, action, onClose, children, className }) {
  const urgent = tone === 'danger' || tone === 'warning';
  return (
    <div role={urgent ? 'alert' : 'status'} className={cx('rl-alert', tone !== 'info' && `rl-alert--${tone}`, variant !== 'soft' && `rl-alert--${variant}`, className)}>
      <span className="rl-alert__icon"><Icon name={ALERT_ICON[tone]} size={20} /></span>
      <div className="rl-alert__body">
        {title && <p className="rl-alert__title">{title}</p>}
        <div>{children}</div>
      </div>
      {(action || onClose) && (
        <div className="rl-alert__actions">
          {action && <Button variant="tertiary" size="sm" onClick={action.onClick}>{action.label}</Button>}
          {onClose && <IconButton icon="close" label="Cerrar" size="sm" onClick={onClose} />}
        </div>
      )}
    </div>
  );
}

function useAutoHide(open, duration, onClose) {
  useEffect(() => {
    if (!open || duration == null) return undefined;
    const t = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(t);
  }, [open, duration, onClose]);
}

/**
 * A confirmation bar at the bottom of the screen with one action, usually
 * "Deshacer". Every change confirms with a full sentence. Hides itself after
 * `autoHideDuration` ms (pass `null` to keep it). Errors are announced at once.
 * Above a BottomNav, raise it with `offset` (the nav height plus its gap).
 */
export function Snackbar({ open = true, message, action, onClose, autoHideDuration = 6000, error = false, offset, inline = false, className }) {
  useAutoHide(open, autoHideDuration, onClose);
  if (!open) return null;
  return (
    <div className={cx('rl-float', inline && 'is-inline')} style={offset ? { '--rl-float-offset': `${offset}px` } : undefined}>
      <div className={cx('rl-snack', className)} role={error ? 'alert' : 'status'} aria-live={error ? 'assertive' : 'polite'}>
        <span className="rl-snack__msg rl-cap">{message}</span>
        {action && <Button variant="tertiary" size="sm" onClick={action.onClick}>{action.label}</Button>}
      </div>
    </div>
  );
}

/**
 * A short floating pill that says something happened, with no action
 * ("Enlace copiado."). Hides itself after 3 s. When the change can be undone,
 * use Snackbar instead.
 */
export function Toast({ open = true, message, icon = 'check', position = 'bottom', onClose, autoHideDuration = 3000, error = false, offset, inline = false, className }) {
  useAutoHide(open, autoHideDuration, onClose);
  if (!open) return null;
  return (
    <div className={cx('rl-float', 'rl-float--toast', position === 'top' && 'rl-float--top', inline && 'is-inline')} style={offset ? { '--rl-float-offset': `${offset}px` } : undefined}>
      <div className={cx('rl-toast', className)} role={error ? 'alert' : 'status'} aria-live={error ? 'assertive' : 'polite'}>
        {icon && <Icon name={icon} size={18} />}
        <span className="rl-cap">{message}</span>
      </div>
    </div>
  );
}
