import { render, screen, fireEvent } from '@testing-library/react';
import { SetupChecklist, NotificationPanel, countLabel } from '../src/index.js';
import { expectAccessible } from './a11y.js';

const STEPS = [
  { key: 'kids', label: 'Añade a tus hijos', done: true },
  { key: 'school', label: 'Elige el calendario escolar', done: true },
  { key: 'partner', label: 'Invita a la otra parte', done: false, action: { label: 'Invitar', onClick: () => {} } },
  { key: 'pattern', label: 'Elige el reparto', done: false, action: { label: 'Elegir', onClick: () => {} } },
];

test('SetupChecklist reads "2 de 4" and its header toggles aria-expanded', async () => {
  const { container } = render(<SetupChecklist items={STEPS} />);
  expect(container.firstChild.classList.contains('rl-setup')).toBe(true);
  const header = screen.getByRole('button', { name: /Primeros pasos/ });
  expect(header.textContent).toContain('2 de 4');
  expect(header.getAttribute('aria-expanded')).toBe('false');
  expect(container.querySelector('.rl-lprog')).toBeTruthy();
  fireEvent.click(header);
  expect(header.getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByRole('button', { name: 'Invitar' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Elegir' })).toBeTruthy();
  await expectAccessible(container);
  fireEvent.click(header);
  expect(header.getAttribute('aria-expanded')).toBe('false');
});

test('SetupChecklist marks done items with a check and text, not colour alone', async () => {
  const { container } = render(<SetupChecklist items={STEPS} defaultOpen />);
  const done = container.querySelectorAll('.rl-setup__item.is-done');
  expect(done).toHaveLength(2);
  done.forEach((li) => {
    expect(li.querySelector('.rl-icon')).toBeTruthy();
    expect(li.textContent).toContain('Hecho');
    expect(li.querySelector('button')).toBeNull();
  });
  await expectAccessible(container);
});

test('SetupChecklist is controlled through open and onToggle', () => {
  const onToggle = vi.fn();
  render(<SetupChecklist items={STEPS} open={false} onToggle={onToggle} />);
  const header = screen.getByRole('button', { name: /Primeros pasos/ });
  fireEvent.click(header);
  expect(onToggle).toHaveBeenCalledWith(true);
  expect(header.getAttribute('aria-expanded')).toBe('false');
});

test('SetupChecklist renders nothing when every item is done', () => {
  const { container } = render(<SetupChecklist items={STEPS.map((s) => ({ ...s, done: true }))} />);
  expect(container.firstChild).toBeNull();
});

test('NotificationPanel with no items shows the empty state', async () => {
  const { container } = render(<NotificationPanel items={[]} />);
  expect(container.querySelector('.rl-empty')).toBeTruthy();
  expect(screen.getByText('No tienes notificaciones')).toBeTruthy();
  await expectAccessible(container);
});

test('NotificationPanel marks unread items with a dot and "Sin leer"', async () => {
  const onMarkAll = vi.fn();
  const items = [
    { id: 1, title: 'Sara ha aceptado el cambio', detail: 'Viernes 18 de diciembre', time: 'hace 2 h', unread: true },
    { id: 2, title: 'La abuela se queda con Lía', detail: '23 de diciembre', time: 'ayer', unread: false },
  ];
  const { container } = render(<NotificationPanel items={items} onMarkAll={onMarkAll} />);
  expect(screen.getByRole('heading', { name: 'Notificaciones' })).toBeTruthy();
  const rows = container.querySelectorAll('.rl-notif__item');
  expect(rows).toHaveLength(2);
  expect(rows[0].textContent).toContain('Sin leer');
  expect(rows[0].querySelector('.rl-notif__dot')).toBeTruthy();
  expect(rows[1].textContent).not.toContain('Sin leer');
  expect(rows[1].querySelector('.rl-notif__dot')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Marcar todo como leído' }));
  expect(onMarkAll).toHaveBeenCalledTimes(1);
  await expectAccessible(container);
});

test('countLabel caps at max with a plus', () => {
  expect(countLabel(120)).toBe('99+');
  expect(countLabel(5)).toBe('5');
  expect(countLabel(99)).toBe('99');
  expect(countLabel(12, 9)).toBe('9+');
});
