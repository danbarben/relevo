import '@ds/tokens.css';
import '@ds/components.css';
import '@ds/icons.js';
import '../src/catalog/catalog.css';
import '../src/storybook.css';

const applyTheme = (theme) => {
  const root = document.documentElement;
  if (theme === 'system') delete root.dataset.theme;
  else root.dataset.theme = theme;
};

/** @type { import('@storybook/html-vite').Preview } */
export default {
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Light or dark theme (data-theme on <html>)',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
          { value: 'system', title: 'Follow the system', icon: 'browser' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (story, { globals }) => {
      applyTheme(globals.theme || 'light');
      return story();
    },
  ],
  parameters: {
    layout: 'padded',
    backgrounds: { disabled: true },
    controls: { expanded: true, sort: 'requiredFirst' },
    a11y: { test: 'todo' },
    options: {
      storySort: {
        order: ['Introduction', 'Foundations', 'Componentes 2027', 'Atoms', 'Molecules', 'Organisms'],
      },
    },
  },
};
