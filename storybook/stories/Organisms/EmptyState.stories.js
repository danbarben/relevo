import { meta, gallery } from '../../src/catalog.js';
import { emptyState, playground } from '../../src/builders.js';

export default {
  ...meta('EmptyState'),
};

export const Playground = playground(emptyState);

export const AllVariants = gallery('EmptyState');
