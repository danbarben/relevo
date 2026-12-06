import { RadioGroup } from '../../index.js';

export default {
  title: 'Atoms/Radio',
  component: RadioGroup,
  args: {
    legend: '¿Quién recoge?',
    defaultValue: 'partner',
    options: [
      { value: 'me', label: 'Tú' },
      { value: 'partner', label: 'Sara' },
      { value: 'grandma', label: 'La abuela' },
      { value: 'none', label: 'Nadie todavía', disabled: true },
    ],
  },
};

export const Playground = {};
