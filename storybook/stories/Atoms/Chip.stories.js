import { meta, gallery } from '../../src/catalog.js';
import { chip, playground } from '../../src/builders.js';

export default {
  ...meta('Chip'),
};

export const Playground = playground(chip);

export const AllVariants = gallery('Chip');
