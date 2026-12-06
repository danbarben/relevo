import { Icon, ICON_NAMES } from '../../index.js';

export default {
  title: 'Foundations/Overview',
  parameters: { controls: { disable: true } },
};

const box = { borderRadius: 16, boxShadow: '0 0 0 1px var(--rl-line)', overflow: 'hidden', background: 'var(--rl-surface)' };
const cap = { font: 'var(--rl-text-caption)', color: 'var(--rl-ink-2)', margin: 0 };

const Swatch = ({ name, token, hex, ink = 'var(--rl-ink)' }) => (
  <figure style={{ ...box, margin: 0 }}>
    <div style={{ height: 72, background: `var(${token})`, color: ink, display: 'grid', placeItems: 'end start', padding: 8, font: '700 24px/32px var(--rl-font-body)' }}>Aa</div>
    <figcaption style={{ padding: '8px 12px 12px', display: 'grid', gap: 2 }}>
      <b style={{ font: 'var(--rl-text-label)' }}>{name}</b>
      <code style={cap}>{token}</code>
      {hex && <code style={cap}>{hex}</code>}
    </figcaption>
  </figure>
);

const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 };
const h = { font: 'var(--rl-text-h2)', margin: '32px 0 16px' };

/**
 * 60 % warm white ground (#FFFCF7), 30 % light cream surfaces (#FFF6EA), 10 % coral accent. Filled actions use
 * crimson, because white on coral is only 2.99:1 (dark ink on coral is fine). Raspberry and the
 * control border reach only 3:1 with either ink, so they carry large or bold
 * text (24px), icons and edges, never small text.
 */
export const Colour = {
  render: () => (
    <div>
      <div style={{ display: 'flex', height: 56, borderRadius: 16, overflow: 'hidden', boxShadow: '0 0 0 1px var(--rl-line)' }} aria-label="60 30 10">
        <div style={{ flex: 60, background: 'var(--rl-bg)', display: 'grid', placeItems: 'center', font: 'var(--rl-text-label)' }}>60 % ground</div>
        <div style={{ flex: 30, background: 'var(--rl-surface)', display: 'grid', placeItems: 'center', font: 'var(--rl-text-label)' }}>30 % surface</div>
        <div style={{ flex: 10, background: 'var(--rl-accent)', color: 'var(--rl-on-accent)', display: 'grid', placeItems: 'center', font: 'var(--rl-text-label)' }}>10 %</div>
      </div>
      <h2 style={h}>Roles</h2>
      <div style={grid}>
        <Swatch name="Ground (60 %)" token="--rl-bg" />
        <Swatch name="Surface (30 %)" token="--rl-surface" />
        <Swatch name="Sunken surface" token="--rl-surface-sunken" />
        <Swatch name="Accent (10 %)" token="--rl-accent" ink="var(--rl-on-accent)" />
        <Swatch name="Accent tint" token="--rl-accent-soft" ink="var(--rl-on-accent-soft)" />
        <Swatch name="Primary action" token="--rl-primary" ink="var(--rl-on-primary)" />
        <Swatch name="Text primary" token="--rl-text-primary" hex="#1B1C14" ink="var(--rl-surface)" />
        <Swatch name="Text secondary" token="--rl-text-secondary" hex="#64655C" ink="var(--rl-surface)" />
        <Swatch name="Hairline" token="--rl-line" />
        <Swatch name="Control border" token="--rl-line-strong" ink="var(--rl-surface)" />
      </div>
      <h2 style={h}>Status</h2>
      <div style={grid}>
        <Swatch name="Danger" token="--rl-danger-soft" ink="var(--rl-danger-ink)" />
        <Swatch name="Warning" token="--rl-warning-soft" ink="var(--rl-warning-ink)" />
        <Swatch name="Success" token="--rl-success-soft" ink="var(--rl-success-ink)" />
        <Swatch name="Info" token="--rl-info-soft" ink="var(--rl-info-ink)" />
      </div>
      <h2 style={h}>Gradients</h2>
      <div style={grid}>
        <Swatch name="Milestone" token="--rl-gradient-milestone" ink="var(--rl-on-gradient-milestone)" />
        <Swatch name="Feature" token="--rl-gradient-feature" ink="var(--rl-on-gradient-feature)" />
      </div>
      <h2 style={h}>Brand palette</h2>
      <div style={grid}>
        <Swatch name="Coral (brand)" token="--rl-coral" hex="#FF5E5E" ink="#1B1C14" />
        <Swatch name="Cream" token="--rl-cream" hex="#FCEDD8" ink="#1B1C14" />
        <Swatch name="Yellow" token="--rl-yellow" hex="#FFD464" ink="#1B1C14" />
        <Swatch name="Raspberry" token="--rl-raspberry" hex="#E23C64" ink="#FFFFFF" />
        <Swatch name="Crimson" token="--rl-crimson" hex="#B0183D" ink="#FFFFFF" />
        <Swatch name="Mint" token="--rl-mint" hex="#A7E7D5" ink="#1F3B3A" />
        <Swatch name="Green" token="--rl-green" hex="#2FBF9B" ink="#1F3B3A" />
        <Swatch name="Forest" token="--rl-forest" hex="#1F3B3A" ink="#FFFFFF" />
      </div>
    </div>
  ),
};

/** Castoro for headings, Epilogue for everything else. Line heights sit on the 8px grid. */
export const Typography = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {[
        ['--rl-text-display', 'Display · Castoro 40/48', 'Diciembre 2026'],
        ['--rl-text-h1', 'H1 · Castoro 32/40', '3 días sin cubrir'],
        ['--rl-text-h2', 'H2 · Castoro 24/32', 'Esta semana'],
        ['--rl-text-h3', 'H3 · Castoro 20/24', 'Martes 23 de diciembre'],
        ['--rl-text-body', 'Body · Epilogue 16/24', 'Sara recoge a Lía y Teo a las 14:00.'],
        ['--rl-text-body-sm', 'Body small · Epilogue 14/20', 'Del 23 al 25 de diciembre nadie recoge a los niños.'],
        ['--rl-text-label', 'Label · Epilogue 600 14/16', 'Pedir cuidador'],
        ['--rl-text-caption', 'Caption · Epilogue 500 12/16', 'Te avisaremos aquí.'],
      ].map(([t, name, sample]) => (
        <div key={t} style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 16, alignItems: 'baseline' }}>
          <div><b style={{ font: 'var(--rl-text-label)' }}>{name}</b><br /><code style={cap}>{t}</code></div>
          <span style={{ font: `var(${t})` }}>{sample}</span>
        </div>
      ))}
    </div>
  ),
};

/** Space on an 8px grid (4 is the half-step). Radii by use. */
export const SpaceAndShape = {
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      <div style={{ display: 'grid', gap: 8 }}>
        {[['half', 4], ['1', 8], ['2', 16], ['3', 24], ['4', 32], ['5', 40], ['6', 48]].map(([n, px]) => (
          <div key={n} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 16, alignItems: 'center' }}>
            <code style={cap}>--rl-space-{n} · {px}px</code>
            <span style={{ width: px, height: 16, borderRadius: 2, background: 'var(--rl-accent)' }} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {[['line', 2, 'calendar lines'], ['sm', 8, 'fields, alerts, toasts'], ['md', 16, 'cards, dialogs'], ['lg', 24, 'sheets'], ['nav', 24, 'bottom nav'], ['pill', 999, 'buttons, chips']].map(([n, r, use]) => (
          <div key={n} style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
            <span style={{ width: 96, height: 64, borderRadius: Math.min(r, 32), background: 'var(--rl-surface)', boxShadow: 'var(--rl-shadow-1), 0 0 0 1px var(--rl-line)' }} />
            <code style={cap}>--rl-radius-{n}</code>
            <span style={cap}>{use}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        {[1, 2, 3].map((n) => (
          <span key={n} style={{ width: 120, height: 72, display: 'grid', placeItems: 'center', borderRadius: 16, background: 'var(--rl-surface)', boxShadow: `var(--rl-shadow-${n})`, ...cap }}>--rl-shadow-{n}</span>
        ))}
      </div>
    </div>
  ),
};

/** Every icon: a 24px grid, 2px stroke, drawn in currentColor. */
export const Icons = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))', gap: 8 }}>
      {ICON_NAMES.map((n) => (
        <figure key={n} style={{ ...box, margin: 0, display: 'grid', justifyItems: 'center', gap: 8, padding: '16px 8px' }}>
          <Icon name={n} size={24} />
          <figcaption style={cap}>{n}</figcaption>
        </figure>
      ))}
    </div>
  ),
};
