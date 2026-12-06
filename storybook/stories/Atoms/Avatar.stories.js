import { meta, gallery } from '../../src/catalog.js';
import { avatar, playground } from '../../src/builders.js';

export default {
  ...meta('Avatar'),
};

export const Playground = playground(avatar);

export const AllVariants = gallery('Avatar');
