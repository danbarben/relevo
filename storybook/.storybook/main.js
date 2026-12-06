import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const ds = resolve(here, '../../app/design-system');

/** @type {import('@storybook/html-vite').StorybookConfig} */
export default {
  framework: '@storybook/html-vite',
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  core: { disableTelemetry: true },
  async viteFinal(config) {
    // The design system lives in ../app/design-system: let Vite read it so edits hot-reload here.
    config.resolve = config.resolve || {};
    config.resolve.alias = { ...(config.resolve.alias || {}), '@ds': ds };
    config.server = config.server || {};
    config.server.fs = { ...(config.server.fs || {}), allow: [resolve(here, '..'), ds] };
    return config;
  },
};
