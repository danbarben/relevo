// Markup builders for the Playground stories. Each one writes exactly the HTML
// documented in app/design-system/MARKUP.md, driven by Storybook args.
// Icons come from the design system's icons.js (window.rlIcon), loaded in preview.js.

export const COLORS = ['primary', 'secondary', 'inherit', 'default', 'success', 'warning', 'error', 'info'];
export const PEOPLE = ['me', 'partner', 'person3', 'person4', 'kid1', 'kid2', 'kid3', 'brand', 'default'];
export const ICONS = () => Object.keys(window.RelevoIcons || {});
export const ICON_NAMES = [
  'none', 'check', 'close', 'plus', 'minus', 'chevron-down', 'chevron-up', 'chevron-right', 'chevron-left', 'search',
  'info', 'warning', 'error', 'success', 'calendar', 'user', 'eye', 'eye-off', 'mail', 'users', 'menu', 'home', 'star',
  'settings', 'more', 'relay', 'trash', 'edit', 'bell', 'logout', 'upload', 'filter', 'sun', 'child', 'plan', 'school',
];

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const icon = (name, size = 20) => (name && name !== 'none' ? window.rlIcon(name, size) : '');
const cls = (...parts) => parts.filter(Boolean).join(' ');
let uid = 0;
const id = (p) => `${p}-${++uid}`;

const iconControl = { control: 'select', options: ICON_NAMES };
const colorControl = (options = COLORS) => ({ control: 'select', options });

/* ---------- Atoms ---------- */

export const button = ({ variant, size, color, label, icon: ic, disabled, loading }) => {
  const s = size === 'small' ? 16 : size === 'large' ? 20 : 18;
  const lead = loading ? `<span class="rl-spinner" style="width:${s}px;height:${s}px" aria-hidden="true"></span>` : icon(ic, s);
  return `<button type="button" class="${cls('rl-btn', `rl-btn--${variant}`, `rl-btn--${size}`, `rl-c-${color}`)}"${disabled || loading ? ' disabled=""' : ''}${loading ? ' aria-busy="true"' : ''}>${lead}<span>${esc(label)}</span></button>`;
};
button.args = { variant: 'contained', size: 'medium', color: 'primary', label: 'Pedir cuidador', icon: 'none', disabled: false, loading: false };
button.argTypes = {
  variant: { control: 'inline-radio', options: ['contained', 'outlined', 'soft', 'text', 'milestone'] },
  size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  color: colorControl(['primary', 'secondary', 'inherit', 'error']),
  icon: iconControl,
};

export const iconButton = ({ variant, size, color, icon: ic, label, disabled }) =>
  `<button type="button" aria-label="${esc(label)}" title="${esc(label)}" class="${cls('rl-iconbtn', `rl-iconbtn--${size}`, `rl-iconbtn--${variant}`, `rl-c-${color}`)}"${disabled ? ' disabled=""' : ''}>${icon(ic, size === 'small' ? 18 : size === 'large' ? 24 : 20)}</button>`;
iconButton.args = { variant: 'standard', size: 'medium', color: 'default', icon: 'edit', label: 'Editar', disabled: false };
iconButton.argTypes = {
  variant: { control: 'inline-radio', options: ['standard', 'soft', 'contained', 'outlined'] },
  size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  color: colorControl(['default', 'primary', 'secondary', 'error']),
  icon: iconControl,
  label: { description: 'Required: becomes aria-label and the tooltip' },
};

export const fab = ({ variant, size, color, icon: ic, label }) => {
  const ext = variant === 'extended';
  return `<button type="button"${ext ? '' : ` aria-label="${esc(label)}"`} class="${cls('rl-fab', `rl-fab--${size}`, `rl-fab--${variant}`, ext && 'rl-fab--ext', `rl-c-${color}`)}">${icon(ic, 24)}${ext ? `<span>${esc(label)}</span>` : ''}</button>`;
};
fab.args = { variant: 'circular', size: 'large', color: 'primary', icon: 'plus', label: 'Añadir día' };
fab.argTypes = {
  variant: { control: 'inline-radio', options: ['circular', 'extended', 'soft', 'outlined'] },
  size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  color: colorControl(['primary', 'inherit']),
  icon: iconControl,
};

export const label = ({ variant, color, text, icon: ic }) =>
  `<span class="${cls('rl-label', `rl-label--${variant}`, `rl-c-${color}`)}">${icon(ic, 14)}${esc(text)}</span>`;
label.args = { variant: 'soft', color: 'success', text: 'Cubierto', icon: 'none' };
label.argTypes = {
  variant: { control: 'inline-radio', options: ['soft', 'filled', 'outlined', 'inverted'] },
  color: colorControl(['primary', 'secondary', 'default', 'success', 'warning', 'error']),
  icon: iconControl,
};

export const chip = ({ variant, size, label: text, icon: ic, selected, person, deletable }) => {
  const av = person !== 'none'
    ? `<span class="rl-avatar rl-avatar--circular rl-p-${person}" style="width:24px;height:24px;font-size:10px" role="img" aria-label="${esc(text)}">${esc(text.charAt(0))}</span>`
    : icon(ic, 18);
  const del = deletable ? `<span role="button" tabindex="0" aria-label="Quitar ${esc(text)}" class="rl-chip__del">${icon('close', 16)}</span>` : '';
  const tag = deletable ? 'span' : 'button';
  const attrs = deletable ? '' : ` type="button" aria-pressed="${selected}"`;
  return `<${tag}${attrs} class="${cls('rl-chip', `rl-chip--${variant}`, `rl-chip--${size}`, 'rl-c-default', selected && 'is-selected', !deletable && 'is-clickable')}">${av}<span class="rl-chip__label">${esc(text)}</span>${del}</${tag}>`;
};
chip.args = { variant: 'outlined', size: 'medium', label: 'Vacaciones', icon: 'check', selected: true, person: 'none', deletable: false };
chip.argTypes = {
  variant: { control: 'inline-radio', options: ['outlined', 'filled', 'soft'] },
  size: { control: 'inline-radio', options: ['small', 'medium'] },
  icon: iconControl,
  person: { control: 'select', options: ['none', ...PEOPLE] },
};

export const avatar = ({ initials, name, person, shape, size }) =>
  `<span class="${cls('rl-avatar', `rl-avatar--${shape}`, `rl-p-${person}`)}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.4)}px" role="img" aria-label="${esc(name)}">${esc(initials)}</span>`;
avatar.args = { initials: 'AL', name: 'Ana López', person: 'me', shape: 'circular', size: 40 };
avatar.argTypes = {
  person: { control: 'select', options: PEOPLE },
  shape: { control: 'inline-radio', options: ['circular', 'rounded'] },
  size: { control: { type: 'range', min: 24, max: 96, step: 4 } },
};

export const badge = ({ content, color, dot, max, icon: ic, label: aria }) => {
  const n = Number(content);
  const shown = !Number.isNaN(n) && n > max ? `${max}+` : content;
  return `<span class="rl-badge">${icon(ic, 24)}<span class="${cls('rl-badge__dot', dot && 'rl-badge__dot--dot', `rl-c-${color}`)}" aria-label="${esc(aria)}">${dot ? '' : esc(shown)}</span></span>`;
};
badge.args = { content: '3', color: 'primary', dot: false, max: 99, icon: 'bell', label: '3 avisos' };
badge.argTypes = { color: colorControl(['primary', 'secondary', 'success', 'error']), icon: iconControl };

const choice = (type) => ({ label: text, checked, color, disabled, small }) => {
  const i = id(type);
  return `<label class="${cls('rl-choice', `rl-choice--${type}`, `rl-c-${color}`, disabled && 'is-disabled', small && 'rl-choice--small')}" for="${i}"><span class="rl-choice__control"><input id="${i}" type="${type}"${type === 'radio' ? ' name="sb-radio"' : ''}${checked ? ' checked=""' : ''}${disabled ? ' disabled=""' : ''}/><span class="rl-choice__box" aria-hidden="true">${type === 'checkbox' ? icon('check', 14) : ''}</span></span><span class="rl-choice__label">${esc(text)}</span></label>`;
};
export const checkbox = choice('checkbox');
checkbox.args = { label: 'Toda la semana', checked: true, color: 'primary', disabled: false, small: false };
checkbox.argTypes = { color: colorControl(['primary', 'secondary']) };
export const radio = choice('radio');
radio.args = { label: 'La pareja', checked: true, color: 'primary', disabled: false, small: false };
radio.argTypes = checkbox.argTypes;

export const switchControl = ({ label: text, checked, color, disabled }) => {
  const i = id('sw');
  return `<label class="${cls('rl-switch', `rl-c-${color}`, disabled && 'is-disabled')}" for="${i}"><input id="${i}" type="checkbox" role="switch"${checked ? ' checked=""' : ''}${disabled ? ' disabled=""' : ''}/><span class="rl-switch__track" aria-hidden="true"><span class="rl-switch__thumb"></span></span><span>${esc(text)}</span></label>`;
};
switchControl.args = { label: 'Avisarme el día antes', checked: true, color: 'primary', disabled: false };
switchControl.argTypes = { color: colorControl(['primary', 'secondary']) };

export const textField = ({ variant, size, label: text, value, placeholder, help, error, disabled, icon: ic }) => {
  const i = id('tf');
  const h = id('tf-help');
  const helpHtml = help ? `<p class="rl-field__help" id="${h}">${error ? icon('error', 16) : ''}${esc(help)}</p>` : '';
  return `<div style="max-width:320px"><div class="${cls('rl-field', `rl-field--${variant}`, `rl-field--${size}`, error && 'is-error', disabled && 'is-disabled', 'rl-field--full')}"><label class="rl-field__label" for="${i}">${esc(text)}</label><div class="rl-field__box">${icon(ic, 20)}<input id="${i}" class="rl-field__input"${value ? ` value="${esc(value)}"` : ''}${placeholder ? ` placeholder="${esc(placeholder)}"` : ''}${error ? ' aria-invalid="true"' : ''}${help ? ` aria-describedby="${h}"` : ''}${disabled ? ' disabled=""' : ''}/></div>${helpHtml}</div></div>`;
};
textField.args = { variant: 'outlined', size: 'medium', label: 'Correo', value: '', placeholder: 'ana@ejemplo.com', help: 'Te avisaremos aquí.', error: false, disabled: false, icon: 'mail' };
textField.argTypes = {
  variant: { control: 'inline-radio', options: ['outlined', 'filled'] },
  size: { control: 'inline-radio', options: ['small', 'medium'] },
  icon: iconControl,
};

export const linearProgress = ({ label: text, value, color, indeterminate }) => {
  const head = text && !indeterminate ? `<div class="rl-lprog__head"><span>${esc(text)}</span><span>${value}%</span></div>` : '';
  return `<div style="max-width:420px"><div class="${cls('rl-lprog', `rl-c-${color}`)}">${head}<div class="${cls('rl-lprog__track', indeterminate && 'is-indeterminate')}" role="progressbar" aria-label="${esc(text || 'Cargando')}" aria-valuemin="0" aria-valuemax="100"${indeterminate ? '' : ` aria-valuenow="${value}"`}><span class="rl-lprog__bar"${indeterminate ? '' : ` style="width:${value}%"`}></span></div></div></div>`;
};
linearProgress.args = { label: 'Vacaciones usadas', value: 47, color: 'primary', indeterminate: false };
linearProgress.argTypes = { value: { control: { type: 'range', min: 0, max: 100 } }, color: colorControl(['primary', 'secondary', 'success', 'warning', 'error']) };

export const circularProgress = ({ value, size, color, indeterminate, showValue }) => {
  const c = 2 * Math.PI * 20.2;
  const off = indeterminate ? c * 0.7 : c * (1 - value / 100);
  return `<span class="${cls('rl-cprog', indeterminate && 'is-indeterminate', `rl-c-${color}`)}" style="width:${size}px;height:${size}px" role="progressbar" aria-label="Cargando"${indeterminate ? '' : ` aria-valuenow="${value}"`} aria-valuemin="0" aria-valuemax="100"><svg viewBox="22 22 44 44" width="${size}" height="${size}"><circle class="rl-cprog__track" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle><circle class="rl-cprog__bar" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}"></circle></svg>${showValue && !indeterminate ? `<span class="rl-cprog__val">${value}%</span>` : ''}</span>`;
};
circularProgress.args = { value: 68, size: 48, color: 'primary', indeterminate: false, showValue: true };
circularProgress.argTypes = { value: { control: { type: 'range', min: 0, max: 100 } }, size: { control: { type: 'range', min: 16, max: 96, step: 4 } }, color: colorControl(['primary', 'secondary', 'success', 'error']) };

/* ---------- Day (rl-cell): the calendar day with 8px lines ---------- */

const LINES = ['me', 'partner', 'holiday', 'noschool', 'uncovered', 'covered'];
const LINE_WORDS = { me: 'tus vacaciones', partner: 'vacaciones de Sara', holiday: 'festivo', noschool: 'sin cole', uncovered: 'nadie cubre', covered: 'cubre la abuela' };
const DAY_STATES = ['default', 'hover', 'focus', 'armed', 'selected', 'today', 'today+selected', 'blank'];
export const day = ({ n, lines = [], leave, part, join, weekend, state, size }) => {
  const st = state === 'default' ? [] : state.split('+');
  const sel = st.includes('selected');
  const j = { none: [], l: ['l'], r: ['r'], both: ['l', 'r'] }[join] || [];
  const ordered = LINES.filter((l) => lines.includes(l));
  const ls = ordered.map((l) => {
    const mods = [l, leave && (l === 'me' || l === 'partner') && 'leave', part && l === 'noschool' && 'part', ...j].filter(Boolean);
    return '<span class="rl-cell__line ' + mods.map((m) => 'rl-cell__line--' + m).join(' ') + '" aria-hidden="true"></span>';
  }).join('');
  const words = ordered.map((l) => (leave && l === 'me' ? 'tu excedencia' : part && l === 'noschool' ? 'media jornada sin cole' : LINE_WORDS[l]));
  if (st.includes('today')) words.push('hoy');
  if (sel) words.push('seleccionado');
  const box = size === 'sm' ? 'width:24px' : 'width:56px';
  const wrapOpen = size === 'sm' ? '<div class="rl-month rl-month--sm" style="display:inline-block;border:0"><div style="display:grid;' + box + '">' : '<div style="display:grid;' + box + '">';
  const wrapClose = size === 'sm' ? '</div></div>' : '</div>';
  if (st.includes('blank')) return wrapOpen + '<span class="rl-cell rl-cell--blank" aria-hidden="true"></span>' + wrapClose;
  const c = cls('rl-cell', weekend && 'rl-cell--weekend', st.includes('today') && 'is-today', ...st.filter((s) => ['hover', 'focus', 'armed'].includes(s)).map((s) => 'is-' + s));
  return wrapOpen + '<button class="' + c + '" type="button" aria-pressed="' + sel + '" aria-label="' + [n + ' de diciembre', ...words].join(', ') + '"><span class="rl-cell__n" aria-hidden="true">' + n + '</span>' + ls + '</button>' + wrapClose;
};
day.args = { n: 16, lines: ['noschool', 'covered'], leave: false, part: false, join: 'none', weekend: false, state: 'default', size: 'md' };
day.argTypes = {
  n: { control: { type: 'number', min: 1, max: 31 } },
  lines: { control: 'check', options: LINES, description: 'One 8px line per state, stacked in this fixed order; two parents = two lines' },
  leave: { description: 'Leave (excedencia): hatches the me / partner line' },
  part: { description: 'Half-day without school: the no-school line loses its fill' },
  join: { control: 'inline-radio', options: ['none', 'l', 'r', 'both'], description: 'l comes from the previous day, r continues to the next one' },
  state: { control: 'select', options: DAY_STATES },
  size: { control: 'inline-radio', options: ['md', 'sm'], description: 'md: month view (72 high). sm: read-only year view, 3px lines' },
};
/** Same builder, kept under its 2027 name. */
export const cell = day;


/* ---------- Molecules ---------- */

const ALERT_ICON = { error: 'error', success: 'success', warning: 'warning', info: 'info' };
export const alert = ({ variant, color, title, message, action, closable }) => {
  const role = color === 'error' || color === 'warning' ? 'alert' : 'status';
  const act = action ? `<button type="button" class="rl-btn rl-btn--text rl-btn--small rl-c-${color}"><span>${esc(action)}</span></button>` : '';
  const close = closable ? `<button type="button" aria-label="Cerrar" title="Cerrar" class="rl-iconbtn rl-iconbtn--small rl-iconbtn--standard rl-c-default rl-alert__close">${icon('close', 18)}</button>` : '';
  return `<div style="max-width:520px"><div role="${role}" class="${cls('rl-alert', `rl-alert--${variant}`, `rl-c-${color}`)}"><span class="rl-alert__icon">${icon(ALERT_ICON[color], 22)}</span><div class="rl-alert__body">${title ? `<p class="rl-alert__title">${esc(title)}</p>` : ''}<div>${esc(message)}</div></div>${act}${close}</div></div>`;
};
alert.args = { variant: 'standard', color: 'error', title: '3 días sin cubrir', message: 'Del 23 al 25 de diciembre nadie recoge a los niños.', action: 'Pedir cuidador', closable: false };
alert.argTypes = { variant: { control: 'inline-radio', options: ['standard', 'outlined', 'filled', 'uncovered'] }, color: colorControl(['error', 'warning', 'success', 'info']) };

/* ---------- Organisms ---------- */

export const emptyState = ({ icon: ic, title, description, action }) =>
  `<section class="rl-empty"><span class="rl-empty__art" aria-hidden="true">${icon(ic, 32)}</span><h3 class="rl-empty__title">${esc(title)}</h3><p class="rl-empty__desc">${esc(description)}</p>${action ? `<div class="rl-empty__action"><button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary">${icon('plus', 18)}<span>${esc(action)}</span></button></div>` : ''}</section>`;
emptyState.args = { icon: 'calendar', title: 'Aún no hay días marcados', description: 'Toca un día del calendario para marcar vacaciones, festivos o pedir un cuidador.', action: 'Marcar días' };
emptyState.argTypes = { icon: iconControl };

export const banner = ({ tone, eyebrow, title, description, action, closable }) =>
  `<section class="${cls('rl-banner', `rl-banner--${tone}`)}"><div class="rl-banner__text">${eyebrow ? `<p class="rl-banner__eyebrow">${esc(eyebrow)}</p>` : ''}<h3 class="rl-banner__title">${esc(title)}</h3><p class="rl-banner__desc">${esc(description)}</p>${action ? `<div class="rl-banner__action"><button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary"><span>${esc(action)}</span></button></div>` : ''}</div>${closable ? `<button type="button" aria-label="Cerrar" title="Cerrar" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default rl-banner__close">${icon('close', 20)}</button>` : ''}</section>`;
banner.args = { tone: 'colorful', eyebrow: 'Nuevo', title: 'Importa el calendario escolar', description: 'Haz una foto al PDF del colegio y marcamos los días sin cole por ti.', action: 'Subir imagen o PDF', closable: true };
banner.argTypes = { tone: { control: 'inline-radio', options: ['colorful', 'primary'] } };

export const card = ({ variant, title, subtitle, body, person, action }) => {
  const av = person !== 'none' ? `<span class="rl-avatar rl-avatar--circular rl-p-${person}" style="width:40px;height:40px;font-size:16px" role="img" aria-label="${esc(title)}">${esc(title.charAt(0))}</span>` : '';
  return `<div style="max-width:360px"><article class="${cls('rl-card', `rl-card--${variant}`)}"><header class="rl-card__head">${av}<div class="rl-card__titles"><h3 class="rl-card__title">${esc(title)}</h3>${subtitle ? `<p class="rl-card__sub">${esc(subtitle)}</p>` : ''}</div><button type="button" aria-label="Más" title="Más" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">${icon('more', 20)}</button></header><div class="rl-card__body">${esc(body)}</div>${action ? `<footer class="rl-card__foot"><button type="button" class="rl-btn rl-btn--text rl-btn--medium rl-c-inherit"><span>${esc(action)}</span></button></footer>` : ''}</article></div>`;
};
card.args = { variant: 'elevation', title: 'Martes 24', subtitle: 'Nochebuena', body: 'Pablo recoge a Lía y Teo a las 14:00.', person: 'partner', action: 'Ver el día' };
card.argTypes = {
  variant: { control: 'inline-radio', options: ['elevation', 'outlined', 'tint', 'select', 'hero', 'milestone'] },
  person: { control: 'select', options: ['none', ...PEOPLE] },
};

/** Turns a builder into a Playground story. */
export const playground = (build, name = 'Playground') => ({
  name,
  args: { ...build.args },
  argTypes: { ...build.argTypes },
  render: (args) => build(args),
});
