import { Tooltip, IconButton } from '../../index.js';

export default {
  title: 'Atoms/Tooltip',
  component: Tooltip,
  args: { title: 'Cambiar turno', placement: 'top', open: true },
  argTypes: { placement: { control: 'inline-radio', options: ['top', 'bottom'] } },
  render: (args) => (
    <div style={{ padding: '48px 0', display: 'flex', justifyContent: 'center' }}>
      <Tooltip {...args}><IconButton icon="relay" label="Cambiar turno" variant="outlined" /></Tooltip>
    </div>
  ),
};

export const Playground = {};
