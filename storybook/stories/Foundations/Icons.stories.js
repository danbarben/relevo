import { meta, gallery } from '../../src/catalog.js';

export default {
  ...meta('Icon'),
};

/** Every glyph in icons.js. Use it with rlIcon('name', size). */
export const AllIcons = {
  args: { size: 24 },
  argTypes: { size: { control: { type: 'range', min: 16, max: 48, step: 2 } } },
  render: ({ size }) =>
    `<div class="sb-icons">${Object.keys(window.RelevoIcons)
      .map((name) => `<figure>${window.rlIcon(name, size)}<figcaption>${name}</figcaption></figure>`)
      .join('')}</div>`,
};

export const InUse = gallery('Icon', 'In use');
