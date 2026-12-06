import { useState } from 'react';
import { Dialog, BottomSheet, Drawer, Button, NavItem, RadioGroup } from '../../index.js';

export default {
  title: 'Organisms/Overlays',
  component: Dialog,
  parameters: { layout: 'fullscreen' },
};

const Frame = ({ children, height = 420 }) => (
  <div style={{ position: 'relative', height, overflow: 'hidden', background: 'var(--rl-bg)' }}>{children}</div>
);

/** One question, at most two actions; the primary repeats its verb. */
export const DialogStory = {
  name: 'Dialog',
  args: {
    title: '¿Quitar el evento?',
    children: 'Avisaremos a la abuela de que ya no hace falta que recoja a los niños el 30.',
    actions: [{ label: 'Quitar el evento' }, { label: 'Cancelar' }],
    inline: true,
  },
  render: (args) => <Frame><Dialog {...args} /></Frame>,
};

/** A form sheet. No close icon: drag the handle down, tap the handle or outside, or press Escape. Actions stack full width, primary first. */
export const BottomSheetStory = {
  name: 'BottomSheet',
  render: () => (
    <Frame height={520}>
      <div style={{ maxWidth: 390, height: '100%', margin: '0 auto', position: 'relative' }}>
        <BottomSheet inline title="Martes 23 de diciembre" onClose={() => {}} actions={[{ label: 'Guardar' }, { label: 'Pedir cuidador', variant: 'secondary' }]}>
          <RadioGroup legend="¿Quién recoge?" defaultValue="me" options={[{ value: 'me', label: 'Tú' }, { value: 'partner', label: 'Sara' }, { value: 'grandma', label: 'La abuela' }]} />
        </BottomSheet>
      </div>
    </Frame>
  ),
};


export const DrawerStory = {
  name: 'Drawer',
  render: () => (
    <Frame>
      <Drawer inline title="Relevo" onClose={() => {}} footer={<Button variant="tertiary" startIcon="logout">Cerrar sesión</Button>}>
        <NavItem icon="calendar" label="Agenda" active />
        <NavItem icon="child" label="Niños" />
        <NavItem icon="bell" label="Avisos" count={3} />
        <NavItem icon="settings" label="Ajustes" />
      </Drawer>
    </Frame>
  ),
};

/** Real modal behaviour: focus moves in, Tab is trapped, Escape closes, focus returns. */
export const TryTheModal = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 24 }}>
        <Button onClick={() => setOpen(true)}>Quitar el evento</Button>
        <Dialog open={open} title="¿Quitar el evento?" onClose={() => setOpen(false)} actions={[{ label: 'Quitar el evento', onClick: () => setOpen(false) }, { label: 'Cancelar', onClick: () => setOpen(false) }]}>
          Avisaremos a la abuela.
        </Dialog>
      </div>
    );
  },
};
