import { Rating } from '../../index.js';

export default {
  title: 'Atoms/Rating',
  component: Rating,
  args: { label: 'Valora a la cuidadora', defaultValue: 4, max: 5, readOnly: false },
};

export const Playground = {};
export const ReadOnly = { args: { readOnly: true, label: 'Valoración media' } };
