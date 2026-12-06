import { Button, ICON_NAMES } from '../../index.js';

export default {
  title: 'Atoms/Button',
  component: Button,
  args: { children: 'Pedir cuidador', variant: 'primary', size: 'md', loading: false, disabled: false, fullWidth: false, danger: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    startIcon: { control: 'select', options: [undefined, ...ICON_NAMES] },
    endIcon: { control: 'select', options: [undefined, ...ICON_NAMES] },
  },
};

export const Playground = {};

const row = { display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' };
const VARIANTS = [
  ['primary', 'Pedir cuidador', 'One per view: the action with the verb.'],
  ['secondary', 'Me quedo yo', 'The alternative to the primary action.'],
  ['tertiary', 'Cancelar', 'Low emphasis: cancel, dismiss, see more.'],
];

/**
 * Three levels of emphasis. Primary is filled in the main colour, secondary is
 * outlined in the softer coral, tertiary is text only. Read a screen from the
 * primary outwards: one primary, then secondary, then tertiary.
 */
export const Variants = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {VARIANTS.map(([v, label, note]) => (
        <div key={v} style={{ display: 'grid', gap: 8 }}>
          <p style={{ margin: 0, font: 'var(--rl-text-label)', color: 'var(--rl-ink-2)' }}>{v} · {note}</p>
          <div style={row}>
            <Button variant={v} size="sm">{label}</Button>
            <Button variant={v}>{label}</Button>
            <Button variant={v} size="lg" startIcon="plus">{label}</Button>
            <Button variant={v} disabled>{label}</Button>
          </div>
        </div>
      ))}
    </div>
  ),
};

/**
 * `danger` marks a destructive action in the danger ink, on any variant. The
 * label names what is lost ("Eliminar a Lía"), so colour is never the only cue.
 * Use tertiary at the foot of a screen, as the kid's page does.
 */
export const Danger = {
  render: () => (
    <div style={row}>
      <Button variant="tertiary" danger>Eliminar a Lía</Button>
      <Button variant="secondary" danger>Eliminar a Lía</Button>
      <Button danger startIcon="trash">Eliminar a Lía</Button>
      <Button variant="tertiary" danger disabled>Eliminar a Lía</Button>
    </div>
  ),
};

/** The usual pairing at the foot of a sheet or a dialog. */
export const ActionRow = {
  render: () => (
    <div style={{ maxWidth: 390, display: 'grid', gap: 8 }}>
      <Button fullWidth>Pedir cuidador</Button>
      <Button variant="secondary" fullWidth>Me quedo yo</Button>
      <Button variant="tertiary" fullWidth>Ahora no</Button>
    </div>
  ),
};

export const SizesAndStates = {
  render: () => (
    <div style={row}>
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg" startIcon="plus">Añadir vacaciones</Button>
      <Button loading>Guardando</Button>
      <Button disabled>Desactivado</Button>
    </div>
  ),
};

const TOKENS = [
  ['primary', ['bg', 'bg-hover', 'bg-pressed', 'text']],
  ['secondary', ['border', 'text', 'bg-hover', 'bg-pressed']],
  ['tertiary', ['text', 'bg-hover', 'bg-pressed']],
  ['disabled', ['bg', 'border', 'text']],
];

/** The colour tokens behind each variant, in the current theme, and the two label styles. */
export const Tokens = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, font: 'var(--rl-text-body-sm)', color: 'var(--rl-ink)' }}>
      {TOKENS.map(([v, keys]) => (
        <div key={v} style={{ display: 'grid', gap: 8 }}>
          <h3 style={{ margin: 0, font: 'var(--rl-text-h3)' }}>{v}</h3>
          {keys.map((k) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ width: 40, height: 24, borderRadius: 8, background: `var(--rl-btn-${v}-${k})`, boxShadow: 'inset 0 0 0 1px var(--rl-line-strong)' }} />
              <code>--rl-btn-{v}-{k}</code>
            </div>
          ))}
        </div>
      ))}
      <div style={{ display: 'grid', gap: 8 }}>
        <h3 style={{ margin: 0, font: 'var(--rl-text-h3)' }}>Labels</h3>
        <span style={{ font: 'var(--rl-text-btn)' }}>--rl-text-btn · 600 16/24 (medium, large)</span>
        <span style={{ font: 'var(--rl-text-btn-sm)' }}>--rl-text-btn-sm · 600 14/16 (small)</span>
      </div>
    </div>
  ),
};
