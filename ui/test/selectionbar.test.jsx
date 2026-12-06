import { render, screen, fireEvent } from '@testing-library/react';
import { SelectionBar } from '../src/index.js';
import { expectAccessible } from './a11y.js';

test('mark mode shows the header and the 3 kind tiles as pressable buttons', async () => {
  const onKindChange = vi.fn();
  const { container } = render(<SelectionBar count={3} rangeLabel="del 2 al 4 de marzo" kind="vacation" onKindChange={onKindChange} allowanceLeft={10} />);
  expect(container.firstChild.classList.contains('rl-selbar')).toBe(true);
  expect(screen.getByText('3 días · del 2 al 4 de marzo')).toBeTruthy();
  const vac = screen.getByRole('button', { name: 'Vacaciones' });
  const leave = screen.getByRole('button', { name: 'Excedencia' });
  const ask = screen.getByRole('button', { name: 'Pedir cuidador' });
  expect(vac.getAttribute('aria-pressed')).toBe('true');
  expect(leave.getAttribute('aria-pressed')).toBe('false');
  expect(ask.getAttribute('aria-pressed')).toBe('false');
  container.querySelectorAll('.rl-tile').forEach((t) => expect(t.querySelector('.rl-tile__line')).toBeTruthy());
  fireEvent.click(leave);
  expect(onKindChange).toHaveBeenCalledWith('leave');
  expect(screen.getByRole('button', { name: 'Cancelar' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Guardar' }).disabled).toBe(false);
  expect(screen.getByText('Te quedan 10 días')).toBeTruthy();
  await expectAccessible(container);
});

test('vacation over the allowance shows a warning and disables Guardar', async () => {
  const { container } = render(<SelectionBar count={2} rangeLabel="2 y 3 de marzo" kind="vacation" allowanceLeft={0} />);
  const alert = screen.getByRole('alert');
  expect(alert.textContent).toContain('Te quedan 0 días');
  expect(screen.getByRole('button', { name: 'Guardar' }).disabled).toBe(true);
  await expectAccessible(container);
});

test('one day left reads in the singular', () => {
  render(<SelectionBar count={2} rangeLabel="2 y 3 de marzo" kind="vacation" allowanceLeft={1} />);
  expect(screen.getByRole('alert').textContent).toContain('Te queda 1 día');
  expect(screen.queryByText(/Te quedan/)).toBeNull();
});

test('a single selected day reads "1 día"', () => {
  render(<SelectionBar count={1} rangeLabel="2 de marzo" kind="vacation" allowanceLeft={5} />);
  expect(screen.getByText('1 día · 2 de marzo')).toBeTruthy();
});

test('weekendOnly shows the hint, no alert, and Guardar stays enabled', async () => {
  const { container } = render(<SelectionBar count={2} rangeLabel="7 y 8 de marzo" kind="vacation" allowanceLeft={0} weekendOnly />);
  expect(screen.queryByRole('alert')).toBeNull();
  expect(screen.getByText('Los fines de semana no gastan días')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Guardar' }).disabled).toBe(false);
  await expectAccessible(container);
});

test('autonomo hides the allowance line and never blocks', () => {
  render(<SelectionBar count={2} rangeLabel="2 y 3 de marzo" kind="vacation" allowanceLeft={0} autonomo />);
  expect(screen.queryByText(/Te queda/)).toBeNull();
  expect(screen.queryByRole('alert')).toBeNull();
  expect(screen.getByRole('button', { name: 'Guardar' }).disabled).toBe(false);
});

test('unpaid leave does not spend the allowance', () => {
  render(<SelectionBar count={5} rangeLabel="2 al 6 de marzo" kind="leave" allowanceLeft={0} />);
  expect(screen.queryByRole('alert')).toBeNull();
  expect(screen.getByRole('button', { name: 'Guardar' }).disabled).toBe(false);
});

test('uncontrolled kind starts on vacation and follows the tiles', () => {
  render(<SelectionBar count={2} rangeLabel="2 y 3 de marzo" allowanceLeft={0} />);
  expect(screen.getByRole('button', { name: 'Guardar' }).disabled).toBe(true);
  fireEvent.click(screen.getByRole('button', { name: 'Excedencia' }));
  expect(screen.getByRole('button', { name: 'Excedencia' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('button', { name: 'Guardar' }).disabled).toBe(false);
});

test('Guardar and Cancelar call onConfirm and onCancel', () => {
  const onConfirm = vi.fn();
  const onCancel = vi.fn();
  render(<SelectionBar count={2} rangeLabel="2 y 3 de marzo" kind="leave" onConfirm={onConfirm} onCancel={onCancel} />);
  fireEvent.click(screen.getByRole('button', { name: 'Guardar' }));
  expect(onConfirm).toHaveBeenCalledWith({ kind: 'leave' });
  fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
  expect(onCancel).toHaveBeenCalled();
});

test('ask mode shows Desde / Hasta date fields and a primary Pedir cuidador', async () => {
  const onConfirm = vi.fn();
  const { container } = render(<SelectionBar mode="ask" count={2} rangeLabel="2 y 3 de marzo" from="2027-03-02" to="2027-03-03" onConfirm={onConfirm} />);
  const from = screen.getByLabelText('Desde');
  const to = screen.getByLabelText('Hasta');
  expect(from.getAttribute('type')).toBe('date');
  expect(to.getAttribute('type')).toBe('date');
  expect(from.value).toBe('2027-03-02');
  expect(to.value).toBe('2027-03-03');
  expect(screen.queryByRole('button', { name: 'Vacaciones' })).toBeNull();
  const ask = screen.getByRole('button', { name: 'Pedir cuidador' });
  expect(ask.classList.contains('rl-btn--primary')).toBe(true);
  fireEvent.change(to, { target: { value: '2027-03-05' } });
  fireEvent.click(ask);
  expect(onConfirm).toHaveBeenCalledWith({ kind: 'ask', from: '2027-03-02', to: '2027-03-05' });
  await expectAccessible(container);
});

test('ask mode flags an end date before the start', () => {
  render(<SelectionBar mode="ask" count={2} rangeLabel="2 y 3 de marzo" from="2027-03-02" to="2027-03-01" />);
  expect(screen.getByText('Revisa las fechas: el final no puede ser antes del inicio.')).toBeTruthy();
  expect(screen.getByLabelText('Hasta').getAttribute('aria-invalid')).toBe('true');
  expect(screen.getByRole('button', { name: 'Pedir cuidador' }).disabled).toBe(true);
});

test('ask mode keeps Pedir cuidador disabled until both dates are set', () => {
  const onConfirm = vi.fn();
  render(<SelectionBar mode="ask" count={2} rangeLabel="2 y 3 de marzo" from="2027-03-02" onConfirm={onConfirm} />);
  const ask = screen.getByRole('button', { name: 'Pedir cuidador' });
  expect(ask.disabled).toBe(true);
  fireEvent.click(ask);
  expect(onConfirm).not.toHaveBeenCalled();
  fireEvent.change(screen.getByLabelText('Hasta'), { target: { value: '2027-03-03' } });
  expect(ask.disabled).toBe(false);
  fireEvent.change(screen.getByLabelText('Desde'), { target: { value: '' } });
  expect(ask.disabled).toBe(true);
});

test('action rows use the DS wrapping action row', () => {
  const { container, unmount } = render(<SelectionBar count={2} rangeLabel="2 y 3 de marzo" kind="leave" />);
  expect(container.querySelector('.rl-selbar__actions').classList.contains('rl-actions')).toBe(true);
  unmount();
  const ask = render(<SelectionBar mode="ask" count={2} rangeLabel="2 y 3 de marzo" from="2027-03-02" to="2027-03-03" />);
  expect(ask.container.querySelector('.rl-selbar__actions').classList.contains('rl-actions')).toBe(true);
});
