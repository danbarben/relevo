import { render } from '@testing-library/react';
import { Board } from '../src/stories/screens/Board.stories.jsx';
import { ENTRIES, AREAS, byArea } from '../src/stories/screens/registry.jsx';

const frames = (c) => [...c.querySelectorAll('[data-testid="board-frame"]')];

test('one frame per entry, each labelled with its name and a containing-block phone', () => {
  const { container } = render(<Board areas={AREAS} bothThemes={false} />);
  const f = frames(container);
  expect(f.length).toBe(ENTRIES.length);
  expect(f.map((x) => x.querySelector('.sb-board__name').textContent)).toEqual(ENTRIES.map((e) => e.name));
  f.forEach((x) => expect(x.querySelector('.sb-phone')).toBeTruthy());
  expect(container.querySelectorAll('h2.sb-board__area').length).toBe(AREAS.length);
  expect(container.querySelector('[data-theme]')).toBeNull();
});

test('areas filters the frames', () => {
  const { container } = render(<Board areas={['Gate', 'Kids']} bothThemes={false} />);
  expect(frames(container).length).toBe(byArea('Gate').length + byArea('Kids').length);
  expect([...container.querySelectorAll('h2.sb-board__area')].map((h) => h.textContent)).toEqual(['Gate', 'Kids']);
});

test('bothThemes renders every entry in a light and a dark wrapper', () => {
  const { container } = render(<Board areas={['Gate']} bothThemes />);
  const f = frames(container);
  expect(f.length).toBe(byArea('Gate').length * 2);
  expect(container.querySelectorAll('[data-theme="light"]').length).toBe(byArea('Gate').length);
  expect(container.querySelectorAll('[data-theme="dark"]').length).toBe(byArea('Gate').length);
});
