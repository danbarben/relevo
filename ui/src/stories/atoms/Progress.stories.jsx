import { LinearProgress, CircularProgress } from '../../index.js';

export default {
  title: 'Atoms/Progress',
  component: LinearProgress,
  args: { label: 'Vacaciones usadas', value: 47, valueText: '28 de 60 días', tone: 'primary', indeterminate: false },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
    tone: { control: 'inline-radio', options: ['primary', 'success', 'danger'] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
};

export const Linear = {};

export const LinearSet = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <LinearProgress label="Vacaciones usadas" value={47} valueText="28 de 60 días" />
      <LinearProgress label="Días cubiertos" value={82} tone="success" />
      <LinearProgress label="Por encima del límite" value={100} valueText="64 de 60 días" tone="danger" />
      <LinearProgress indeterminate />
    </div>
  ),
};

export const Circular = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <CircularProgress indeterminate />
      <CircularProgress value={68} showValue />
      <CircularProgress value={30} size={64} showValue label="Días cubiertos" />
      <CircularProgress indeterminate size={24} />
    </div>
  ),
};
