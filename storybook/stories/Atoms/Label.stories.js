import { meta, gallery } from '../../src/catalog.js';
import { label, playground } from '../../src/builders.js';

export default {
  ...meta('Label'),
};

export const Playground = playground(label);

export const AllVariants = gallery('Label');
