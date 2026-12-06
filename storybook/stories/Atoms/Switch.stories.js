import { meta, gallery } from '../../src/catalog.js';
import { switchControl, playground } from '../../src/builders.js';

export default {
  ...meta('Switch'),
};

export const Playground = playground(switchControl);

export const AllVariants = gallery('Switch');
