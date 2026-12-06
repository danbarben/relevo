import { meta, gallery } from '../../src/catalog.js';
import { linearProgress, playground } from '../../src/builders.js';

export default {
  ...meta('LinearProgress'),
};

export const Playground = playground(linearProgress);

export const AllVariants = gallery('LinearProgress');
