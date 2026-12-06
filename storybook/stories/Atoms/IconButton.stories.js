import { meta, gallery } from '../../src/catalog.js';
import { iconButton, playground } from '../../src/builders.js';

export default {
  ...meta('IconButton'),
};

export const Playground = playground(iconButton);

export const AllVariants = gallery('IconButton');
