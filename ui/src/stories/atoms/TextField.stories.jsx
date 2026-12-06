import { TextField, ICON_NAMES } from '../../index.js';

export default {
  title: 'Atoms/TextField',
  component: TextField,
  args: { label: 'Correo', placeholder: 'ana@ejemplo.com', help: 'Te avisaremos aquí.', variant: 'outlined', size: 'md', icon: 'mail', error: false, disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['outlined', 'filled'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    icon: { control: 'select', options: [undefined, ...ICON_NAMES] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

export const Playground = {};

export const States = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <TextField label="Nombre" defaultValue="Ana López" />
      <TextField label="Fecha" defaultValue="31/02" error help="Escribe una fecha que exista, como 24/12." />
      <TextField label="Nota" placeholder="Opcional" variant="filled" size="sm" />
      <TextField label="Desactivado" defaultValue="No editable" disabled />
    </div>
  ),
};
