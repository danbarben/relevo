import { meta, gallery } from '../../src/catalog.js';
import { textField, playground } from '../../src/builders.js';

export default {
  ...meta('TextField'),
};

export const Playground = playground(textField);

export const AllVariants = gallery('TextField');
