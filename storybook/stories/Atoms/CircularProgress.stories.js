import { meta, gallery } from '../../src/catalog.js';
import { circularProgress, playground } from '../../src/builders.js';

export default {
  ...meta('CircularProgress'),
};

export const Playground = playground(circularProgress);

export const AllVariants = gallery('CircularProgress');
