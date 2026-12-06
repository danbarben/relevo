import { ButtonGroup, AvatarGroup, Button } from '../../index.js';

export default {
  title: 'Molecules/Groups',
  component: ButtonGroup,
};

export const ButtonGroupStory = {
  name: 'ButtonGroup',
  /** The group fills its row; `fullWidth` gives every button the same width. */
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxWidth: 390 }}>
      <ButtonGroup label="Repartir" fullWidth>
        <Button>Tú</Button>
        <Button>Sara</Button>
        <Button>Mitad</Button>
      </ButtonGroup>
      <ButtonGroup label="Exportar" variant="primary" size="sm">
        <Button startIcon="upload">PDF</Button>
        <Button>Calendario</Button>
      </ButtonGroup>
    </div>
  ),
};

export const AvatarGroupStory = {
  name: 'AvatarGroup',
  render: () => (
    <div style={{ display: 'flex', gap: 40 }}>
      <AvatarGroup label="Quién está" people={[{ name: 'Ana López', person: 'me' }, { name: 'Sara Ruiz', person: 'partner' }, { name: 'La abuela', person: 'person3' }]} />
      <AvatarGroup label="Familia" max={4} people={['Ana López', 'Sara Ruiz', 'La abuela', 'Luis', 'Lía', 'Teo'].map((n, i) => ({ name: n, person: ['me', 'partner', 'person3', 'person4', 'kid', 'kid'][i] }))} />
    </div>
  ),
};
