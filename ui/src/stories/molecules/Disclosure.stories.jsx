import { Menu, Accordion } from '../../index.js';

export default {
  title: 'Molecules/Menu and Accordion',
  component: Menu,
};

/** Arrow keys, Home and End move between items; Escape closes. */
export const MenuStory = {
  name: 'Menu',
  args: {
    label: 'Día',
    items: [
      { label: 'Marcar vacaciones', icon: 'sun' },
      { label: 'Pedir cuidador', icon: 'users' },
      { label: 'Cambiar turno', icon: 'relay' },
      { separator: true },
      { label: 'Quitar el evento', icon: 'trash', danger: true },
    ],
  },
};

export const MenuWithChoice = {
  args: {
    label: 'Vista del calendario',
    items: [{ label: 'Mes', checked: true }, { label: 'Año', checked: false }, { label: 'Lista', checked: false }],
  },
};

export const AccordionStory = {
  name: 'Accordion',
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <Accordion
        defaultOpen={['a']}
        items={[
          { id: 'a', title: '¿Quién ve el calendario?', summary: 'Tu familia y quien invites', content: 'Solo las personas que invites. Puedes quitar a cualquiera desde Equipo.' },
          { id: 'b', title: 'Festivos locales', summary: 'Madrid', content: 'Elige tu comunidad y tu municipio en Ajustes.' },
          { id: 'c', title: 'Exportar', content: 'Descarga el plan en PDF o súmalo a tu calendario.' },
        ]}
      />
    </div>
  ),
};
