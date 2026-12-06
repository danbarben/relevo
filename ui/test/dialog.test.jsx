import { render, screen } from '@testing-library/react';
import { Dialog } from '../src/index.js';

test('a Dialog action marked danger renders a danger Button', () => {
  render(<Dialog inline title="¿Borrar?" actions={[{ label: 'Borrar', danger: true }, { label: 'Cancelar' }]} />);
  expect(screen.getByRole('button', { name: 'Borrar' }).className).toContain('rl-btn--danger');
  expect(screen.getByRole('button', { name: 'Cancelar' }).className).not.toContain('rl-btn--danger');
});
