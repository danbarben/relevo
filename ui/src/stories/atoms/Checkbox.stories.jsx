import { Checkbox } from '../../index.js';

export default {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  args: { label: 'Toda la semana', defaultChecked: true, disabled: false },
};

export const Playground = {};

export const States = {
  render: () => (
    <div style={{ display: 'grid' }}>
      <Checkbox label="Lunes" defaultChecked />
      <Checkbox label="Martes" />
      <Checkbox label="Desactivado" disabled />
      <Checkbox label="Desactivado y marcado" disabled defaultChecked />
    </div>
  ),
};
