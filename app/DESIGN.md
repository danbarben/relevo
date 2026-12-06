---
name: Relevo
description: Who looks after the children, each day. Two parents share the calendar.
colors:
  coral: "#FF5E5E"
  crimson: "#B0183D"
  cream: "#FCEDD8"
  yellow: "#FFD464"
  raspberry: "#E23C64"
  mint: "#A7E7D5"
  green: "#2FBF9B"
  forest: "#1F3B3A"
  bg: "#FFFCF7"
  surface: "#FFF6EA"
  surface-sunken: "#FCEDD8"
  surface-inverse: "#1B1C14"
  on-inverse: "#FCEDD8"
  ink: "#1B1C14"
  ink-2: "#64655C"
  ink-disabled: "#8F7478"
  line: "rgba(27, 28, 20, .14)"
  line-strong: "rgba(27, 28, 20, .52)"
  rim: "linear-gradient(135deg, rgba(27,28,20,.30), rgba(27,28,20,.10) 32%, rgba(27,28,20,.10) 68%, rgba(27,28,20,.30))"
  backdrop: "rgba(27, 28, 20, .48)"
  accent: "#FF5E5E"
  on-accent: "#1B1C14"
  accent-soft: "#FFE5E2"
  on-accent-soft: "#8E1231"
  accent-edge: "#D64550"
  primary: "#B0183D"
  primary-hover: "#931332"
  primary-pressed: "#7A0F29"
  on-primary: "#FFFFFF"
  focus: "#B0183D"
  danger: "#E23C64"
  danger-ink: "#A3123A"
  danger-soft: "#FDE3EA"
  warning: "#FFD464"
  warning-ink: "#6B4A00"
  warning-soft: "#FFF3CC"
  success: "#2FBF9B"
  success-ink: "#1F3B3A"
  success-soft: "#DDF5EE"
  day: "#FFFFFF"
  day-weekend: "#FFF6EA"
  day-selected: "#FFE5E2"
  day-today: "#1B1C14"
  holiday-edge: "#9A6A00"
  dark-bg: "#1C1214"
  dark-surface: "#2A1C1F"
  dark-surface-sunken: "#231719"
  dark-ink: "#FCEDD8"
  dark-ink-2: "#B9B6AB"
  dark-line: "#46302F"
  dark-line-strong: "#9C9A90"
  dark-primary: "#FF5E5E"
  dark-on-primary: "#1C1214"
  dark-accent-soft: "#4A1F26"
  dark-on-accent-soft: "#FFC2BC"
  dark-focus: "#FFD464"
typography:
  display:
    fontFamily: "Castoro, Georgia, serif"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: "48px"
  h1:
    fontFamily: "Castoro, Georgia, serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: "40px"
  h2:
    fontFamily: "Castoro, Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: "32px"
  h3:
    fontFamily: "Castoro, Georgia, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: "24px"
  body:
    fontFamily: "Epilogue, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body-sm:
    fontFamily: "Epilogue, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "Epilogue, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "16px"
  caption:
    fontFamily: "Epilogue, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
  overline:
    fontFamily: "Epilogue, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: "16px"
rounded:
  line: "2px"
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  nav: "24px"
  pill: "999px"
spacing:
  half: "4px"
  "1": "8px"
  "2": "16px"
  "3": "24px"
  "4": "32px"
  "5": "40px"
  "6": "48px"
  tap: "44px"
  control-sm: "32px"
  control-md: "40px"
  control-lg: "48px"
  line-h: "8px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-primary-pressed:
    backgroundColor: "{colors.primary-pressed}"
  button-secondary:
    backgroundColor: "transparent"
    borderColor: "{colors.accent-edge}"
    textColor: "{colors.on-accent-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-tertiary:
    textColor: "{colors.on-accent-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  icon-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "40px"
  text-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "48px"
  label-status:
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "0 8px"
    height: "24px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "32px"
  chip-selected:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.on-accent-soft}"
  badge:
    backgroundColor: "{colors.danger-ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0 4px"
    height: "20px"
  toggle-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "16px 8px"
    height: "96px"
  toggle-tile-pressed:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.on-accent-soft}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "16px"
  bottom-nav:
    rounded: "{rounded.nav}"
    padding: "7px"
    height: "72px"
  bottom-nav-tile:
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    height: "56px"
  bottom-nav-tile-active:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.on-accent-soft}"
  bottom-sheet:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "16px"
  snackbar:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.on-inverse}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "48px"
  calendar-day:
    backgroundColor: "{colors.day}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "4px"
    height: "80px"
  calendar-day-selected:
    backgroundColor: "{colors.day-selected}"
  month-stepper-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "40px"
---

# Design System: Relevo

The app's design system is `@relevo/ui` (`relevo/ui`, Storybook on port 6008). Its full reference is `relevo/ui/DESIGN-SYSTEM.md`; this file is the app-side summary, and the reference wins where they differ. The app maps its own markup onto the DS in `design-system/ds-spec.css`, the last stylesheet loaded; DS tokens reach the app through `design-system/rl-tokens.css` (regenerate with `python design-system/sync-rl-tokens.py`). The older violet token files (`design-system/tokens.css`, `components.css`, `relevo-*.css`) still load underneath and are remapped to these tokens; never design against them.

## Overview

**North star: the relay board.** Relevo shows two parents, at a glance, who has the children on each day and where a gap is still open. The calendar is the product; everything else gets out of its way.

The look is warm and flat: a light cream page, cream working surfaces with a fine glass edge, and coral used sparingly for what is active or new. Headings are set in Castoro, a bookish serif that keeps the app personal; everything functional is Epilogue. There is exactly one piece of glass (the bottom nav) and no grain, glow or decorative gradient wash. Dark mode is a warm aubergine-black, not grey, with the same roles.

- Light page (`bg`, 60 %), cream surfaces (`surface`, 30 %), coral accent (10 %).
- Filled actions are crimson; coral is never a button fill with white text.
- Every state is told by shape or a word as well as colour.
- Everything sits on the 8px grid and is centred on the cap height.

## Colors

**Primary: Crimson** (`primary`) fills the one contained action per view ("Guardar", "Pedir cuidador"), marks your partner in the calendar and draws the light-mode focus ring. In dark mode the filled action turns coral (`dark-primary`) with dark ink.

**Accent: Coral** (`accent`) is the brand and the 10 %: the active tab, the current section, badges and your own calendar line. Its tint (`accent-soft` with `on-accent-soft` ink) is the selected state for tiles, chips, days and nav tiles, always with a 1px `accent-edge` or a 2px crimson inset.

**Neutrals.** The page is the lightest cream (`bg` #FFFCF7), cards, sheets and dialogs are cream (`surface` #FFF6EA), and the brand cream (`surface-sunken` #FCEDD8) sits one step below for calendar grids, table heads and filled fields. Text is near-black ink (`ink`) with a warm grey (`ink-2`) for supporting text. Hairlines are `line` and control borders `line-strong`, both translucent ink so they sit right on any of the three creams.

**Status.** Success is green on mint, warning is yellow with brown ink, danger is raspberry with a deeper `danger-ink` for text and badges.

**People.** Each person keeps one colour everywhere (avatar, calendar line, chip): you are coral, your partner crimson (pink `#FF7A99` in dark), a third adult yellow, a fourth mint with forest ink, and children the coral tint.

**Gradients.** Two only, each with one job: the milestone gradient (yellow → orange → coral, dark ink only) appears once on an achievement; the feature gradient (coral tint → butter → mint) leads a section or carries a tip. Never use a gradient as the page ground or as text colour.

**The White-on-Coral Rule.** White text on coral is 2.99:1, so it never happens. Ink goes on coral; white goes on crimson.

**The Edge Rule.** Every soft or tinted control carries a 1px edge so it reaches 3:1 against the page.

## Typography

**Display and heading font:** Castoro (400, plus italic), self-hosted in `fonts/`.
**Body and UI font:** Epilogue (variable 400–700), self-hosted in `fonts/`.

Castoro carries screen titles (h1), section and month titles (h2), card titles (h3) and hero numbers (display). Epilogue carries everything a person reads to act: body text, the 14/20 supporting text that is the app's default size, labels on buttons, tiles and tabs (600 14/16), captions (500 12/16) and weekday heads (700 12/16, overline). Count badges are the one exception to the scale: 700 12/1.

**The Scale Rule.** Only the nine type tokens exist. A 14/22 or 26/32 anywhere is drift.

**The Cap-Centre Rule.** Labels in compact controls are trimmed to their cap height (`text-box: trim-both cap alphabetic`, fallback a 0.1em nudge) so capitals sit on the control's true centre. Never trim an element that clips its overflow, or descenders disappear.

## Layout

Phone first, one column, 16px side margins. Spacing, line heights and control heights are multiples of 8, with 4 as a half-step only. Every touch target is at least 44 × 44px; small controls keep a 44px hit area around a smaller visual.

The frequent actions live in the lower half of the screen: the bottom nav floats 16px above the home indicator, a screen's single creation action (the sticky "Añadir hijo / Añadir contacto" button) floats 16px above the nav, and content gets enough bottom padding to scroll clear of both. Nothing scrolls sideways at 360px.

**The Thumb Rule.** If a person does it daily, it is reachable with the thumb; settings and destructive actions can live higher up or deeper in.

## Elevation & Depth

Depth is quiet and ink-tinted. Three shadows (`shadow-1` for cards, `shadow-2` for floating controls and the nav, `shadow-3` for dialogs) always carry a downward offset and a soft blur, tinted with the ink colour in light mode and with black in dark mode. Layers stack nav (30), overlay (40), toast (50); modals sit on a 48 % ink backdrop.

**The One-Glass Rule.** The bottom nav is the only translucent surface: 56–72 % opaque, 20px blur, a 1px light border, an inset highlight and a top sheen. It turns opaque under `prefers-reduced-transparency`. Nothing else blurs.

**Glass edges.** Cards, sheet cards, CoverageCards and dialogs carry a 1px `rim`: a diagonal ink gradient, stronger at two opposite corners, drawn as a masked `::before` so it never shifts layout. It is an edge, not a blur.

**The No-Glow Rule.** No zero-offset coloured halos, no radial washes, no coloured shadows under buttons.

## Shapes

Shapes get rounder as they get bigger and more tappable: calendar lines are almost square (2px), day cells barely rounded (4px), fields, alerts and menus gently curved (8px), cards, dialogs, tiles and the calendar frame clearly rounded (16px), sheets and the nav softest (24px), and buttons, chips, avatars and badges fully pill-shaped.

**The Line Shape Rule.** Calendar lines tell states apart by shape: solid for a person or a carer, hatched for unpaid leave, dashed for no school (hollow when it is a half day), hollow with a 2px outline when nobody covers.

## Components

**Buttons.** Three kinds only: primary (crimson fill, white label), secondary (transparent, 1px coral edge `#D64550`, coral-ink label `#8E1231`) and tertiary (label only, coral ink). There is no danger tone; a destructive action is a secondary button whose label says what it does. Pill-shaped, 40px tall (32 small); medium and large are 48px on touch screens. Labels sit in a `.rl-cap` span, are trimmed to the cap height and never wrap. A row of actions (`.rl-actions`) fills the width. One primary per view.

**Icon buttons.** 40px circles; the month stepper's two are outlined.

**Fields.** Label above, 48px tall, 8px radius, a strong-grey border that turns crimson on focus. An error puts the field on a danger-ink border, moves focus to it and links the message under the form.

**Labels and badges.** A status Label is a 24px pill of one or two words in the soft tone of its meaning ("Cubierto", "Sin cubrir"). A Badge is a 20px count pill.

**Toggle tiles.** For choosing what a day is (vacation, unpaid leave, personal day, local holiday): at least 80px tall, 16px radius, 1px `line-strong` border on `surface`, the 32px calendar line they draw (`rl-line--me`, `--leave`, `--holiday`) above a label. Pressed (`aria-pressed`): coral tint, 2px coral edge, bold text, no check icon.

**Cards and accordions.** Cream (`surface`) with the glass rim, 16px radius, 8px apart, `shadow-1`, 16px padding. Accordion titles are 600 16/24 Epilogue with a body-sm summary under them.

**Bottom nav.** The bar fills the width with 16px margins (max 560px). Up to five equal tiles, 56px tall, 16px apart, 4px between icon and label; the active tile is the coral tint with coral-ink bold text and `aria-current`.

**Month stepper.** Two 40px outlined round buttons around the Castoro month (capitalised) and the year in secondary Epilogue on the same baseline, centred on the buttons' centre line.

**Calendar.** Rounded 4px day tiles, 80px tall, 4px apart on the sunken cream; weekends on the page cream; today's number on an ink pill; a selected day on the coral tint with a 2px crimson inset. Up to four 8px lines per day, stacked me → partner → holiday → no school → cover, joined across consecutive days. The year view uses 3px lines on 1px gaps.

**Day sheet.** Tapping any day opens it; a long press and drag still selects several days. A bottom sheet (24px top corners, up to 88 % of the screen, closed by its 44px grab handle, never a close icon) with the weekday large in Castoro and the week strip. Below that it is the DaySheet *cards* variant: every block is a SheetCard (`.rl-scard`, cream, rim, 16px padding, Castoro h3 title with an optional aside) and cards are 8px apart. The order is fixed:

1. **Uncovered first.** When a stretch of the day has nobody, an uncovered CoverageCard (`.rl-cover--uncovered`) opens the sheet with the hours and two actions filling the row: "Pedir cuidador" (primary) and "Me quedo yo" (secondary; records that you cover it, with undo).
2. **Carers.** Open requests, then covered ones, as CoverageCards.
3. **Los niños.** One SheetCard per child: name as the title, the status Label as the aside ("Cubierto" success, "Sin cubrir" danger), the day's context under it in body-sm ("Sin cole · Festivo local", "Enfermedad"). Then one SheetRow (`.rl-srow`, 48px, hairline between rows) per stretch, ordered by start time: the media (avatar of who has them), a 600 16/24 title (who), the detail with the 24px calendar line it stands for plus times and hours ("08:00–20:00 · 12 h", tabular figures), and the reason as a status Label ("Vacaciones", "Asuntos propios"). An uncovered stretch has the hollow uncovered line and a danger-ink title.
4. **Añadir a este día** (parents only). "Tu día": toggle tiles in two columns (Vacaciones, Sin sueldo, Asuntos propios, Festivo local; the last only on weekdays), each with undo in the snackbar. "Para los niños": a row of two secondary buttons with icons (Cita médica, Enfermedad), each opening a form sheet. Then "Pedir cuidador" as a tertiary button.
5. **Los adultos.** A SheetCard with one SheetRow per adult: avatar, role, busy hours and a status Label.

Section labels are 12px overline-style, 16px above their first card.

**Kid event form.** A form sheet over the day sheet for a doctor's appointment (time from, until, optional place) or a sick day (from and to dates). A child picker appears only with more than one child. It ends with the RadioGroup "¿Avisamos a alguien?" with three 56px radio cards (8px radius, `line-strong` border; checked: coral tint with a coral edge): "No, solo apuntarlo", "Pedir por orden" and "Elegir a quién". The last shows a Select of contacts, each saying how they are reached ("aviso en la app" or "por WhatsApp"); a RadioGroup never holds more than five options, so the contact list always goes in the Select. Picking a WhatsApp contact opens WhatsApp with the message ready. Sick days default to asking in order; appointments to nobody.

**Personal days ("Asuntos propios").** A paid day off of its own: stored with the person's days (`pl`, a subset of `mv`), drawn on the calendar with the same solid line as vacation, named in the day sheet, and not counted against vacation days.

**Dialog.** Centred, at most 400px wide with 16px side margins, 24px padding, 16px radius, `shadow-3` and the glass rim, on the `backdrop` (48 % ink). Title in h3, body text (16/24) in ink-2, actions in a wrapping row that fills the width. Used for the one-time "Marca varios días de una vez" tip the first time a parent taps the calendar, with the animated drag demo above the title and one primary button. Escape, the backdrop and the button all close it.

**Divider with text ("o").** `.rl-divider--text` between two groups where only one choice counts (madre/padre vs. family role): the word in caption (12/16) and ink-2, a `line` hairline on each side, 16px between word and lines, 24px above and below. No pill, no capitals.

**Vertical stepper.** For setup done in order (Google Calendar). A 32px column holds a 32px dot joined to the next by a 2px rail; the content sits 16px to its right. States: done = crimson-filled dot with a white check and a crimson rail below it; active = crimson outline with a crimson number and a bold title; to do = grey outline, grey number and an ink-2 title. Each step starts with a caption ("Paso 1 de 2 · Ahora") so its state is told in words, then a 600 16/24 Epilogue title (700 when active) and its content, 24px before the next step.

**Empty states.** The DS EmptyState inside a card: illustration, h3 title, body (16/24, ink-2, up to 40ch) description, all centred with 8px between them, then the actions 16px below, stacked and filling the width. Illustrations are glass figures on a 160px dark tile (`#1B1C14`, 16px radius, 8px padding): a teddy bear for no children, a mother and baby for no contacts, a calendar for no events. They are decoration (`aria-hidden`) and exist only for these three states.

**Snackbar.** Dark inverse pill above the nav with a coral action, for changes that can be undone ("Deshacer").

**Milestone.** A full-screen moment on the flat page colour: the achievement's badge at 160px, small yellow, orange and coral particles rising from the bottom, a light sweep across the medal and star glints around it. The title states the achievement; there is no eyebrow label. All of it stops under reduced motion.

**Badges.** One per achievement, each with its own shape and icon so they differ without colour: finishing the welcome (12-point rosette, flag), first child (circle, child), school calendar (shield, school), first days off (hexagon, calendar with a check), first contact (diamond, two people) and first request (octagon, relay arrows). In the milestone a badge is drawn with an outer ring in the milestone gradient, a crimson inner shape at 80 % and a white 1.6px line icon; that is the one gradient on that screen. Everywhere else it is flat: a solid coral ring, the crimson shape and the white icon. The profile's "Tus insignias" card shows the flat ones in a 3-column grid at 64px with a count Label ("5 / 6"); earned ones say "Conseguida" in success ink, locked ones are greyed to 45 % and say how to earn them.

## Do's and Don'ts

- Do read semantic `--rl-*` tokens in every component; never loose hex values.
- Do use one primary (crimson) button per view; everything else is secondary or tertiary.
- Do tell every state by shape, a word, weight or an edge, not colour alone.
- Do give text 4.5:1 and borders, icons and control shapes 3:1, in both themes.
- Do keep focus as one 2px `focus` ring (crimson in light, yellow in dark).
- Do measure in multiples of 8px and keep every target at 44px or more.
- Do leave at least 8px between any two cards in a list.
- Do centre labels in tabs and segmented controls both ways.
- Do use only the motion tokens: 120 / 200 / 320 ms on one ease-out curve (`cubic-bezier(.2,.8,.2,1)`), and stop motion under `prefers-reduced-motion`.
- Do offer "Deshacer" after any change that clears or changes several days.
- Don't put white text on coral.
- Don't add blur, grain, glows or radial washes anywhere but the bottom nav's glass; the 1px `rim` on cards and dialogs is an edge, not glass.
- Don't show the milestone gradient more than once on a screen, and only with dark ink on it.
- Don't put more than five options in a RadioGroup; use a Select.
- Don't use bounce or overshoot easing.
- Don't put an eyebrow or kicker label above a heading.
- Don't let a label wrap or overflow its control; let the row wrap instead.
- Don't use people's colours for status or decoration.
- Don't show the reason for someone's private busy time to another person; only "ocupado" and the hours.
