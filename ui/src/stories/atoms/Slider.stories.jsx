import { Slider } from '../../index.js';

export default {
  title: 'Atoms/Slider',
  component: Slider,
  args: { label: 'Días de vacaciones', min: 0, max: 30, step: 1, defaultValue: 22 },
  render: (args) => <div style={{ maxWidth: 360 }}><Slider {...args} format={(v) => `${v} días`} /></div>,
};

export const Playground = {};
