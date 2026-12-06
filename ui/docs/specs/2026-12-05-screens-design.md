# Relevo screens in Storybook: design

Date: 2026-12-05 · Status: draft for approval

## Intent

The goal is to change Relevo's UI quickly. Instead of opening the HTML app after every change, Daniel edits `@relevo/ui` (a token, a component) and sees the result on every app screen, every variant and every edge case at once. The screens are rendered live from the DS components, so the designs and the Storybook components can't drift apart.

## Goals

- Every screen of `app/index.html` (and the views `app.js` draws into it) exists as a Storybook story built only from `@relevo/ui` components.
- Each screen has stories for its variants and edge cases (list below).
- A **Board** story shows every screen side by side in phone frames, so one look shows what a change did everywhere.
- Changing a token or a component updates every screen through hot reload, with no other step.

## Non-goals

- Migrating the vanilla app to React. The app is untouched.
- Real data, Supabase, routing or persistence. Screens are fed by fixtures.
- Full interactivity. Only local UI state is wired up (tabs switch, accordions open, a sheet can open). The flows don't work end to end.

## Anti-goals (a failure even if it renders)

- Styling written inside a screen (inline styles, screen-only CSS). Then a DS change wouldn't reach it. Screens only compose components and layout primitives.
- One-off components hidden inside a screen. Anything missing gets added to the DS as a real component with its own story.
- Screens that fail the a11y addon (it's set to `error`) or break the 8px grid rule and the accessibility checks (contrast, 44px taps, no colour-only cues).

## Approach (picked: A)

- **A. Screens as stories in `relevo/ui` Storybook, plus a Board story.** Picked: it's live, it reuses controls and the theme toolbar, and it sits next to the component docs.
- B. A separate pan/zoom board app. Feels more like a design tool, but it's a second app to keep up, with no controls.
- C. Rebuild the "Relevo screens and edge cases" canvas artifact. Dropped: it can't import local components, so it isn't live.

## Structure

```
ui/src/screens/            screen compositions (React, props-driven, exported from index.js as Screens*)
ui/src/stories/screens/    Screens/<Area>/<Screen>.stories.jsx + Board.stories.jsx
ui/src/stories/screens/fixtures.js   named scenarios (family data)
ui/.storybook/PhoneFrame.jsx         Storybook-only decorator, not a DS component
```

- Sidebar order: Introduction, Foundations, Atoms, Molecules, Organisms, **Screens**.
- Screens take a `scenario` (fixture) and a few props. Controls expose the useful knobs: role, number of kids, partner yes/no, long names.
- PhoneFrame: 390×844, status bar, safe areas (top 47 / bottom 34), the cream ground. The theme toolbar applies to it as it does elsewhere.
- Board: one story, grouped by area with a heading per group, frames 390 wide in a wrapping grid with each frame's name under it. There's a "Light + dark" toggle that renders each frame twice.

## Fixtures (scenarios)

`family` (default: two parents, two kids, a carer circle, a mixed month), `empty` (new account, nothing set up), `solo` (one parent, no partner), `carer` (signed in as a carer, not a parent), `busy` (three or more kids, many uncovered days, many requests, 99+ notifications), `longText` (long names and school names, Catalan-length labels), `autonomo` (self-employed: no day allowance), `allowanceSpent` (no vacation days left).

## Screen inventory

| Area | Screens and variants | Edge cases |
|---|---|---|
| Splash | Arrows mark + wordmark | Reduced motion (static) |
| Gate (auth) | Welcome, Log in, Sign up, Check your email, Forgot password, Reset link sent, New password | Wrong password error, field validation errors, loading button, offline |
| Onboarding | Each step (hi, who, days, …) with page dots | Skip, last step, long name |
| Calendar (home) | Month view, setup checklist (collapsed/open), legend, avatar menu, notification panel | `empty`, `solo`, `carer` (read-only, can't mark days), `busy`, loading skeleton, all-covered month |
| Selection | Selection bar: one day, a range, ask-a-carer mode with date fields | One weekend day selected, allowance spent, `autonomo` |
| Day sheet | DaySheet with all-day cards and timeline | Empty day, holiday, uncovered day, many events |
| Kids | List, add kid form, kid detail (school, agenda, add event form, delete) | No kids, no school calendar, three or more kids, long names, photo vs initials |
| Team | Tabs Contacts / Events, contact list, contact form, ask form, requests as CoverageCards (covered, uncovered, asking, asked), care circle | No contacts, no requests, `carer` view, request just sent (toast) |
| Settings | Banner, Family/partner (invite code), Google Calendar, Preferences | No partner yet (code shown), partner linked, Google connected / not |
| Profile | Tabs Profile · Plan · Schedule, delete-account dialog, share-code sheet | `autonomo` (no days row), allowance spent, empty schedule, delete error |
| Global | Bottom nav (with badges), toasts, banners | Keyboard open (nav hidden), offline banner, 99+ badge |

## DS gaps to fill first (new components, each with its own story)

These are already in the DS: AppBar, Card, EmptyState, Banner, Dialog, BottomSheet, Tabs, Accordion, Menu, MonthStepper, PageDots, Stepper, Calendar, CoverageCard, DaySheet, BottomNav, TextField, Select, Button, Toast, Avatar and AvatarGroup.

These are missing and will be added to the DS: **ListItem** (contact / kid rows), **KidCard**, **SelectionBar** (dock), **SetupChecklist**, **NotificationPanel**, **InviteCode** (big code + share), **AllowanceSummary** (plan progress), **WeekSchedule** (schedule tab), **CareCircle**, **AuthLayout** (gate hero + form), **OnboardingStep**, **Splash**. Where one turns out to be a variant of an existing component (for example ListItem as a SheetRow variant), it becomes a variant instead.

## Fidelity rule

The content and structure come from the app (`index.html`, `app.js`, `i18n.js` Spanish copy). The look comes from the DS. Where they disagree, the DS wins. The difference gets noted in the story's description so the app can catch up later.

## Left to the builder

- Exact fixture data and copy (Spanish, taken from `i18n.js`).
- Whether a gap becomes a new component or a variant of an existing one (rule above).
- Story naming inside each area.
- Build order: PhoneFrame + fixtures → DS gaps → screens area by area (Calendar first) → Board.
