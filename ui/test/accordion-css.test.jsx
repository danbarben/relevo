import { readFileSync } from 'node:fs';

// jsdom has no layout, so the guard reads the stylesheet: the Accordion's single grid
// column must be minmax(0, 1fr), or an open panel's max-content widens every item.
const css = readFileSync('src/styles/molecules.css', 'utf8');

test('the accordion grid column can shrink below its content', () => {
  expect(css).toMatch(/\.rl-acc \{[^}]*grid-template-columns: minmax\(0, 1fr\)/);
  expect(css).toMatch(/\.rl-acc__titles \{[^}]*min-width: 0/);
});
