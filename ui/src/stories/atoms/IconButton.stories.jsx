import { IconButton, ICON_NAMES } from '../../index.js';

export default {
  title: 'Atoms/IconButton',
  component: IconButton,
  args: { icon: 'edit', label: 'Editar', variant: 'standard', size: 'md', tone: 'neutral', disabled: false },
  argTypes: {
    icon: { control: 'select', options: ICON_NAMES },
    variant: { control: 'inline-radio', options: ['standard', 'soft', 'contained', 'outlined'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    tone: { control: 'inline-radio', options: ['neutral', 'primary', 'danger'] },
  },
};

export const Playground = {};

export const Variants = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconButton icon="menu" label="Menú" />
      <IconButton icon="bell" label="Avisos" />
      <IconButton icon="relay" label="Cambiar turno" variant="soft" />
      <IconButton icon="plus" label="Añadir" variant="contained" />
      <IconButton icon="chevron-right" label="Mes siguiente" variant="outlined" size="lg" />
      <IconButton icon="trash" label="Borrar" tone="danger" />
      <IconButton icon="settings" label="Ajustes" size="sm" />
      <IconButton icon="more" label="Más" disabled />
    </div>
  ),
};
