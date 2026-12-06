import { useState } from 'react';
import { SetupChecklist, NotificationPanel, countLabel, Badge, IconButton } from '../../index.js';

const STEPS = [
  { key: 'kids', label: 'Añade a tus hijos', done: true },
  { key: 'school', label: 'Elige el calendario escolar', done: true },
  { key: 'partner', label: 'Invita a la otra parte', done: false, action: { label: 'Invitar' } },
  { key: 'pattern', label: 'Elige el reparto', done: false, action: { label: 'Elegir' } },
];

const NOTIFICATIONS = [
  { id: 1, title: 'Sara ha aceptado el cambio', detail: 'Viernes 18 de diciembre', time: 'hace 2 h', unread: true },
  { id: 2, title: 'La abuela se queda con Lía y Teo', detail: 'Del 23 al 25 de diciembre', time: 'hace 5 h', unread: true },
  { id: 3, title: 'Nadie se queda con Lía y Teo el 31 de diciembre', detail: 'Pide a alguien que se quede', time: 'ayer', unread: false },
];

export default {
  title: 'Organisms/Home',
  parameters: {
    docs: {
      description: {
        component: 'The organisms on the Calendar (home) screen: the onboarding checklist and the notification list. `countLabel(n)` gives the AppBar bell badge its text ("99+" above 99).',
      },
    },
  },
};

/** Closed: the header reads "Primeros pasos", "2 de 4" and the bar. */
export const SetupChecklistClosed = {
  render: () => <div style={{ maxWidth: 390 }}><SetupChecklist items={STEPS} /></div>,
};

/** Open: done steps show a check (and "Hecho" to screen readers); pending ones their action. */
export const SetupChecklistOpen = {
  render: () => <div style={{ maxWidth: 390 }}><SetupChecklist items={STEPS} defaultOpen /></div>,
};

/** Every step done: the checklist renders nothing. */
export const SetupChecklistComplete = {
  render: () => (
    <div style={{ maxWidth: 390 }}>
      <SetupChecklist items={STEPS.map((s) => ({ ...s, done: true }))} />
      <p>(La lista no se muestra cuando todo está hecho.)</p>
    </div>
  ),
};

/** Unread rows carry a dot, a bolder title and "Sin leer" for screen readers. */
export const Notifications = {
  render: () => {
    const [items, setItems] = useState(NOTIFICATIONS);
    return (
      <div style={{ maxWidth: 390 }}>
        <NotificationPanel items={items} onMarkAll={() => setItems((xs) => xs.map((x) => ({ ...x, unread: false })))} />
      </div>
    );
  },
};

export const NotificationsEmpty = {
  render: () => <div style={{ maxWidth: 390 }}><NotificationPanel items={[]} /></div>,
};

/** The AppBar bell with its badge text from countLabel. */
export const BellBadge = {
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      {[3, 120].map((n) => (
        <Badge key={n} count={countLabel(n)} label={`${countLabel(n)} notificaciones sin leer`}>
          <IconButton icon="bell" label="Notificaciones" />
        </Badge>
      ))}
    </div>
  ),
};
