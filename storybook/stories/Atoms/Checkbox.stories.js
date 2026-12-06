import { meta, gallery } from '../../src/catalog.js';
import { checkbox, playground } from '../../src/builders.js';

export default {
  ...meta('Checkbox'),
};

export const Playground = playground(checkbox);

export const AllVariants = gallery('Checkbox');
