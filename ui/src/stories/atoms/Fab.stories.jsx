import { Fab, ICON_NAMES } from '../../index.js';

export default {
  title: 'Atoms/Fab',
  component: Fab,
  args: { icon: 'plus', label: 'Añadir día', extended: false, tone: 'primary', size: 'md' },
  argTypes: {
    icon: { control: 'select', options: ICON_NAMES },
    tone: { control: 'inline-radio', options: ['primary', 'accent', 'surface'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
};

export const Playground = {};

export const Variants = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Fab label="Añadir" />
      <Fab label="Añadir día" extended />
      <Fab label="Hoy" icon="calendar" tone="accent" />
      <Fab label="Cambiar" icon="relay" tone="surface" />
      <Fab label="Añadir" size="sm" />
    </div>
  ),
};
