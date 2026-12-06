import { meta, gallery } from '../../src/catalog.js';
import { banner, playground } from '../../src/builders.js';

export default {
  ...meta('Banner'),
};

export const Playground = playground(banner);

export const AllVariants = gallery('Banner');
