import { Badge, Icon, Avatar } from '../../index.js';

export default {
  title: 'Atoms/Badge',
  component: Badge,
  args: { count: 3, max: 99, dot: false, tone: 'accent', label: '3 avisos' },
  argTypes: { tone: { control: 'inline-radio', options: ['accent', 'danger', 'success'] } },
  render: (args) => <Badge {...args}><Icon name="bell" size={24} /></Badge>,
};

export const Playground = {};

export const Variants = {
  render: () => (
    <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
      <Badge count={3} label="3 avisos"><Icon name="bell" size={24} /></Badge>
      <Badge count={120} tone="danger" label="120 días sin cubrir"><Icon name="calendar" size={24} /></Badge>
      <Badge dot tone="success" label="En línea"><Avatar name="Ana López" person="me" size={40} /></Badge>
    </div>
  ),
};
