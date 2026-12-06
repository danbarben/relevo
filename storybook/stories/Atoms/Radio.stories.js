import { meta, gallery } from '../../src/catalog.js';
import { radio, playground } from '../../src/builders.js';

export default {
  ...meta('Radio'),
};

export const Playground = playground(radio);

export const AllVariants = gallery('Radio');
