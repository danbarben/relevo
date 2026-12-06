import { Alert } from '../../index.js';

export default {
  title: 'Molecules/Alert',
  component: Alert,
  args: { tone: 'danger', variant: 'soft', title: '3 días sin cubrir', children: 'Del 23 al 25 de diciembre nadie recoge a los niños.', action: { label: 'Pedir cuidador' } },
  argTypes: {
    tone: { control: 'inline-radio', options: ['info', 'success', 'warning', 'danger'] },
    variant: { control: 'inline-radio', options: ['soft', 'outlined', 'filled'] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}><Story /></div>],
};

export const Playground = {};

export const Tones = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 560 }}>
      <Alert tone="danger" title="3 días sin cubrir" action={{ label: 'Pedir cuidador' }}>Del 23 al 25 de diciembre nadie recoge a los niños.</Alert>
      <Alert tone="success" onClose={() => {}}>Sara cubre el martes 24.</Alert>
      <Alert tone="warning" variant="outlined">El 8 de diciembre es festivo en Madrid.</Alert>
      <Alert tone="info">Has usado 28 de 60 días de vacaciones.</Alert>
      <Alert tone="danger" variant="filled">No se ha podido guardar. Revisa la conexión.</Alert>
    </div>
  ),
};
