# Relevo: everything in one place

| Folder | What's inside |
|---|---|
| `app/` | The web app (was `vacaciones-app`). Edit the app here. Its `design-system/` folder is the live design system. |
| `design-system/` | Shortcut to `app/design-system/` (tokens.css, components.css, catalogo.html). Same files: edits here change the app. |
| `android/` | Capacitor/Android project that packs the app into an APK (was `vacaciones-android`). See `android/LEEME.md`. **`android/firma/` holds the signing key: back it up, don't share it.** |
| `apk/` | Built APKs ready to install. |
| `videos/` | Finished videos: promo spots (ES/EN), feature videos, and `brag-launch/` (the launch clip). |
| `video-project/` | Remotion source for the videos (was `relevo-video`). Renders go to `video-project/out/`. |
| `screenshots/` | Shortcuts to the app screenshots used in the videos (`video-project/public/shots*`). |
| `brand/` | App icon concepts and icon prompts. |
| `ui/` | **React design system** (`@relevo/ui`): new palette (coral, cream, crimson, greens), Castoro headings, the calendar as a component, the frosted bottom nav, light and dark. Storybook: `npm.cmd --prefix ui run storybook` → localhost:6008. The app does not use it yet. |
| `storybook/` | Storybook 11 for every `rl-*` component, read live from `app/design-system`. `npm run storybook` → localhost:6006. |
| `design-system-fluent-legacy/` | Old Fluent UI token builder (was `relevo-design-system`). Only feeds the legacy relevo-fluent.css / relevo-tokens.css. |
| `_backups/` | Dated backups made before big changes. Safe to delete when no longer needed. |
| `_archive/` | First prototypes (Vacaciones 2027) and the old app zip. |

The portfolio's public demo copy still lives in `C:\portfolio\framer\relevo-demo\` (and `framer\netlify\site\relevo-demo\`), because it deploys with the portfolio site.
