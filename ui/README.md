# @relevo/ui

The Relevo design system in React: tokens, styles and components, documented in Storybook.

## Run Storybook

```powershell
npm.cmd --prefix C:/portfolio/relevo/ui run storybook
```

Open http://localhost:6008. Use **Theme** in the toolbar to switch light and dark; the **Accessibility** panel checks every story.

The full reference (tokens, components, rules) is in one file: [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

Build a static copy with `npm.cmd run build-storybook` (output in `storybook-static/`).

## Use it

```jsx
import '@relevo/ui/styles.css';
import { Button, Calendar, BottomNav } from '@relevo/ui';
```

Load the fonts in the page (they are not bundled): Castoro 400 and italic for headings, Epilogue 400–700 for everything else. Set `data-theme="light"` or `"dark"` on `<html>`.

## Screens

App screens live in `src/stories/screens/`. `registry.jsx` lists every screen state as an entry (area, name, render) over the fixture scenarios in `fixtures.js`; each area has a story, and **Screens/Board** shows them all at once, optionally in light and dark side by side. Screens contain no styling of their own. To add one, add an entry to the registry and a `storyOf` export to the area's story.

## Palette and rules

| Role | Colour |
|---|---|
| Ground (60 %) | Light cream `#FFF6EA` |
| Sunken surface | Cream `#FCEDD8`: table heads, filled fields, hovers |
| Surfaces (30 %) | White |
| Text primary | `#1B1C14` (`--rl-text-primary`): titles and body |
| Text secondary | `#64655C` (`--rl-text-secondary`): supporting text, 4.9:1 or more on every light ground |
| Control border | `#808177` (`--rl-line-strong`), 3.3:1 or more |
| Accent edge | `#D64550` (`--rl-accent-edge`): 1px edge on coral and coral-tinted controls, which are only 2.8:1 and 1.1:1 on the page |
| Accent (10 %) | Coral `#FF5E5E`, the brand colour: active tab, current section, badges |
| Filled actions | Crimson `#B0183D` with white text (white on coral is only 2.99:1) |
| Supporting | Yellow `#FFD464`, raspberry `#E23C64` |
| Milestone gradient | Yellow → orange → coral, dark ink: achievements, once per screen |
| Feature gradient | Soft coral, yellow and mint tints: new features, section-leading cards |
| Calendar greens | Mint `#A7E7D5`, green `#2FBF9B`, forest `#1F3B3A` |

- Coral never carries meaning alone on white: it always comes with a darker edge, a shape or text.
- No grain. Surfaces are flat; only the bottom nav is glass (56–72 % opaque, 20px blur, 1px light edge, top sheen). Its labels use full ink, so they stay 5:1 or better over whatever scrolls beneath. Its tiles are 56px squares, 8px apart, with 4px between icon and label and a 24px outer radius.
- Spacing, line heights and control heights sit on the 8px grid (4px as a half-step). Every control has a 44px touch target.
- Text meets 4.5:1 and borders and icons meet 3:1 in both themes.

## Calendar lines

| Key | Line |
|---|---|
| `me` | Coral, solid; hatched when `'leave'` |
| `partner` | Crimson, solid; hatched when `'leave'` |
| `holiday` | Yellow, solid |
| `noschool` | Raspberry, dashed; no fill when `'part'` |
| `uncovered` | Raspberry outline, hollow |
| `covered` | Mint with a forest edge (green in dark mode) |

Each state keeps the same height for the whole week, and consecutive days join into one line.

## Layout

```
src/
  styles/        tokens, base, atoms, molecules, organisms, calendar
  components/    atoms/, molecules/, organisms/
  stories/       one file per component, plus foundations/ and data.js
  Introduction.mdx
```

Example copy in the stories is in Spanish, like the app. All documentation is in English.
