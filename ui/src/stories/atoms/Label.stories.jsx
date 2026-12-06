import { Label, ICON_NAMES } from '../../index.js';

export default {
  title: 'Atoms/Label',
  component: Label,
  args: { children: 'Cubierto', tone: 'success', variant: 'soft', dot: false },
  argTypes: {
    tone: { control: 'inline-radio', options: ['neutral', 'accent', 'success', 'warning', 'danger'] },
    variant: { control: 'inline-radio', options: ['soft', 'solid', 'outlined'] },
    icon: { control: 'select', options: [undefined, ...ICON_NAMES] },
  },
};

export const Playground = {};

export const Variants = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {['soft', 'solid', 'outlined'].map((v) => (
        <div key={v} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Label variant={v} tone="accent">Pendiente</Label>
          <Label variant={v} tone="danger" icon="warning">Sin cubrir</Label>
          <Label variant={v} tone="success" dot>Cubierto</Label>
          <Label variant={v} tone="warning">Festivo</Label>
          <Label variant={v}>12 días</Label>
        </div>
      ))}
    </div>
  ),
};
