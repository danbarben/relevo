import { useState } from 'react';
import { Snackbar, Toast, Button } from '../../index.js';

export default {
  title: 'Molecules/Snackbar and Toast',
  component: Snackbar,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ position: 'relative', height: 220 }}><Story /></div>],
};

/** Every change confirms with a full sentence and "Deshacer". */
export const SnackbarStory = {
  name: 'Snackbar',
  args: { message: 'Marcado como vacaciones: 3 días, del 23 al 25.', action: { label: 'Deshacer' }, autoHideDuration: null, inline: true },
};

export const SnackbarError = {
  args: { message: 'No se ha podido guardar.', action: { label: 'Reintentar' }, autoHideDuration: null, inline: true, error: true },
};

/** A small confirmation nobody needs to undo. */
export const ToastStory = {
  name: 'Toast',
  render: () => <Toast message="Enlace copiado." autoHideDuration={null} inline />,
};

export const TryIt = {
  render: () => {
    const [snack, setSnack] = useState(false);
    const [toast, setToast] = useState(false);
    return (
      <div style={{ padding: 24, display: 'flex', gap: 8 }}>
        <Button onClick={() => setSnack(true)}>Marcar vacaciones</Button>
        <Button variant="secondary" onClick={() => setToast(true)}>Copiar enlace</Button>
        <Snackbar open={snack} inline message="Marcado como vacaciones: 3 días." action={{ label: 'Deshacer', onClick: () => setSnack(false) }} onClose={() => setSnack(false)} />
        <Toast open={toast} inline position="top" message="Enlace copiado." onClose={() => setToast(false)} />
      </div>
    );
  },
};
