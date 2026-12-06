import { meta, gallery } from '../../src/catalog.js';
import { day, playground } from '../../src/builders.js';

export default {
  ...meta('Day'),
};

export const Playground = playground(day);

export const AllVariants = gallery('Day');
