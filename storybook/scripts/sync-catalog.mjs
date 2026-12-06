// Pulls every component's live markup out of the design system's catalogo.html
// (plus its description from MARKUP.md) into src/catalog/, so the stories always
// show what the DS ships. Run with `npm run sync` (storybook and build run it first).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ds = resolve(root, '../app/design-system');
const out = resolve(root, 'src/catalog');
mkdirSync(out, { recursive: true });

const catalog = readFileSync(resolve(ds, 'catalogo.html'), 'utf8');
const markup = readFileSync(resolve(ds, 'MARKUP.md'), 'utf8');

// 1. The catalogue's demo styles (rl-demo wrappers, fg-* boards), minus its page chrome.
const style = catalog.match(/<style>([\s\S]*?)<\/style>/)[1]
  .replace(/(?<=^|\})\s*(?:body|section)(?![\w-])[^{]*\{[^}]*\}/g, '');
writeFileSync(resolve(out, 'catalog.css'), `/* Generated from app/design-system/catalogo.html by scripts/sync-catalog.mjs: do not edit. */\n${style}\n`);

// 2. Descriptions and levels from MARKUP.md ("## Button · Átomo" + first paragraph).
const LEVEL = { 'Átomo': 'Atoms', 'Molécula': 'Molecules', 'Organismo': 'Organisms' };
const docs = {};
for (const m of markup.matchAll(/^## (\w+) · (\S+)\n\n([\s\S]*?)\n\n/gm)) {
  docs[m[1]] = { level: LEVEL[m[2]] || m[2], description: m[3].trim() };
}

// 3. Each top-level <section id="Name"> of the catalogue.
const body = catalog.slice(catalog.indexOf('<body>') + 6, catalog.lastIndexOf('</body>'));
const chunks = body.split(/(?=<section id="[A-Za-z0-9]+">)/).filter((c) => c.startsWith('<section id='));
const data = {};
for (const chunk of chunks) {
  const id = chunk.match(/^<section id="([A-Za-z0-9]+)">/)[1];
  const h2 = chunk.match(/<h2>([\s\S]*?)<\/h2>/);
  const kind = h2 && (h2[1].match(/<small>([^<]*)<\/small>/) || [])[1];
  const html = chunk
    .replace(/^<section id="[A-Za-z0-9]+">/, '')
    .replace(/<h2>[\s\S]*?<\/h2>/, '')
    .replace(/<\/section>\s*$/, '')
    .replace(/ (?:for|aria-describedby|aria-controls|aria-labelledby)="…"/g, '')
    .trim();
  const lead = (html.match(/<p class="fg-lead">([\s\S]*?)<\/p>/) || [])[1];
  const plain = (s) => s && s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const level = docs[id]?.level || (kind && LEVEL[kind.split(' ')[0]]) || 'Foundations';
  data[id] = { level, kind: plain(kind) || '', description: docs[id]?.description || plain(lead) || '', html };
}
writeFileSync(
  resolve(out, 'data.js'),
  `// Generated from app/design-system/catalogo.html + MARKUP.md by scripts/sync-catalog.mjs: do not edit.\nexport default ${JSON.stringify(data, null, 1)};\n`,
);
console.log(`sync-catalog: ${Object.keys(data).length} sections → src/catalog/ (${Object.keys(data).join(', ')})`);
