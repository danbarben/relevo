import { BottomNav, Card, Avatar } from '../../index.js';
import { NAV_ITEMS } from '../data.js';

export default {
  title: 'Organisms/BottomNav',
  component: BottomNav,
  args: { items: NAV_ITEMS, defaultValue: 'agenda', solid: false, inline: true },
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ maxWidth: 390, margin: '0 auto', padding: '16px 0' }}><Story /></div>],
};

/** The bar on its own. */
export const Playground = { args: { solid: true } };

/**
 * Glass: the colour of what scrolls beneath shows through, blurred, while the
 * labels stay in full ink. Scroll the panel to pass the cards under the bar.
 */
export const OverScrollingContent = {
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <Story />],
  render: (args) => (
    <div style={{ position: 'relative', width: 390, height: 640, margin: '0 auto', overflow: 'hidden', background: 'var(--rl-bg)' }}>
      <div role="region" aria-label="Agenda" tabIndex={0} style={{ height: '100%', overflowY: 'auto', padding: '16px 16px 120px', display: 'grid', gap: 16, alignContent: 'start' }}>
        {['Martes 22', 'Miércoles 23', 'Jueves 24'].map((t, i) => (
          <Card key={t} title={t} subtitle={i % 3 === 2 ? 'Nadie cubre' : 'Cubierto'} media={<Avatar name={i % 2 ? 'Sara Ruiz' : 'Ana López'} person={i % 2 ? 'partner' : 'me'} />}>
            {i % 2 ? 'Sara recoge a Lía y Teo a las 14:00.' : 'Tú recoges a Lía y Teo a las 16:30.'}
          </Card>
        ))}
        <Card variant="hero" title="Esta semana" subtitle="3 días sin cubrir" />
        <Card variant="milestone" title="¡Diciembre cubierto!" subtitle="31 de 31 días" />
        <Card variant="feature" title="Nuevo: comparte el plan" subtitle="Envía la semana por WhatsApp" />
        {['Viernes 25', 'Lunes 28', 'Martes 29'].map((t) => (
          <Card key={t} title={t} subtitle="Cubierto" media={<Avatar name="Sara Ruiz" person="partner" />}>Sara recoge a Lía y Teo a las 14:00.</Card>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 16 }}>
        <BottomNav {...args} />
      </div>
    </div>
  ),
};

export const Solid = { args: { solid: true } };
