import { meta, gallery } from '../../src/catalog.js';
import { alert, playground } from '../../src/builders.js';

export default {
  ...meta('Alert'),
};

export const Playground = playground(alert);

export const AllVariants = gallery('Alert');
