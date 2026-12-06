import { Avatar } from '../../index.js';

export default {
  title: 'Atoms/Avatar',
  component: Avatar,
  args: { name: 'Ana López', person: 'me', size: 40, shape: 'circle' },
  argTypes: {
    person: { control: 'select', options: ['me', 'partner', 'person3', 'person4', 'kid', 'neutral'] },
    shape: { control: 'inline-radio', options: ['circle', 'rounded'] },
    size: { control: { type: 'range', min: 24, max: 96, step: 8 } },
  },
};

export const Playground = {};

/** Each person keeps one colour everywhere in the app. */
export const People = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Avatar name="Ana López" person="me" />
      <Avatar name="Sara Ruiz" person="partner" />
      <Avatar name="La abuela" person="person3" />
      <Avatar name="Luis" person="person4" />
      <Avatar name="Lía" person="kid" shape="rounded" />
      <Avatar name="Teo" person="kid" shape="rounded" />
      <Avatar name="Sin cuenta" person="neutral" size={32} />
      <Avatar name="Ana López" person="me" size={64} />
    </div>
  ),
};
