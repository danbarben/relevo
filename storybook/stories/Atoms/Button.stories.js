import { meta, gallery } from '../../src/catalog.js';
import { button, playground } from '../../src/builders.js';

export default {
  ...meta('Button'),
};

export const Playground = playground(button);

export const AllVariants = gallery('Button');
