import { render, screen } from '@testing-library/react';
import { Page, Section, Stack, Button } from '../src/index.js';
import { expectAccessible } from './a11y.js';

test('Section renders an h2 with the title, h3 at headingLevel 3', async () => {
  const { container } = render(
    <Page>
      <Section title="Esta semana" action={<Button variant="tertiary">Ver todo</Button>}>
        <p>3 días sin cubrir</p>
        <Section title="Lía" headingLevel={3}><p>Inglés los martes</p></Section>
      </Section>
    </Page>,
  );
  expect(screen.getByRole('heading', { level: 2, name: 'Esta semana' })).toBeTruthy();
  expect(screen.getByRole('heading', { level: 3, name: 'Lía' })).toBeTruthy();
  expect(container.querySelector('.rl-page')).toBeTruthy();
  await expectAccessible(container);
});

test('Stack maps gap to an 8px-step class', async () => {
  const { container } = render(<Stack gap={3} direction="row" align="center"><span>a</span><span>b</span></Stack>);
  const el = container.firstChild;
  expect(el.classList.contains('rl-stack')).toBe(true);
  expect(el.classList.contains('rl-stack--g3')).toBe(true);
  expect(el.classList.contains('rl-stack--row')).toBe(true);
  await expectAccessible(container);
});

test('Stack clamps gap to the 0-6 range', () => {
  const { container } = render(<><Stack gap={9}>a</Stack><Stack gap={-2}>b</Stack><Stack gap={2.4}>c</Stack></>);
  const [hi, lo, mid] = container.children;
  expect(hi.className).toContain('rl-stack--g6');
  expect(lo.className).toContain('rl-stack--g0');
  expect(mid.className).toContain('rl-stack--g2');
});
