import { meta, gallery } from '../../src/catalog.js';
import { badge, playground } from '../../src/builders.js';

export default {
  ...meta('Badge'),
};

export const Playground = playground(badge);

export const AllVariants = gallery('Badge');
