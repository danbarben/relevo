import { Switch } from '../../index.js';

export default {
  title: 'Atoms/Switch',
  component: Switch,
  args: { label: 'Avisarme el día antes', defaultChecked: true, disabled: false },
};

export const Playground = {};

export const States = {
  render: () => (
    <div style={{ display: 'grid' }}>
      <Switch label="Avisarme el día antes" defaultChecked />
      <Switch label="Festivos locales" />
      <Switch label="Desactivado" disabled />
    </div>
  ),
};
