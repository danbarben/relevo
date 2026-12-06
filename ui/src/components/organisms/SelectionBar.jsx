import { useId, useState } from 'react';
import { Button } from '../atoms/Button.jsx';
import { TextField } from '../atoms/TextField.jsx';
import { ToggleButtonGroup } from '../molecules/Groups.jsx';
import { Alert } from '../molecules/Feedback.jsx';
import { cx } from '../../utils.js';

/** The three things a parent can mark a stretch of days as, each with the calendar line it draws. */
export const SELECTION_KINDS = [
  { value: 'vacation', label: 'Vacaciones', icon: 'sun', line: { kind: 'me' } },
  { value: 'leave', label: 'Excedencia', icon: 'coin-off', line: { kind: 'me', mod: 'leave' } },
  { value: 'ask', label: 'Pedir cuidador', icon: 'user-plus', line: { kind: 'covered' } },
];

const daysLeft = (n) => (n === 1 ? 'Te queda 1 día' : `Te quedan ${n} días`);

/**
 * The bar on the Calendar screen while a parent marks days (the app's dock).
 *
 * - `mode="mark"`: a header "{count} días · {rangeLabel}", kind tiles
 *   (Vacaciones / Excedencia / Pedir cuidador, each previewing its calendar
 *   line), the vacation allowance and Cancelar / Guardar on one line. When
 *   vacation needs more days than `allowanceLeft`, a warning says so and
 *   Guardar is disabled. `autonomo` (self-employed, no allowance) hides the
 *   allowance; `weekendOnly` (the selection is all weekend) shows that it
 *   costs no days instead.
 * - `mode="ask"`: Desde / Hasta date fields (seeded from `from` / `to`) and a
 *   primary "Pedir cuidador", disabled until both dates are set. An end before
 *   the start is flagged in text.
 *
 * `kind` + `onKindChange` control the tiles; leave `kind` out to let the bar
 * keep its own (starts on vacation). `onConfirm` gets `{ kind }` in mark mode
 * and `{ kind: 'ask', from, to }` in ask mode.
 */
export function SelectionBar({
  count = 0,
  rangeLabel,
  mode = 'mark',
  kind,
  onKindChange,
  allowanceLeft,
  autonomo = false,
  weekendOnly = false,
  from = '',
  to = '',
  onConfirm,
  onCancel,
  className,
}) {
  const titleId = useId();
  const [innerKind, setInnerKind] = useState('vacation');
  const [range, setRange] = useState({ from, to });
  const current = kind ?? innerKind;
  const pickKind = (k) => { setInnerKind(k); onKindChange?.(k); };

  const title = `${count === 1 ? '1 día' : `${count} días`}${rangeLabel ? ` · ${rangeLabel}` : ''}`;
  const vacation = current === 'vacation';
  const tracksAllowance = vacation && !autonomo && allowanceLeft != null;
  const overAllowance = tracksAllowance && !weekendOnly && allowanceLeft < count;
  const badRange = mode === 'ask' && !!range.from && !!range.to && range.to < range.from;
  const missingDate = !range.from || !range.to;

  return (
    <section className={cx('rl-selbar', className)} aria-labelledby={titleId}>
      <p className="rl-selbar__title" id={titleId}>{title}</p>
      {mode === 'ask' ? (
        <>
          <div className="rl-selbar__range">
            <TextField label="Desde" type="date" value={range.from} onChange={(e) => setRange({ ...range, from: e.target.value })} />
            <TextField
              label="Hasta"
              type="date"
              min={range.from || undefined}
              value={range.to}
              error={badRange || undefined}
              help={badRange ? 'Revisa las fechas: el final no puede ser antes del inicio.' : undefined}
              onChange={(e) => setRange({ ...range, to: e.target.value })}
            />
          </div>
          <div className="rl-actions rl-selbar__actions">
            <Button variant="tertiary" onClick={onCancel}>Cancelar</Button>
            <Button disabled={badRange || missingDate} onClick={() => onConfirm?.({ kind: 'ask', from: range.from, to: range.to })}>Pedir cuidador</Button>
          </div>
        </>
      ) : (
        <>
          <ToggleButtonGroup label="Tipo de día" variant="tiles" options={SELECTION_KINDS} value={current} onChange={pickKind} />
          {vacation && weekendOnly && <p className="rl-selbar__note">Los fines de semana no gastan días</p>}
          {overAllowance && <Alert tone="warning">{daysLeft(allowanceLeft)}</Alert>}
          {tracksAllowance && !weekendOnly && !overAllowance && <p className="rl-selbar__note">{daysLeft(allowanceLeft)}</p>}
          <div className="rl-actions rl-selbar__actions">
            <Button variant="tertiary" onClick={onCancel}>Cancelar</Button>
            <Button disabled={overAllowance} onClick={() => onConfirm?.({ kind: current })}>Guardar</Button>
          </div>
        </>
      )}
    </section>
  );
}
