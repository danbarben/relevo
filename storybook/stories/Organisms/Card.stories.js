import { meta, gallery } from '../../src/catalog.js';
import { card, playground } from '../../src/builders.js';

export default {
  ...meta('Card'),
};

export const Playground = playground(card);

export const AllVariants = gallery('Card');
