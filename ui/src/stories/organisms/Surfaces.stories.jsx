import { useState } from 'react';
import { Card, Table, AppBar, EmptyState, Banner, Button, IconButton, Avatar, Label } from '../../index.js';

export default {
  title: 'Organisms/Surfaces',
  component: Card,
};

export const CardPlayground = {
  args: { variant: 'elevated', title: 'Martes 24', subtitle: 'Nochebuena', children: 'Sara recoge a Lía y Teo a las 14:00.' },
  argTypes: { variant: { control: 'inline-radio', options: ['elevated', 'outlined', 'sunken', 'hero', 'milestone', 'feature'] } },
  render: (args) => (
    <div style={{ maxWidth: 360 }}>
      <Card {...args} media={<Avatar name="Sara Ruiz" person="partner" />} action={<IconButton icon="more" label="Más" />} footer={<Button variant="tertiary">Ver el día</Button>} />
    </div>
  ),
};

export const Cards = {
  render: () => {
    const [sel, setSel] = useState('a');
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, alignItems: 'start' }}>
        <Card variant="hero" title="Esta semana" subtitle="Del 21 al 27 de diciembre">
          <p style={{ margin: '0 0 16px', font: 'var(--rl-text-h1)' }}>3 días sin cubrir</p>
          <Button>Pedir cuidador</Button>
        </Card>
        <Card variant="outlined" title="Diciembre" subtitle="3 días sin cubrir">
          <Label tone="danger" icon="warning">Sin cubrir</Label>
        </Card>
        <Card variant="sunken" title="Consejo">Marca los festivos locales en Ajustes.</Card>
        <Card variant="outlined" title="Plan A" subtitle="Turnos de mañana" onClick={() => setSel('a')} selected={sel === 'a'} />
        <Card variant="outlined" title="Plan B" subtitle="Turnos de tarde" onClick={() => setSel('b')} selected={sel === 'b'} />
      </div>
    );
  },
};

/**
 * The two gradients. `milestone` celebrates an achievement (one per screen);
 * `feature` introduces something new or leads a section. Both keep dark ink.
 */
export const Gradients = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, alignItems: 'start' }}>
      <Card variant="milestone" title="¡Diciembre cubierto!" subtitle="Todos los días tienen a alguien">
        <p style={{ margin: '0 0 16px', font: 'var(--rl-text-h1)' }}>31 de 31 días</p>
        <Button variant="secondary">Ver el mes</Button>
      </Card>
      <Card variant="feature" title="Nuevo: comparte el plan" subtitle="Envía la semana a la abuela por WhatsApp" footer={<Button variant="tertiary">Más tarde</Button>}>
        Un enlace con los días que le toca y la hora de recogida.
      </Card>
    </div>
  ),
};

export const TableStory = {
  name: 'Table',
  render: () => {
    const [sel, setSel] = useState(['ana']);
    return (
      <div style={{ maxWidth: 640 }}>
        <Table
          caption="Vacaciones 2026"
          selectable
          selected={sel}
          onSelect={setSel}
          columns={[{ key: 'name', label: 'Persona' }, { key: 'used', label: 'Usados', numeric: true }, { key: 'left', label: 'Quedan', numeric: true }]}
          rows={[{ id: 'ana', name: 'Ana', used: 28, left: 32 }, { id: 'sara', name: 'Sara', used: 19, left: 41 }, { id: 'abu', name: 'La abuela', used: 6, left: '—' }]}
        />
      </div>
    );
  },
};

export const AppBarStory = {
  name: 'AppBar',
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxWidth: 420 }}>
      <AppBar title="Diciembre 2026" subtitle="3 días sin cubrir" onMenu={() => {}} actions={[{ icon: 'bell', label: 'Avisos' }, { icon: 'search', label: 'Buscar' }]} />
      <AppBar as="div" variant="surface" title="Ajustes" onBack={() => {}} />
    </div>
  ),
};

export const EmptyStateStory = {
  name: 'EmptyState',
  args: { icon: 'calendar', title: 'Aún no hay días marcados', description: 'Toca un día del calendario para marcar vacaciones, festivos o pedir un cuidador.', action: { label: 'Marcar días', icon: 'plus' } },
  render: (args) => <EmptyState {...args} />,
};

export const Banners = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxWidth: 560 }}>
      <Banner eyebrow="Nuevo" title="Importa el calendario escolar" description="Haz una foto al PDF del colegio y marcamos los días sin cole por ti." action={{ label: 'Subir imagen o PDF', icon: 'upload' }} onClose={() => {}} />
      <Banner tone="primary" title="Invita a Sara" description="Compartid el calendario y repartid los días." action={{ label: 'Invitar' }} />
      <Banner tone="neutral" title="Festivos locales" description="Añade los de tu municipio." action={{ label: 'Elegir municipio' }} />
    </div>
  ),
};
