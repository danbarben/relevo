import { render, screen } from '@testing-library/react';
import { ListItem, KidCard, Avatar, Label } from '../src/index.js';
import { expectAccessible } from './a11y.js';

test('ListItem with onClick is a button named by its title, with a chevron', async () => {
  const onClick = vi.fn();
  const { container } = render(
    <ListItem media={<Avatar name="Sara Gómez" person="partner" />} title="Sara Gómez" detail="Madre" trailing={<Label>Admin</Label>} onClick={onClick} />,
  );
  const btn = screen.getByRole('button', { name: 'Sara Gómez' });
  expect(btn.tagName).toBe('BUTTON');
  expect(btn.getAttribute('type')).toBe('button');
  expect(container.querySelector('.rl-listitem__chev')).toBeTruthy();
  btn.click();
  expect(onClick).toHaveBeenCalledTimes(1);
  await expectAccessible(container);
});

test('ListItem with href is a link', async () => {
  const { container } = render(<ListItem title="Lía" detail="Colegio Montessori" href="#lia" />);
  const link = screen.getByRole('link', { name: 'Lía' });
  expect(link.getAttribute('href')).toBe('#lia');
  expect(container.querySelector('.rl-listitem__chev')).toBeTruthy();
  await expectAccessible(container);
});

test('ListItem without onClick or href is a plain div with no chevron', async () => {
  const { container } = render(<ListItem title="Recogida" detail="17:00" />);
  expect(container.firstChild.tagName).toBe('DIV');
  expect(screen.queryByRole('button')).toBeNull();
  expect(container.querySelector('.rl-listitem__chev')).toBeNull();
  await expectAccessible(container);
});

test('ListItem string title carries a title attribute for the ellipsis', async () => {
  const long = 'Recogida en el colegio y llevar a natación con la mochila azul';
  const { container } = render(<ListItem title={long} detail="Martes" onClick={() => {}} />);
  const t = container.querySelector('.rl-listitem__title');
  expect(t.getAttribute('title')).toBe(long);
  await expectAccessible(container);
});

test('KidCard with school={null} shows "Sin calendario escolar"', async () => {
  const { container } = render(<KidCard name="Lía" school={null} next="Inglés, martes 17:00" />);
  expect(screen.getByRole('heading', { level: 3, name: 'Lía' })).toBeTruthy();
  expect(screen.getByText('Sin calendario escolar')).toBeTruthy();
  expect(screen.getByText('Inglés, martes 17:00')).toBeTruthy();
  await expectAccessible(container);
});

test('KidCard with photo={null} shows initials', async () => {
  const { container } = render(<KidCard name="Mateo Ruiz" school="CEIP Cervantes" photo={null} />);
  expect(container.querySelector('.rl-avatar img')).toBeNull();
  expect(container.querySelector('.rl-avatar').textContent).toBe('MR');
  expect(screen.getByText('CEIP Cervantes')).toBeTruthy();
  expect(container.querySelector('.rl-kidcard__name').getAttribute('title')).toBe('Mateo Ruiz');
  await expectAccessible(container);
});

test('clickable ListItem describes itself with detail and trailing text', async () => {
  const { container } = render(
    <>
      <ListItem title="Sara Gómez" detail="Madre" trailing={<Label>Admin</Label>} onClick={() => {}} />
      <ListItem title="Recogida" trailing="16:30" href="#recogida" />
    </>,
  );
  const describe = (el) => (el.getAttribute('aria-describedby') || '')
    .split(' ').filter(Boolean).map((id) => document.getElementById(id).textContent).join(' ');
  expect(describe(screen.getByRole('button', { name: 'Sara Gómez' }))).toBe('Madre Admin');
  expect(describe(screen.getByRole('link', { name: 'Recogida' }))).toBe('16:30');
  await expectAccessible(container);
});
