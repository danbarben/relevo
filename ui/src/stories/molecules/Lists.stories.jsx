import { ListItem, KidCard, Avatar, Label, Icon, Stack } from '../../index.js';

export default {
  title: 'Molecules/ListItem and KidCard',
  component: ListItem,
  decorators: [(Story) => <div style={{ maxWidth: 400 }}><Story /></div>],
};

/** A static row: a `<div>`, no chevron. */
export const Default = {
  args: {
    media: <Avatar name="Sara Gómez" person="partner" />,
    title: 'Sara Gómez',
    detail: 'Madre',
    trailing: <Label tone="success">Admin</Label>,
  },
};

/** With `onClick` the row is a button named by its title and ends in a chevron. */
export const Clickable = {
  render: () => (
    <Stack gap={0}>
      <ListItem media={<Avatar name="Daniel Ruiz" person="me" />} title="Daniel Ruiz" detail="Padre" onClick={() => {}} />
      <ListItem media={<Avatar name="Sara Gómez" person="partner" />} title="Sara Gómez" detail="Madre" trailing={<Label>Admin</Label>} onClick={() => {}} />
      <ListItem media={<Icon name="calendar" />} title="Inglés" detail="Martes y jueves, 17:00" href="#ingles" />
    </Stack>
  ),
};

/** A long string title stays on one line with an ellipsis; `title` shows it in full on hover. */
export const LongText = {
  args: {
    media: <Avatar name="Abuela Carmen" person="person3" />,
    title: 'Recogida en el colegio y llevar a natación con la mochila azul',
    detail: 'Martes 24 de diciembre, de 16:30 a 18:00',
    trailing: '16:30',
    onClick: () => {},
  },
};

export const Kid = {
  name: 'KidCard',
  render: () => (
    <Stack gap={2}>
      <KidCard name="Lía" school="Colegio Montessori" next="Inglés, martes 17:00" onClick={() => {}} />
      <KidCard name="Mateo Alejandro Ruiz Gómez" school="CEIP Miguel de Cervantes" next="Natación, jueves 18:00" />
    </Stack>
  ),
};

/** Without a school calendar the card says so instead of leaving a gap. */
export const KidNoSchool = {
  name: 'KidCard, no school',
  render: () => <KidCard name="Lía" school={null} photo={null} next="Cumpleaños de Vera, sábado" />,
};
