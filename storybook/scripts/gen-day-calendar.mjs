// Rebuilds the Day and Calendar sections of catalogo.html with the line calendar
// (rl-cell / rl-month / rl-legend), the same model as dayLines() / drawMonths() in app.js.
// Run: node scripts/gen-day-calendar.mjs   (from relevo/storybook)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = resolve(dirname(fileURLToPath(import.meta.url)), '../../app/design-system');
const file = resolve(here, 'catalogo.html');
let html = readFileSync(file, 'utf8');

const SLOTS = ['me', 'partner', 'holiday', 'noschool', 'uncovered', 'covered'];
const NAMES = { me: 'tus vacaciones', partner: 'vacaciones de Sara', holiday: 'festivo', noschool: 'sin cole', uncovered: 'nadie cubre', covered: 'cubre la abuela' };
const WD = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const LEGEND = [
  ['me', 'Tú'], ['partner', 'Sara'], ['me leave', 'Excedencia'], ['holiday', 'Festivo'],
  ['noschool', 'Sin cole'], ['noschool part', 'Media jornada'], ['uncovered', 'Nadie cubre'], ['covered', 'Cuidador'],
];

const lineCls = (x) => x.split(' ').map((p) => `rl-cell__line--${p}`).join(' ');
const key = (x) => `<span class="rl-line-key rl-cell__line ${lineCls(x)}" aria-hidden="true"></span>`;
const legend = () => `<ul class="rl-legend" aria-label="Leyenda">${LEGEND.map(([x, t]) => `<li>${key(x)}${t}</li>`).join('')}</ul>`;

function label(d, month, lines, { today, selected }) {
  const parts = lines.map((x) => (x === 'me leave' ? 'tu excedencia' : x === 'noschool part' ? 'media jornada sin cole' : NAMES[x.split(' ')[0]]));
  if (today) parts.push('hoy');
  if (selected) parts.push('seleccionado');
  return [`${d} de ${month}`, ...parts].join(', ');
}

/** One rl-cell. lines: the day's states; slots: the week row's union (fixed order); prev/next: neighbours' lines in the same row. */
function cell(d, { lines = [], slots = lines.map((x) => x.split(' ')[0]), prev = [], next = [], weekend, today, selected, state = '', month = 'diciembre', tag = 'button' } = {}) {
  const ordered = SLOTS.filter((s) => slots.includes(s));
  let ls = ordered.map((s) => {
    const x = lines.find((y) => y.split(' ')[0] === s);
    if (!x) return '<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true"></span>';
    const l = prev.includes(x) ? ' rl-cell__line--l' : '';
    const r = next.includes(x) ? ' rl-cell__line--r' : '';
    return `<span class="rl-cell__line ${lineCls(x)}${l}${r}" aria-hidden="true"></span>`;
  }).join('');
  ls = ls.replace(/(<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true"><\/span>)+$/, '');
  const cls = ['rl-cell', weekend && 'rl-cell--weekend', today && 'is-today', state && `is-${state}`].filter(Boolean).join(' ');
  const inner = `<span class="rl-cell__n" aria-hidden="true">${d}</span>${ls}`;
  if (tag === 'span') return `<span class="${cls}" role="img" aria-label="${label(d, month, lines, { today })}">${inner}</span>`;
  return `<button class="${cls}" type="button" aria-pressed="${!!selected}" aria-label="${label(d, month, lines, { today, selected })}">${inner}</button>`;
}

/** A month: data[d] = array of line strings. first = weekday index (0 = Monday) of day 1. */
function month({ days, first, data, today, selected, size = 'md', name = 'diciembre', withLegend = size !== 'sm' }) {
  const tag = size === 'sm' ? 'span' : 'button';
  let cells = '';
  for (let i = 0; i < first; i++) cells += '<span class="rl-cell rl-cell--blank" aria-hidden="true"></span>';
  let row = [];
  for (let d = 1; d <= days; d++) {
    const w = (first + d - 1) % 7;
    if (w === 0 || d === 1) {
      row = [];
      for (let e = d; e <= days && (e === d || (first + e - 1) % 7 > 0); e++) (data[e] || []).forEach((x) => row.push(x.split(' ')[0]));
    }
    cells += cell(d, {
      lines: data[d] || [], slots: row,
      prev: w > 0 && d > 1 ? data[d - 1] || [] : [], next: w < 6 && d < days ? data[d + 1] || [] : [],
      weekend: w >= 5, today: d === today, selected: size !== 'sm' && d === selected, month: name, tag,
    });
  }
  const tail = (7 - ((first + days) % 7)) % 7;
  for (let i = 0; i < tail; i++) cells += '<span class="rl-cell rl-cell--blank" aria-hidden="true"></span>';
  return `<div class="rl-month${size === 'sm' ? ' rl-month--sm' : ''}"><div class="rl-month__head" aria-hidden="true">${WD.map((x) => `<span>${x}</span>`).join('')}</div><div class="rl-month__grid">${cells}</div>${withLegend ? legend() : ''}</div>`;
}

// December 2026 starts on a Tuesday. Bridge on the 7th (grandma covers), leave 9-11,
// partner 14-16, Christmas break from the 22nd: you take 22-24, Sara 28-29, grandma the 30th, nobody the 31st.
const dec = {};
const add = (from, to, x) => { for (let d = from; d <= to; d++) (dec[d] = dec[d] || []).push(x); };
add(4, 4, 'noschool part');
add(6, 6, 'holiday'); add(8, 8, 'holiday'); add(25, 25, 'holiday');
add(7, 7, 'noschool'); add(7, 7, 'covered');
add(9, 11, 'me leave');
add(14, 16, 'partner');
add(18, 18, 'me'); add(18, 18, 'partner');
add(22, 24, 'me'); add(22, 24, 'noschool');
add(28, 31, 'noschool'); add(28, 29, 'partner'); add(30, 30, 'covered'); add(31, 31, 'uncovered');
const DEC = { days: 31, first: 1, data: dec, today: 4, selected: 17 };

// ---------- Calendar ----------
const old = html.match(/<section id="Calendar">[\s\S]*?(?=<section id="BottomNav">)/)[0];
const mpag = old.match(/<div class="rl-mpag has-menu">[\s\S]*?<\/div>\s*<button[^>]*aria-label="Mes siguiente">[\s\S]*?<\/button>\s*<\/div>/)[0];
const calendar = `<section id="Calendar"><h2>Calendar <small>Organismo</small></h2>`
  + `<p class="fg-lead">La rejilla del mes con líneas: cada estado es una línea de 8px bajo el número, sin texto; la leyenda los nombra y cada día lo dice en su aria-label. Cada estado ocupa el mismo hueco en toda la semana, así los días seguidos se unen en una sola línea. Dos padres = dos líneas apiladas.</p>`
  + `<div class="rl-demo rl-demo--col rl-demo--narrow"><section class="rl-cal" aria-label="Calendario">${mpag}${month(DEC)}</section></div>`
  + `<h3 class="fg-h3">Vista año · size sm</h3><p class="fg-lead">Solo lectura: líneas de 3px, sin leyenda propia (una para todo el año).</p>`
  + `<div class="rl-demo" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));align-items:start">`
  + `<div><p class="rl-demo__cap">Diciembre</p>${month({ ...DEC, size: 'sm' })}</div>`
  + `<div><p class="rl-demo__cap">Febrero</p>${month({ days: 28, first: 0, data: { 2: ['me'], 3: ['me'], 4: ['me'], 9: ['holiday'], 16: ['noschool', 'covered'], 17: ['noschool', 'covered'], 23: ['noschool', 'uncovered'] }, size: 'sm', name: 'febrero' })}</div>`
  + `</div></section>`;
html = html.replace(old, calendar);

// ---------- Day ----------
const ROWS = [
  ['Vacío', []], ['Me', ['me']], ['Partner', ['partner']], ['Me + Partner', ['me', 'partner']], ['Me · leave', ['me leave']],
  ['Holiday', ['holiday']], ['No school', ['noschool']], ['No school · part', ['noschool part']],
  ['No school + covered', ['noschool', 'covered']], ['No school + uncovered', ['noschool', 'uncovered']],
];
const COLS = [
  ['Default', {}], ['Weekend', { weekend: true }], ['Hover', { state: 'hover' }], ['Focus', { state: 'focus' }],
  ['Selected', { selected: true }], ['Today', { today: true }], ['Today · selected', { today: true, selected: true }],
];
const matrix = () => `<div class="fg-matrix" style="--cols:${COLS.length}" role="table" aria-label="Lines ↓ · State →"><span class="fg-h fg-corner" role="columnheader">Lines ↓ · State →</span>`
  + COLS.map(([c]) => `<span class="fg-h" role="columnheader">${c}</span>`).join('')
  + ROWS.map(([r, lines]) => `<span class="fg-r" role="rowheader">${r}</span>`
    + COLS.map(([c, o]) => `<span class="fg-c" role="cell" title="${r} · ${c}"><span style="display:grid;width:56px">${cell(12, { lines, ...o })}</span></span>`).join('')).join('')
  + `</div>`;
const strip = (() => {
  const w = { 1: ['me', 'noschool'], 2: ['me', 'noschool'], 3: ['noschool', 'covered'], 4: ['noschool', 'uncovered'], 5: ['partner'] };
  let cells = '';
  for (let d = 1; d <= 7; d++) {
    const row = ['me', 'partner', 'noschool', 'covered', 'uncovered'];
    cells += cell(d + 20, { lines: w[d] || [], slots: row, prev: w[d - 1] || [], next: w[d + 1] || [], weekend: d >= 6 });
  }
  return `<div class="rl-month" style="max-width:390px"><div class="rl-month__head" aria-hidden="true">${WD.map((x) => `<span>${x}</span>`).join('')}</div><div class="rl-month__grid">${cells}</div></div>`;
})();
const day = `<section id="Day"><h2>Day <small>Átomo · día del calendario</small></h2>`
  + `<p class="fg-lead">Una celda vacía con el número y, debajo, una línea de 8px por estado (<b>Lines</b>), en un <b>State</b> y un <b>Size</b>. El color nunca va solo: sin cole es discontinua, nadie cubre lleva borde grueso, la excedencia va rayada, y el aria-label lo dice todo con palabras.</p>`
  + `<div class="fg-set"><div class="fg-set__name"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0l6 6-6 6-6-6z" fill="currentColor"/></svg>Day<span class="fg-set__props">Lines × State</span></div><div class="fg-themes">`
  + `<div class="fg-theme" data-theme="light"><p class="fg-theme__t">Claro</p>${matrix()}</div>`
  + `<div class="fg-theme" data-theme="dark"><p class="fg-theme__t">Oscuro</p>${matrix()}</div>`
  + `</div></div>`
  + `<h3 class="fg-h3">Días seguidos</h3><p class="fg-lead">Un estado que sigue al día siguiente lleva <code>rl-cell__line--r</code>, y el que viene del anterior <code>--l</code>: la línea cruza el hueco. Cada estado conserva su hueco toda la semana (<code>rl-cell__line--spacer</code> donde falta), así no salta de altura.</p>${strip}`
  + `<table class="fg-props"><thead><tr><th scope="col">Propiedad</th><th scope="col">Valores</th><th scope="col">Clases</th></tr></thead><tbody>`
  + `<tr><th scope="row">Lines</th><td>Me · Partner · Holiday · No school · Uncovered · Covered (en ese orden, apiladas)</td><td><code>rl-cell__line--me</code> <code>--partner</code> <code>--holiday</code> <code>--noschool</code> <code>--uncovered</code> <code>--covered</code></td></tr>`
  + `<tr><th scope="row">Modificadores</th><td>Leave (con Me o Partner) · Part (sin cole media jornada) · Join izquierda / derecha · Spacer</td><td><code>--leave</code> <code>--part</code> <code>--l</code> <code>--r</code> <code>--spacer</code></td></tr>`
  + `<tr><th scope="row">State</th><td>Default · Weekend · Hover · Focus · Selected · Today · Today + selected · Blank (fuera del mes) · New (líneas que entran)</td><td><code>rl-cell--weekend</code> <code>:hover</code> <code>:focus-visible</code> <code>aria-pressed="true"</code> <code>is-today</code> <code>rl-cell--blank</code> <code>is-new</code></td></tr>`
  + `<tr><th scope="row">Size</th><td>md 72 de alto (mes) · sm (año, solo lectura, líneas de 3px)</td><td><code>rl-month--sm</code> en el mes</td></tr>`
  + `</tbody></table>`
  + `<pre class="fg-code"><code>&lt;button class="rl-cell is-today" type="button" aria-pressed="false"\n        aria-label="16 de febrero, sin cole, cubre la abuela, hoy"&gt;\n  &lt;span class="rl-cell__n" aria-hidden="true"&gt;16&lt;/span&gt;\n  &lt;span class="rl-cell__line rl-cell__line--noschool rl-cell__line--r" aria-hidden="true"&gt;&lt;/span&gt;\n  &lt;span class="rl-cell__line rl-cell__line--covered rl-cell__line--r" aria-hidden="true"&gt;&lt;/span&gt;\n&lt;/button&gt;</code></pre>`
  + `<ul class="fg-notes"><li>La celda queda vacía: nada de anillos, flores ni texto dentro.</li><li>Toda la celda es la zona táctil (72 de alto, ancho de la columna, nunca menos de 44).</li><li>En la app es <code>.dc</code> con líneas <code>.ln</code> (app-skin.css, capa «Calendario 2027»); el sistema usa <code>rl-cell</code>.</li><li>Las líneas nuevas entran de izquierda a derecha con <code>is-new</code> y <code>--i</code>; con movimiento reducido no se animan.</li></ul>`
  + `</section>\n`;
html = html.replace(/<section id="Day">[\s\S]*?(?=<section id="Calendar">)/, day);

// ---------- BottomNav: the calendar behind the glass bar ----------
html = html.replace(/(<section id="BottomNav">[\s\S]*?<div class="rl-demo__under">)<section class="rl-cal" aria-label="Calendario">[\s\S]*?<\/section>(?=<\/div><nav)/,
  (m, head) => `${head}<section class="rl-cal" aria-label="Calendario">${month({ ...DEC, withLegend: false })}</section>`);

writeFileSync(file, html);
console.log('Day and Calendar rebuilt');
