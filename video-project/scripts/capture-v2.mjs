// Capturas reales de la app (3x) con una familia de ejemplo, sin tocar sus archivos ni datos reales.
// Versión para el vídeo de funciones: tema claro (paleta actual), salida en public/shots-v2.
// Requiere el servidor local de la app (PORT, por defecto 5178).   node scripts/capture-v2.mjs
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync, readdirSync } from 'node:fs';
import path from 'node:path';

const require = createRequire(process.env.PUPPETEER_FROM || import.meta.url);
const puppeteer = require('puppeteer-core');
const APP = 'C:/portfolio/relevo/app';
const OUT = 'C:/portfolio/relevo/video-project/public/shots-v2';
const CHROME = 'C:/portfolio/relevo/video-project/node_modules/.remotion/chrome-headless-shell/win64/chrome-headless-shell-win64/chrome-headless-shell.exe';
mkdirSync(OUT, { recursive: true });

const range = (a, b) => { const o = []; for (let d = new Date(a + 'T12:00Z'); d <= new Date(b + 'T12:00Z'); d.setUTCDate(d.getUTCDate() + 1)) { const w = d.getUTCDay(); if (w && w < 6) o.push(d.toISOString().slice(0, 10)); } return o; };
const ev = (s, e, t, l) => ({ s, e, t, l });
const DATA = {
  CFG: { hol: [], loc: [], prio: ['c1', 'c2', 'c3'] },
  SCH: { s1: { name: 'Oakfield School', kid: 'Lucy, Max', h1: '09:00', h2: '16:30', events: [
    ev('2027-01-01', '2027-01-07', 'vac', 'Christmas'), ev('2027-02-15', '2027-02-15', 'libre', 'School day off'),
    ev('2027-03-05', '2027-03-05', 'libre', 'School day off'), ev('2027-03-12', '2027-03-12', 'libre', 'School day off'),
    ev('2027-03-20', '2027-03-29', 'vac', 'Easter'), ev('2027-06-22', '2027-09-07', 'vac', 'Summer'), ev('2027-12-22', '2027-12-31', 'vac', 'Christmas')] } },
  CON: { c1: { name: 'Carmen', role: 'grandma', phone: '600000001', pr: 1, side: 'u:local' }, c2: { name: 'Joe', role: 'grandpa', phone: '600000002', pr: 2, side: 'u:local' }, c3: { name: 'Laura', role: 'aunt', phone: '600000003', pr: 3, side: 'u:sara' }, c4: { name: 'Rose', role: 'grandma', phone: '600000004', pr: 4, side: 'u:sara' } },
  REQ: { r1: { title: 'Look after Lucy and Max', s: '2027-03-12', e: '2027-03-12', by: 'local', status: 'covered', cov: 'c1', asks: [{ c: 'c1', at: '2027-03-01T10:00:00Z', r: 'yes' }] } },
  KEV: { k1: { kid: 'Lucy', type: 'med', s: '2027-02-18', e: '2027-02-18', a: '09:00', b: '10:00', l: 'Pediatrician · check-up' }, k2: { kid: 'Lucy', type: 'extra', s: '2027-01-11', e: '2027-12-17', days: [1, 3], a: '17:00', b: '18:00', l: 'Swimming' } },
  MY: { name: 'Alex', total: 23, role: 'father', nomina: 2100, empl: 'privada', planned: true },
  MV: [...range('2027-01-04', '2027-01-05'), '2027-01-07', ...range('2027-03-22', '2027-03-23'), ...range('2027-06-22', '2027-07-09')],
  ME: [],
};
const SARA = { name: 'Sara', role: 'mother', total: 22, sched: [{ days: [0, 1, 2, 3, 4], a: '08:00', b: '15:00', l: '' }], mv: [...range('2027-03-24', '2027-03-25'), ...range('2027-08-02', '2027-08-20'), ...range('2027-12-27', '2027-12-31')], me: [] };

const hook = `\nwindow.__R={partner:function(d){PPL["sara"]=d;drawAll()},req:function(id,d){REQ={};REQ[id]=normReq(d);drawAll()},year:function(){return YEAR}};`;
const appSrc = readFileSync(APP + '/app.js', 'utf8').replace('\nif("serviceWorker" in navigator', hook + '\nif("serviceWorker" in navigator');
if (!appSrc.includes('window.__R=')) throw new Error('no se pudo enganchar app.js');

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars', '--font-render-hinting=none'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 3 });
await page.setRequestInterception(true);
page.on('request', r => {
  const u = new URL(r.url());
  if (u.pathname === '/config.js') return r.respond({ contentType: 'application/javascript', body: 'window.APP_CONFIG={supabaseUrl:"",supabaseAnonKey:"",push:false};' });
  if (u.pathname === '/app.js') return r.respond({ contentType: 'application/javascript; charset=utf-8', body: appSrc });
  if (u.pathname === '/sw.js') return r.respond({ status: 404, body: '' });
  r.continue();
});
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.evaluateOnNewDocument((data) => {
  if (sessionStorage.getItem('seeded')) return;
  localStorage.clear();
  localStorage.setItem('vac27-local-v2', JSON.stringify(data));
  for (const k of ['relevo-onb-local', 'relevo-setup-hide-local', 'relevo-tip', 'relevo-intro-escuelas', 'relevo-intro-plan', 'relevo-intro-cuidadores']) localStorage.setItem(k, '1');
  localStorage.setItem('relevo-lang', 'en'); localStorage.setItem('relevo-year', '2027'); localStorage.setItem('vac27-view', 'month');
  sessionStorage.setItem('seeded', '1');
}, DATA);

const wait = ms => new Promise(r => setTimeout(r, ms));
const run = (fn, ...a) => page.evaluate(fn, ...a);
const tab = async k => { await run(k => { document.querySelector(`[data-tab="${k}"]`).click(); scrollTo(0, 0); }, k); await wait(900); };
const shot = async name => { await wait(500); await run(() => { const m = document.querySelector('#msg'); if (m) m.innerHTML = ''; }); await page.screenshot({ path: path.join(OUT, name + '.png') }); console.log('·', name); };
const element = async (name, sel) => { const h = await page.$(sel); if (!h) { console.log('FALTA', sel); return; } await h.scrollIntoView(); await run(() => document.querySelectorAll('.appbar,.nav,.dock').forEach(e => (e.style.visibility = 'hidden'))); await wait(300); await h.screenshot({ path: path.join(OUT, name + '.png') }); await run(() => document.querySelectorAll('.appbar,.nav,.dock').forEach(e => (e.style.visibility = ''))); console.log('·', name); };
const toMarch = async () => { for (let i = 0; i < 14; i++) { const ok = await run(() => !!document.querySelector('.d[data-d="2027-03-10"]')); if (ok) return; await run(() => document.querySelector('[data-step="1"]').click()); await wait(120); } };
const tap = async d => { await run(d => { const el = document.querySelector(`.d[data-d="${d}"]`); const o = { bubbles: true, clientX: 10, clientY: 10, pointerId: 1, button: 0 }; el.dispatchEvent(new PointerEvent('pointerdown', o)); document.dispatchEvent(new PointerEvent('pointerup', o)); }, d); await wait(180); };

await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.goto('http://127.0.0.1:' + (process.env.PORT || 5178) + '/', { waitUntil: 'networkidle0' });
await run(d => window.__R.partner(d), SARA);
await tab('calendario'); await toMarch(); await shot('cal');
await tap('2027-03-04'); await tap('2027-03-05'); await shot('cal-select');
await run(() => document.querySelector('[data-selact="req"]').click()); await run(() => document.activeElement && document.activeElement.blur()); await shot('cal-pick');
await run(() => document.querySelector('[data-selact="pickBack"]').click()); await wait(200);
await run(() => document.querySelector('[data-selact="mv"]').click()); await shot('cal-done');
await run(() => document.querySelector('[data-selact="done"]')?.click());
await tab('plan'); await shot('plan'); await element('plan-year', '.unc'); await element('plan-sum', '.plan-sum');
/* lo que dice la ley: se abre el desplegable y se captura la pantalla con él arriba */
await run(() => { const d = [...document.querySelectorAll('details.card')].find((x) => /law/i.test(x.querySelector('summary')?.textContent || '')); if (d) { d.open = true; window.scrollTo(0, d.getBoundingClientRect().top + scrollY - 150); } });
await shot('plan-law'); await run(() => scrollTo(0, 0));
await tab('cuidadores'); await run(() => window.__R.req('r2', { title: 'Look after Lucy and Max', s: '2027-03-04', e: '2027-03-05', by: 'local', status: 'covered', cov: 'c1', asks: [{ c: 'c1', at: '2027-03-01T10:00:00Z', r: 'yes' }] })); await wait(900); await run(() => scrollTo(0, 0)); await shot('carers'); await run(() => { const c = document.querySelector('#circleCard'); if (c) window.scrollTo(0, c.getBoundingClientRect().top + scrollY - 100); }); await shot('carers-tree'); await run(() => scrollTo(0, 0)); await element('req-done', '#req-r2'); await element('tree', '#circleCard .card'); await element('contacts', '#conCard');
await tab('escuelas'); await shot('kids');
await run(() => document.querySelector('[data-kid="Lucy"]').click()); await wait(800); await run(() => document.activeElement && document.activeElement.blur()); await shot('kid');
await run(() => { const a = document.querySelector('#kidDetail > .card'); if (a) window.scrollTo(0, a.getBoundingClientRect().top + scrollY - 110); }); await shot('kid-agenda'); await run(() => scrollTo(0, 0));
await element('school', '#schoolList .card'); await element('agenda', '#kidDetail > .card');
await browser.close();
console.log('errores de página:', errors.length ? errors : 'ninguno');
console.log(readdirSync(OUT).join(' '));
