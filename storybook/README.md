# Relevo · Storybook

Storybook 11 (HTML + Vite) for every `rl-*` component in `../app/design-system`.

```
npm run storybook        # http://localhost:6006
npm run build-storybook  # static site in storybook-static/
npm run sync             # re-read catalogo.html + MARKUP.md into src/catalog/
```

| Path | What it is |
|---|---|
| `.storybook/preview.js` | Loads `tokens.css`, `components.css` and `icons.js` straight from the design system (edits hot-reload), plus the light/dark toolbar. |
| `scripts/sync-catalog.mjs` | Copies each `<section>` of `catalogo.html` and its description from `MARKUP.md` into `src/catalog/` (generated, do not edit). Runs before `storybook` and `build-storybook`. |
| `src/builders.js` | The markup builders behind the Playground stories (Button, IconButton, Fab, Label, Chip, Badge, Avatar, Checkbox, Radio, Switch, TextField, LinearProgress, CircularProgress, Day, Calendar cell, Alert, Card, EmptyState, Banner). |
| `stories/` | Foundations (tokens, icons), Componentes 2027, Atoms, Molecules, Organisms. Every component has an **All variants** story. |

A new section in `catalogo.html` needs its own `stories/<Level>/<Name>.stories.js`: copy any gallery-only file and change the id.
