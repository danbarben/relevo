import { Select } from '../../index.js';

export default {
  title: 'Atoms/Select',
  component: Select,
  args: {
    label: 'Comunidad',
    help: 'Para los festivos locales.',
    defaultValue: 'md',
    options: [{ value: 'md', label: 'Madrid' }, { value: 'ct', label: 'Cataluña' }, { value: 'an', label: 'Andalucía' }, { value: 'pv', label: 'País Vasco' }],
    variant: 'outlined',
    size: 'md',
    error: false,
    disabled: false,
  },
  argTypes: { variant: { control: 'inline-radio', options: ['outlined', 'filled'] }, size: { control: 'inline-radio', options: ['sm', 'md'] } },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

export const Playground = {};
