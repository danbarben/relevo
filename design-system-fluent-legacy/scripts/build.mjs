// Relevo Design System · construye los tokens a partir de Fluent UI 2 (repo local C:\portfolio\fluentui)
// 1) compila packages/tokens del repo de Fluent tal cual (sin modificarlo)
// 2) genera la rampa de marca Relevo (violeta) con el formato BrandVariants de Fluent (10…160, 80 = primario)
// 3) crea los temas claro y oscuro con createLightTheme / createDarkTheme
// 4) sube a AAA (7:1) los colores de texto que Fluent deja en AA
// 5) escribe dist/relevo-tokens.css (variables con los mismos nombres que Fluent) y dist/tokens.json
import { build } from 'esbuild';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const FLUENT = process.env.FLUENT_REPO || 'C:/portfolio/fluentui';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
mkdirSync(path.join(root, 'dist'), { recursive: true });
const out = path.join(root, 'dist', 'fluent-tokens.mjs');
await build({ entryPoints: [path.join(FLUENT, 'packages/tokens/src/index.ts')], bundle: true, format: 'esm', platform: 'neutral', outfile: out, logLevel: 'warning' });
const F = await import(pathToFileURL(out).href);
const fluentVersion = JSON.parse(readFileSync(path.join(FLUENT, 'packages/tokens/package.json'), 'utf8')).version;

/* ---------- color: OKLab ---------- */
const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = v => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
const delin = v => (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
function toOklch(h) {
  const [r, g, b] = hex2rgb(h).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), Math.atan2(B, A)];
}
function fromOklch([L, C, H]) {
  for (let c = C; c >= 0; c -= 0.002) {
    const A = c * Math.cos(H), B = c * Math.sin(H);
    const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
    const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
    if (rgb.every(v => v >= -1e-4 && v <= 1.0001)) return '#' + rgb.map(v => Math.round(Math.min(1, Math.max(0, delin(v))) * 255).toString(16).padStart(2, '0')).join('');
  }
}
const lum = h => { const [r, g, b] = hex2rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

/* ---------- rampa de marca Relevo ---------- */
const BRAND = '#5e3bc5'; // violeta Relevo: 7,2:1 sobre blanco (AAA)
const [L80, C80, H] = toOklch(BRAND);
const brand = {};
for (let i = 1; i <= 16; i++) {
  const k = i * 10, t = (k - 80) / 80; // -0.875 … 1
  const L = t <= 0 ? L80 + t * (L80 - 0.16) / 0.875 * 1 : L80 + t * (0.975 - L80);
  const C = t <= 0 ? C80 * (1 + t * 0.55) : C80 * (1 - t * 0.85);
  brand[k] = k === 80 ? BRAND : fromOklch([L, C, H]);
}

/* ---------- temas ---------- */
const light = { ...F.createLightTheme(brand) };
const dark = { ...F.createDarkTheme(brand) };
// en oscuro Fluent recomienda aclarar los primeros planos de marca
Object.assign(dark, { colorBrandForeground1: brand[110], colorBrandForeground2: brand[120], colorBrandForegroundLink: brand[110] });

/* ---------- oscuro morado: los neutros de Fluent toman el tono de la marca (misma luminosidad) ---------- */
function tintDark(theme) {
  for (const k of Object.keys(theme)) {
    const v = theme[k];
    if (!/^colorNeutral(Background|Stroke|Card|Foreground)/.test(k) || typeof v !== 'string' || !/^#[0-9a-f]{6}$/i.test(v)) continue;
    const [L, C] = toOklch(v);
    if (C > 0.02) continue; // solo los grises
    const chroma = /Foreground/.test(k) ? 0.012 : /Stroke/.test(k) ? 0.045 : 0.05;
    theme[k] = fromOklch([L, chroma, H]);
  }
}
tintDark(dark);

/* ---------- AAA ---------- */
function aaa(theme, name) {
  const fixes = [];
  const bgs = ['colorNeutralBackground1', 'colorNeutralBackground2', 'colorNeutralBackground3', 'colorNeutralBackground4'].map(k => theme[k]);
  const want = ['colorNeutralForeground1', 'colorNeutralForeground2', 'colorNeutralForeground3', 'colorNeutralForeground4', 'colorBrandForeground1', 'colorBrandForeground2', 'colorBrandForegroundLink', 'colorNeutralForeground2BrandHover', 'colorCompoundBrandForeground1', 'colorPaletteRedForeground1', 'colorPaletteGreenForeground1', 'colorStatusDangerForeground1', 'colorStatusSuccessForeground1', 'colorStatusWarningForeground1'];
  const darkTheme = lum(theme.colorNeutralBackground1) < 0.2;
  for (const k of want) {
    let c = theme[k]; if (!c || !/^#/.test(c)) continue;
    const worst = () => Math.min(...bgs.map(b => contrast(c, b)));
    if (worst() >= 7) continue;
    const [L, C, Hh] = toOklch(c);
    for (let d = 0.01; d < 0.8 && worst() < 7; d += 0.01) c = fromOklch([Math.min(0.99, Math.max(0.01, darkTheme ? L + d : L - d)), C, Hh]);
    fixes.push(`${name}.${k}: ${theme[k]} → ${c} (${worst().toFixed(2)}:1)`); theme[k] = c;
  }
  // texto sobre marca: blanco u oscuro según el fondo, a 7:1
  for (const [fg, bg] of [['colorNeutralForegroundOnBrand', 'colorBrandBackground'], ['colorNeutralForegroundOnBrand', 'colorBrandBackgroundHover'], ['colorNeutralForegroundOnBrand', 'colorBrandBackgroundPressed']]) {
    if (contrast(theme[fg], theme[bg]) < 7) fixes.push(`${name}: ${fg} sobre ${bg} = ${contrast(theme[fg], theme[bg]).toFixed(2)}:1`);
  }
  return fixes;
}
const fixes = [...aaa(light, 'claro'), ...aaa(dark, 'oscuro')];

/* ---------- CSS ---------- */
const isColor = k => /^color/.test(k);
const vars = (t, pick) => Object.keys(t).filter(pick).map(k => `  --${k}: ${t[k]};`).join('\n');
const nonColor = k => !isColor(k);
const css = `/* Relevo Design System · tokens generados desde Fluent UI 2 (@fluentui/tokens ${fluentVersion})
   No editar a mano: npm run build. Nombres de variable idénticos a Fluent (tokens.colorBrandBackground → --colorBrandBackground).
   Marca: violeta Relevo ${BRAND}. Texto ajustado a AAA (7:1). */
:root{
${vars(light, nonColor)}
${Object.keys(brand).map(k => `  --relevoBrand${k}: ${brand[k]};`).join('\n')}
}
:root{
${vars(light, isColor)}
  color-scheme: light;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
${vars(dark, isColor)}
  color-scheme: dark;
}}
:root[data-theme="dark"]{
${vars(dark, isColor)}
  color-scheme: dark;
}
`;
writeFileSync(path.join(root, 'dist', 'relevo-tokens.css'), css);
writeFileSync(path.join(root, 'dist', 'tokens.json'), JSON.stringify({ fluentVersion, brand, light, dark, typography: F.typographyStyles }, null, 2));
console.log('marca', JSON.stringify(brand));
console.log('ajustes AAA:\n' + (fixes.join('\n') || 'ninguno'));
console.log('tokens claro', Object.keys(light).length, '· oscuro', Object.keys(dark).length);
