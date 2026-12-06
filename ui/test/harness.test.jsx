import { render, screen } from '@testing-library/react';
import { Button, ToggleButtonGroup } from '../src/index.js';
import { expectAccessible } from './a11y.js';
test('renders a DS button and passes axe', async () => {
  const { container } = render(<Button>Guardar</Button>);
  expect(screen.getByRole('button', { name: 'Guardar' })).toBeTruthy();
  await expectAccessible(container);
});
test('axe helper fails on an unlabeled button', async () => {
  const { container } = render(<button />);
  await expect(expectAccessible(container)).rejects.toThrow(/button-name/);
});
test('Button `danger` marks a destructive action and keeps its variant', () => {
  render(<Button variant="tertiary" danger>Eliminar a Lía</Button>);
  const btn = screen.getByRole('button', { name: 'Eliminar a Lía' });
  expect(btn.className).toContain('rl-btn--tertiary');
  expect(btn.className).toContain('rl-btn--danger');
});
test('ToggleButtonGroup `showLabel` shows the label and names the group by it', () => {
  const opts = [{ value: 1, label: 'Lun' }, { value: 2, label: 'Mar' }];
  const { container, unmount } = render(<ToggleButtonGroup label="Qué días" multiple showLabel options={opts} />);
  const group = screen.getByRole('group', { name: 'Qué días' });
  expect(group.getAttribute('aria-label')).toBeNull();
  expect(container.querySelector('.rl-field__label').textContent).toBe('Qué días');
  unmount();
  const plain = render(<ToggleButtonGroup label="Vista" options={opts} />);
  expect(screen.getByRole('group', { name: 'Vista' }).getAttribute('aria-label')).toBe('Vista');
  expect(plain.container.querySelector('.rl-field__label')).toBeNull();
});
test('ToggleButtonGroup variant="round" shows short labels and names each option by `ariaLabel`', () => {
  const opts = [{ value: 1, label: 'L', ariaLabel: 'Lunes' }, { value: 2, label: 'M', ariaLabel: 'Martes' }];
  const { container } = render(<ToggleButtonGroup label="Qué días" variant="round" multiple defaultValue={[2]} options={opts} />);
  expect(container.querySelector('.rl-rounds')).toBeTruthy();
  const mon = screen.getByRole('button', { name: 'Lunes' });
  expect(mon.textContent).toBe('L');
  expect(mon.className).toContain('rl-round');
  expect(screen.getByRole('button', { name: 'Martes' }).getAttribute('aria-pressed')).toBe('true');
});
