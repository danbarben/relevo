import { SearchField } from '../../index.js';

export default {
  title: 'Molecules/SearchField',
  component: SearchField,
  args: { label: 'Buscar personas', placeholder: 'Buscar personas', defaultValue: 'Abu' },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

export const Playground = {};
