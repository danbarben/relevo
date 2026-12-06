# Relevo design system (`@relevo/ui`)

The full reference for Relevo's React design system: principles, tokens, components and usage rules. Relevo helps two parents share who looks after the children each day.

- Source: `C:\portfolio\relevo\ui` (React 19, Storybook 11 on port 6008)
- Exported: 4 December 2026
- Example copy is in Spanish, like the app. Everything else is in English.

---

## 1. Getting started

```powershell
npm.cmd --prefix C:/portfolio/relevo/ui run storybook
```

Open http://localhost:6008. Use the **Theme** button in the toolbar to switch between light and dark. The **Accessibility** panel checks every story. To build a static copy, run `npm.cmd run build-storybook`; the output goes to `storybook-static/`.

```jsx
import '@relevo/ui/styles.css';
import { Button, Calendar, BottomNav } from '@relevo/ui';

<Button onClick={save}>Guardar</Button>
<Calendar year={2026} month={11} days={days} today="2026-12-04" onSelect={openDay} />
```

- **Fonts:** load them in the page, because they aren't bundled. Use **Castoro** (400 and italic) for headings and **Epilogue** (400–700) for everything else. Self-host both for the offline APK.
- **Theme:** set `data-theme="light"` or `data-theme="dark"` on `<html>`. Light is the default.
- **Naming:** every token starts with `--rl-` and every class with `.rl-`.

---

## 2. Principles

1. **60 / 30 / 10.**
   - 60 % is the warm white ground `#FFFCF7` (`--rl-bg`).
   - 30 % is the light cream surfaces `#FFF6EA` (`--rl-surface`): cards, sheets, fields and the calendar.
   - 10 % is the coral accent `#FF5E5E` (`--rl-accent`).

   The brand cream `#FCEDD8` is the sunken surface, a step below the surfaces. Coral marks what is active or new.
2. **Filled actions are crimson.** White text on coral is only 2.99:1, so primary buttons use crimson `#B0183D` with white text.
3. **Edges are glass.** Every border is translucent, like the rim of a glass card: it takes a little of what is behind it. Cards, sheets, dialogs, the accordion, the month grid and banners have a 1px gradient rim that catches the light at two opposite corners (`--rl-rim`), instead of a flat line. Text fields and selects have the same rim in a stronger version (`--rl-rim-control`). Filled buttons and the FAB add a light inner rim and a brighter line along the top.
4. **Every control shows its edge.** Soft and coral-tinted controls carry a 1px edge (`--rl-accent-edge`, `--rl-line-strong` or the danger ink), so every control reaches 3:1 against the page.
5. **Colour is never the only cue.**
   - Calendar lines differ in shape: solid, hatched, dashed or hollow.
   - Status labels say their state in words.
   - Pressed controls are also bold and carry a thicker edge.
6. **Flat fills, glass edges.** There's no grain, and fills stay opaque. The glass is in the edges, plus the frosted bottom nav, the only translucent fill.
6. **8px grid.** Spacing, line heights and control heights are multiples of 8, with 4 only as a half-step. Every control has a touch target of at least 44px.
7. **Centred content.** Labels and icons are geometrically centred in their controls, with no optical side-padding tweaks. Labels in compact controls use `.rl-cap`, which trims the text box to the cap height so caps sit on the true centre.
8. **Accessible by default.**
   - Text meets 4.5:1, and borders and icons meet 3:1, in both themes.
   - Focus is one consistent 2px ring.
   - Modals trap focus and close on Escape.
   - Motion stops under `prefers-reduced-motion`.

---

## 3. Colour

### 3.1 Brand palette (raw)

| Token | Hex | Role |
|---|---|---|
| `--rl-coral` | `#FF5E5E` | Brand and accent (10 %) |
| `--rl-cream` | `#FCEDD8` | Sunken surface |
| `--rl-yellow` | `#FFD464` | Holidays, warning, person 3 |
| `--rl-raspberry` | `#E23C64` | No school, nobody covers, danger |
| `--rl-crimson` | `#B0183D` | Filled actions, partner, focus (light) |
| `--rl-mint` | `#A7E7D5` | Covered (light), person 4 |
| `--rl-green` | `#2FBF9B` | Success, covered (dark) |
| `--rl-forest` | `#1F3B3A` | Success ink, ink on mint |

### 3.2 Semantic tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--rl-bg` | `#FFFCF7` | `#1C1214` | Page ground (60 %) |
| `--rl-surface` | `#FFF6EA` | `#2A1C1F` | Cards, sheets, fields (30 %) |
| `--rl-surface-sunken` | `#FCEDD8` | `#231719` | Table heads, filled fields, hovers |
| `--rl-surface-inverse` | `#1B1C14` | `#FCEDD8` | Snackbar, toast, tooltip |
| `--rl-on-inverse` | `#FCEDD8` | `#1B1C14` | Text on inverse |
| `--rl-accent-on-inverse` | `#FF5E5E` | `#B0183D` | Snackbar action |
| `--rl-text-primary` (`--rl-ink`) | `#1B1C14` | `#FCEDD8` | Titles and body |
| `--rl-text-secondary` (`--rl-ink-2`) | `#64655C` | `#B9B6AB` | Supporting text, 4.9:1 or more |
| `--rl-ink-disabled` | `#8F7478` | `#A38B86` | Disabled text |
| `--rl-line` | `rgba(27,28,20,.14)` | `rgba(255,255,255,.14)` | Hairlines and dividers (translucent) |
| `--rl-line-strong` | `rgba(27,28,20,.52)` | `rgba(255,255,255,.40)` | Control borders (translucent), 3.5:1 or more on the page, surfaces and tints |
| `--rl-rim` | ink `.30 → .10 → .30` at 135° | white `.40 → .10 → .40` at 135° | Glass rim of cards and containers |
| `--rl-rim-control` | ink `.74 → .54 → .74` | white `.74 → .44 → .74` | Glass rim of text fields and selects (3:1 at its faintest) |
| `--rl-rim-top` | `rgba(255,255,255,.85)` | `rgba(255,255,255,.10)` | 1px highlight along the top of glossy fills |
| `--rl-rim-on-fill` | `rgba(255,255,255,.28)` | `rgba(255,255,255,.22)` | Rim and top highlight on filled buttons and the FAB |
| `--rl-accent` | `#FF5E5E` | `#FF5E5E` | Active tab, current section, badges |
| `--rl-on-accent` | `#1B1C14` | `#1C1214` | Ink on coral (5.94:1) |
| `--rl-accent-soft` | `#FFE5E2` | `#4A1F26` | Selected tint |
| `--rl-on-accent-soft` | `#8E1231` | `#FFC2BC` | Ink on the tint |
| `--rl-accent-edge` | `#D64550` | `#F0707A` | 1px edge on coral and tinted controls |
| `--rl-primary` | `#B0183D` | `#FF5E5E` | Filled actions |
| `--rl-primary-hover` / `-pressed` | `#931332` / `#7A0F29` | `#FF7A7A` / `#FF9494` | |
| `--rl-on-primary` | `#FFFFFF` | `#1C1214` | |
| `--rl-focus` | `#B0183D` | `#FFD464` | 2px focus ring |
| `--rl-danger` / `-ink` / `-soft` | `#E23C64` / `#A3123A` / `#FDE3EA` | `#FF6F8F` / `#FF9DB3` / `#45182A` | |
| `--rl-warning` / `-ink` / `-soft` | `#FFD464` / `#6B4A00` / `#FFF3CC` | `#FFD464` / `#FFD464` / `#3B2E14` | |
| `--rl-success` / `-ink` / `-soft` | `#2FBF9B` / `#1F3B3A` / `#DDF5EE` | `#2FBF9B` / `#A7E7D5` / `#1F3B3A` | |
| `--rl-info-ink` / `-soft` | `#1B1C14` / `#FFF6EA` | `#FCEDD8` / `#231719` | |
| `--rl-backdrop` | `rgba(27,28,20,.48)` | `rgba(0,0,0,.6)` | Behind modals |

### 3.3 People

Each person keeps one colour everywhere: in avatars, calendar lines and chips.

| Person | Fill (light) | Ink (light) | Fill (dark) | Ink (dark) |
|---|---|---|---|---|
| `me` | coral `#FF5E5E` | `#1B1C14` | coral | `#1C1214` |
| `partner` | crimson `#B0183D` | `#FFFFFF` | `#FF7A99` | `#1C1214` |
| `person3` | yellow `#FFD464` | `#1B1C14` | yellow | `#1C1214` |
| `person4` | mint `#A7E7D5` | forest `#1F3B3A` | mint | forest |
| `kid` | `#FFE5E2` | `#8E1231` | `#4A1F26` | `#FFC2BC` |

### 3.4 Gradients

There are two gradients, each with one job. Never put text in gradient colours, and never use a gradient as the page ground.

| Token | Value (light) | Use |
|---|---|---|
| `--rl-gradient-milestone` | `135deg, #FFD464 → #FF9A5E 55% → #FF5E5E` | An achievement, once per screen. Dark ink only (`#1B1C14`). |
| `--rl-gradient-feature` | `135deg, #FFE5E2 → #FFF1CC 55% → #DDF5EE` | A new feature, a tip, or a card that leads a section. Every ink keeps its normal contrast. |

The dark feature gradient is `#3D2128 → #3A2F1E → #1F3B3A`. Use both gradients through `<Card variant="milestone">` and `<Card variant="feature">`.

### 3.5 Elevation

Shadows are tinted with the ink colour, `rgba(27,28,20,…)`, in light mode.

| Token | Light |
|---|---|
| `--rl-shadow-1` | `0 1px 2px / .06, 0 4px 12px -4px / .10` |
| `--rl-shadow-2` | `0 1px 2px / .06, 0 8px 24px -8px / .16` |
| `--rl-shadow-3` | `0 2px 4px / .06, 0 24px 48px -16px / .24` |

---

## 4. Typography

| Token | Value | Use |
|---|---|---|
| `--rl-text-display` | Castoro 400 40/48 | Hero numbers, splash |
| `--rl-text-h1` | Castoro 400 32/40 | Screen titles |
| `--rl-text-h2` | Castoro 400 24/32 | Section titles, month stepper |
| `--rl-text-h3` | Castoro 400 20/24 | Card titles |
| `--rl-text-body` | Epilogue 400 16/24 | Body |
| `--rl-text-body-sm` | Epilogue 400 14/20 | Supporting text |
| `--rl-text-btn` | Epilogue 600 16/24 | Medium and large buttons |
| `--rl-text-btn-sm` | Epilogue 600 14/16 | Small buttons |
| `--rl-text-label` | Epilogue 600 14/16 | Tiles, tabs |
| `--rl-text-caption` | Epilogue 500 12/16 | Captions |
| `--rl-text-overline` | Epilogue 700 12/16 | Weekday heads, eyebrows |

**Cap-height centring (`.rl-cap`).**
- Epilogue's caps sit about 0.1em high in a centred line box.
- `.rl-cap` applies `text-box: trim-both cap alphabetic`. Where that isn't supported, the fallback is `position: relative; top: .1em`.
- Never put `.rl-cap` on an element that clips (`overflow: hidden`).

---

## 5. Space, size, radius, motion

| Space | Value | | Size | Value |
|---|---|---|---|---|
| `--rl-space-half` | 4px | | `--rl-tap` | 44px (minimum touch target) |
| `--rl-space-1` | 8px | | `--rl-control-sm` | 32px (hit area stays 44) |
| `--rl-space-2` | 16px | | `--rl-control-md` | 40px |
| `--rl-space-3` | 24px | | `--rl-control-lg` | 48px |
| `--rl-space-4` | 32px | | `--rl-line-h` | 8px (calendar line) |
| `--rl-space-5` | 40px | | | |
| `--rl-space-6` | 48px | | | |

| Radius | Value | Use |
|---|---|---|
| `--rl-radius-line` | 2px | Calendar lines |
| `--rl-radius-xs` | 4px | Calendar day cells |
| `--rl-radius-sm` | 8px | Fields, alerts, toasts, menus |
| `--rl-radius-md` | 16px | Cards, dialogs, calendar, toggle tiles, nav tiles |
| `--rl-radius-lg` | 24px | Sheets (top corners) |
| `--rl-radius-nav` | 24px | Bottom nav |
| `--rl-radius-pill` | 999px | Buttons, chips, avatars |

| Motion | Value |
|---|---|
| `--rl-ease` | `cubic-bezier(.2,.8,.2,1)` |
| `--rl-fast` / `--rl-base` / `--rl-slow` | 120 / 200 / 320 ms |

Layers: `--rl-z-nav` 30, `--rl-z-overlay` 40, `--rl-z-toast` 50.

---

## 6. The calendar

`Calendar` is a component. Give it the days as data, and it draws the lines, keeps each state at the same height for the whole week, and joins consecutive days into one line.

```js
const days = {
  '2026-12-07': { noschool: true, covered: true, carer: 'la abuela' },
  '2026-12-09': { me: 'leave' },
  '2026-12-14': { partner: true },
  '2026-12-31': { noschool: true, uncovered: true },
};
```

| Key | Line | Shape |
|---|---|---|
| `me` | You (coral) | Solid; hatched when `'leave'` |
| `partner` | Your partner (crimson) | Solid; hatched when `'leave'` |
| `holiday` | Public holiday (yellow, dark-yellow edge) | Solid |
| `noschool` | No school (raspberry) | Dashed; no fill when `'part'` (half day) |
| `uncovered` | Nobody covers (raspberry) | Hollow, with a 2px outline |
| `covered` | A carer covers (mint with a forest edge; green in dark mode) | Solid |

**Cells.**
- Cells are rounded 4px tiles, set 4px apart on the sunken cream.
- Each cell is a fixed 80px tall, which fits four lines: 4 + 24 (number) + 4 + 4 lines of 8 with 4 between + 4 = 80.
- The stacking order is `me`, `partner`, `holiday`, `noschool`, then `cover`. Covered and uncovered never happen on the same day, so they share the last slot (`SLOT_ORDER`).
- Weekends use `--rl-day-weekend`.
- Today's number sits on an ink pill.
- A selected day has a coral tint with a 2px crimson inset.
- The year view (`YearCalendar`) uses 3px lines and flat 1px-gap cells.

**Accessibility.** Every day has an `aria-label` that reads its states aloud, for example "7 de diciembre, sin cole, cubre la abuela". The legend names every line, because the lines carry no text.

**Exports:** `Calendar`, `MonthGrid`, `Day`, `YearCalendar`, `CalendarLegend`, `describeDay`, `linesOf`, `isoDate`, `LINE_ORDER`, `DEFAULT_LABELS`.

---

## 7. Components

Every component accepts `className`.

### 7.1 Atoms

**Button** `{ variant='primary'|'secondary'|'tertiary', size='sm'|'md'|'lg', startIcon, endIcon, loading, fullWidth, disabled, type }`
- Three levels of emphasis, and no colour tones (no danger or neutral buttons):
  - `primary`: filled in the main colour. One per view, for the action with the verb ("Pedir cuidador", "Guardar").
  - `secondary`: outlined in the softer coral edge, deep coral text, for the alternative ("Me quedo yo").
  - `tertiary`: text only, for low-emphasis actions ("Cancelar", "Ver todo"). Inside an Alert it takes the alert's ink.
- A destructive action is still primary; the dialog's wording ("¿Quitar el evento?") carries the warning.
- Heights are 32 / 40 / 48. Small labels are 14px; medium and large are 16px.
- On touch screens (coarse pointer, or narrower than 600px) medium and large buttons are 48px tall, and every button, small included, has a 48px hit area.
- Labels never wrap (`white-space: nowrap`).
- Padding is at least 16px each side of the label on every size and variant (24px on large).
- In an action row, buttons fill the width: card actions, dialog actions, sheet actions, ButtonGroup, empty state and banner. Side by side they share the row and wrap when they don't fit. For your own rows, use the `.rl-actions` wrapper. Alert and snackbar actions stay inline.
- Colour tokens (light / dark):

  | Token | Light | Dark |
  |---|---|---|
  | `--rl-btn-primary-bg` / `-bg-hover` / `-bg-pressed` | `#B0183D` / `#931332` / `#7A0F29` | `#FF5E5E` / `#FF7A7A` / `#FF9494` |
  | `--rl-btn-primary-text` | `#FFFFFF` (6.9:1) | `#1C1214` (6.1:1) |
  | `--rl-btn-secondary-border` | `#D64550` (4.1:1 on the page) | `#F0707A` |
  | `--rl-btn-secondary-text` | `#8E1231` | `#FFC2BC` |
  | `--rl-btn-secondary-bg-hover` / `-bg-pressed` | `#FFE5E2` / `#FFD3CE` | `#4A1F26` / `#5C2630` |
  | `--rl-btn-tertiary-text` | `#B0183D` | `#FF7A7A` |
  | `--rl-btn-tertiary-bg-hover` / `-bg-pressed` | `#FFE5E2` / `#FFD3CE` | `#4A1F26` / `#5C2630` |
  | `--rl-btn-disabled-bg` / `-border` / `-text` | sunken / line / `#8F7478` | sunken / line / `#A38B86` |

  Every label keeps 4.5:1 or more against its background in every state (the lowest is dark tertiary on its pressed tint, 4.7:1).

**IconButton** `{ icon, label (required), variant='standard'|'outlined'|'soft'|'contained', size='sm'|'md'|'lg', tone='neutral'|'primary'|'danger' }`
- An icon-only action. `label` becomes the accessible name and the tooltip.

**Fab** `{ icon='plus', label, extended, tone, size }`
- The one creation action on a screen. Place it bottom right, above the safe area.
- The coral version carries an accent edge.

**ToggleButton** `{ pressed, defaultPressed, onChange, icon, line:{kind,mod}, variant='tile'|'segment', disabled }`
- A button that stays on or off (`aria-pressed`).
- `tile` is a tile at least 96px tall, with a 16px radius and a 1px grey border, for choosing what a day is (vacation, unpaid leave, ask for a carer). `line` previews the calendar line the choice draws.
- When pressed, a tile shows the coral tint, a 2px coral edge and bold text. It has no check icon.
- Labels stay on one line.

**Label** `{ tone='neutral'|'accent'|'success'|'warning'|'danger', variant='soft'|'solid'|'outlined', icon, dot }`
- A 24px status tag of one or two words ("Cubierto", "Sin cubrir"). The word carries the meaning.

**Chip** `{ label, variant='outlined'|'filled', icon, person, selected, onClick, onDelete }`
- A choice, filter or entity. With `onClick` it's a toggle; with `onDelete` it's a removable value.
- A selected chip has an accent edge.

**Badge** `{ count, max=99, dot, tone, label }`
- A 20px count or dot with a 12px font. `label` is the accessible text ("3 avisos").

**Avatar** `{ name, initials, src, person='me'|'partner'|'person3'|'person4'|'kid'|'neutral', size=40, shape }`
- A photo or initials on the person's colour. A single avatar has no border; `ring` adds a 2px surface ring, which AvatarGroup uses when it shows more than one.

**Checkbox**, **Radio / RadioGroup**, **Switch**
- These are native inputs with a 44px target.
- Use a Switch only for settings that apply at once. Use a Checkbox when the change needs a Save.
- A RadioGroup suits 2–5 options; with more, use a Select.

**TextField / Select** `{ label, help, error, variant, size='md'(48)|'sm'(40), icon }`
- The label sits above the field. When `error` is set, the help text says what to fix.

**Slider**, **Rating**, **Tooltip** (a 24px bubble, text trimmed to its cap height so it sits centred), **LinearProgress / CircularProgress**, **Skeleton**, **Divider**, **Icon**
- Icons are on a 24px grid, use strokes, and take `currentColor`.

### 7.2 Molecules

**ToggleButtonGroup** `{ label, options:[{value,label,icon,line}], value, defaultValue, onChange, multiple, fullWidth, variant='segmented'|'tiles' }`
- `segmented` makes a view switch ("Mes · Semana · Día"). Every segment is the same width (the widest label sets it), 8px apart, single or `multiple`.
- `tiles` makes equal tiles, 8px apart. A label never wraps; when the tiles don't fit, the row wraps instead.
- In single mode, pressing the item that is already on keeps it on.

**ButtonGroup** `{ label, variant='secondary', size, fullWidth }` (fills the row; `fullWidth` makes every button the same width), **AvatarGroup** `{ people, max=4, size, label }` (past `max`, the last slot shows "+N"; the overlapping avatars take a 2px surface ring, a lone one does not).

**Alert** `{ tone, variant, title, action, onClose }`, **Snackbar** `{ message, action, autoHideDuration=6000, error, offset }`, **Toast** `{ message, icon='check', position, autoHideDuration=3000 }`, **SearchField**
- Alert text is trimmed to its cap height and baseline, with equal padding above and below, so a one-line alert is 48px tall. The icon centres on the first line, and the 32px actions overhang the padding instead of making the alert taller.
- Snackbar is for changes you can undo ("Deshacer"). Toast has no action.
- Above a BottomNav, pass `offset`.

**Tabs** `{ tabs:[{value,label,count,alert,content}] }`
- The active tab is bold with a coral underline. Arrow keys, Home and End move between tabs.

**MonthStepper** `{ month, year, onPrev, onNext, canPrev, canNext, onMenu }`
- Two 40px outlined round buttons sit around the Castoro month and the year.
- The title stays on the true centre of the row, and screen readers announce it politely when it changes.

**Pagination**, **PageDots** (44px targets), **Stepper**, **Breadcrumbs**, **NavItem** (active on the coral tint, with `aria-current`).

**Menu** `{ items:[{label,icon,onClick,danger,checked}|{separator}], onClose }` has 44px items and arrow-key navigation. **Accordion** `{ items:[{id,title,summary,content}], multiple }`: items 16px apart, with 16px padding inside.

### 7.3 Organisms

**BottomNav** `{ items:[{value,label,icon,badge}], value, onChange, solid, badgeLabel='nuevos' }`
- A floating glass bar with up to five sections, sitting 16px above the home indicator.
- The bar fills the width with 16px margins (up to 560px) and has a 24px radius. Its tiles share the width equally, 56px tall and at least 48px wide, 16px apart, with 4px between icon and label.
- The glass is 56–72 % opaque with a 20px blur, a 1px light border, an inset highlight and a top sheen.
- Labels use full ink.
- The active tile is accent-soft with no edge, with coral-ink bold text and `aria-current`. Its badge keeps a 2px ring in the tint colour.
- `solid`, or the user's reduced-transparency setting, makes the bar opaque.

**CoverageCard** `{ status, title, dates, people:[{name,person}], note, actions:[ButtonProps], label, as='article' }`
- Shows who looks after the children on one or more days. The statuses are:

  | Status | Label | Tone | Meaning |
  |---|---|---|---|
  | `covered` | Cubierto | success | Someone looks after them |
  | `uncovered` | Sin cubrir | danger | Nobody does yet |
  | `asking` | Esperando respuesta | warning | You asked someone and are waiting |
  | `asked` | Te lo piden | accent | Someone asks you to cover |

- Every status keeps the same order: the status label in the top-right corner, then the title, dates, people (AvatarGroup 32 + note) and actions.
- The card has 16px padding and 8px between items. `covered` sits on the soft feature gradient; the others are on the cream surface.

**Card** `{ variant='elevated'|'outlined'|'sunken'|'hero'|'milestone'|'feature', title, subtitle, media, action, footer, selected, onClick }` has a 16px radius.

**AppBar** `{ title, subtitle, onMenu, onBack, actions, variant='page'|'surface', sticky, as='header' }`
- Pass `as="div"` for any second bar on the page.

**BottomSheet** `{ title, subtitle, head, actions, onClose, variant='default'|'cards'|'day', closeLabel='Cerrar' }`
- Takes up to 88 % of the screen. Actions stack full width, primary first.
- **There is no close icon.** It closes the usual way: drag the grab handle down (more than 96px), tap the handle, tap outside, or press Escape. The handle is a 44px button named "Cerrar", so keyboard and screen-reader users can close it too. A short drag snaps back.
- `variant="cards"` puts the content in cream cards (`--rl-surface`) on the warm white page colour (`--rl-bg`), 8px apart with 16px side margins.
- `head` replaces the title row; `title` then stays as the sheet's accessible name.

**DaySheet** `{ date, days, today, now, items:[{ time:'HH:MM'|null, children }], subtitle, onDayChange, onClose, actions }`
- The sheet for a selected day. It reads top to bottom:
  - the weekday in large Castoro (no full stop), and the date number on the right in secondary ink;
  - a week strip (three days either side): weekday, number, and the day's calendar lines in miniature. The selected day is an ink chip with its weekday in crimson; today has a grey outline. Tap a day to move (`onDayChange`);
  - "Todo el día" cards (`time: null`), such as who covers and the kids' school;
  - a timeline: the time in a 48px column on the left, a card on the right. With `now`, a coral pill and line mark the current time.
- Each day in the strip reads aloud as, for example, "Dom 20 de diciembre, festivo".
- When nobody covers, put the uncovered CoverageCard first and offer "Pedir cuidador" and "Me quedo yo".

**SheetCard** "Los adultos", **SheetCard** "Los niños", and a **CoverageCard** for who covers. When nobody covers, the CoverageCard goes first.

**SheetCard** `{ title, aside, as='section' }` is a cream surface card with a Castoro h3 title, 16px padding and a 16px radius. **SheetRow** `{ media, title, detail, line:{kind,mod}, status }` is a row at least 48px tall: a leading avatar, a title, a detail line and a status Label, with a hairline between rows. `line` repeats the calendar line the row explains, like the legend does.

**Dialog**, **Drawer** (280px wide), **Table** (sunken head, tabular numbers), **EmptyState**, **Banner** `{ tone='accent'|'primary'|'neutral' }`.

---

## 8. Accessibility checklist

Run this on every change:

1. Text contrast is at least 4.5:1, and borders, icons and control shapes at least 3:1, in both themes.
2. No state is shown by colour alone. Add a word, a shape, a weight or an edge.
3. Focus is visible: a 2px `--rl-focus` ring.
4. Every touch target is at least 44 × 44px.
5. Spacing and heights stay on the 8px grid (4px only as a half-step).
6. Labels don't wrap or overflow their controls; rows wrap instead.

Every story is checked with axe-core (`@storybook/addon-a11y`) in both themes.

---

## 9. Files

```
ui/
  src/
    styles/        tokens.css, base.css, atoms.css, molecules.css, organisms.css, calendar.css
    components/    atoms/, molecules/, organisms/, icon-paths.js
    stories/       one file per component, plus foundations/ and data.js
    Introduction.mdx
  README.md
  DESIGN-SYSTEM.md (this file)
```

The app (`relevo/app`, vanilla JS) uses these tokens through `app/design-system/rl-tokens.css`. Regenerate that file with `python app/design-system/sync-rl-tokens.py` whenever `tokens.css` changes. The app's own restyle lives in the "Coral" and "DS sync" layers at the end of `app-skin.css`.
