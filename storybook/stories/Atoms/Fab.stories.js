import { meta, gallery } from '../../src/catalog.js';
import { fab, playground } from '../../src/builders.js';

export default {
  ...meta('Fab'),
};

export const Playground = playground(fab);

export const AllVariants = gallery('Fab');
