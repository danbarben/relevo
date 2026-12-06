import { meta, gallery } from '../../src/catalog.js';
import { cell, playground } from '../../src/builders.js';

export default {
  title: 'Componentes 2027/Overview',
  ...meta('Componentes2027'),
};

/** Calendar cell (rl-cell): each state is an 8px line under the date, no text. */
export const Cell = playground(cell, 'Calendar cell');

export const AllComponents = gallery('Componentes2027', 'All 2027 components');
