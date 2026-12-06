import axe from 'axe-core';

/**
 * Runs axe-core (WCAG 2.0/2.1 A + AA) on a container and throws if anything fails.
 * `color-contrast` is disabled because jsdom cannot compute rendered colours.
 * @param {HTMLElement} container
 * @returns {Promise<void>}
 */
export async function expectAccessible(container) {
  const results = await axe.run(container, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    rules: { 'color-contrast': { enabled: false } },
  });
  if (results.violations.length > 0) {
    const ids = results.violations
      .map((v) => `${v.id} (${v.nodes.length} node${v.nodes.length === 1 ? '' : 's'})`)
      .join(', ');
    throw new Error(`axe found ${results.violations.length} violation(s): ${ids}`);
  }
}
