import { AppBar } from '../components/organisms/Surfaces.jsx';
import { Page, Stack } from '../components/organisms/Layout.jsx';
import { BottomNav } from '../components/organisms/BottomNav.jsx';
import { BottomSheet } from '../components/organisms/Overlays.jsx';
import { NotificationPanel, countLabel } from '../components/organisms/Home.jsx';
import { Alert, Toast } from '../components/molecules/Feedback.jsx';
import { Menu } from '../components/molecules/Disclosure.jsx';
import { APP_NAV } from './nav.js';

/** The account menu's items (the app's avatar dropdown, reduced to its actions). */
const ACCOUNT_ITEMS = [
  { label: 'Mi perfil', icon: 'user' },
  { label: 'Ajustes', icon: 'settings' },
  { separator: true },
  { label: 'Cerrar sesión', icon: 'logout', danger: true },
];

const noop = () => {};

/**
 * The bell's panel: the notification list in a bottom sheet. The sheet keeps
 * the panel's own heading row (title and "Marcar todo como leído"), so its
 * title row is replaced and "Notificaciones" stays its accessible name.
 */
export function NotificationsSheet({ s, onClose = noop, onMarkAll }) {
  return (
    <BottomSheet title="Notificaciones" head={<></>} onClose={onClose}>
      <NotificationPanel items={s.notifications} onMarkAll={onMarkAll} />
    </BottomSheet>
  );
}

/** The avatar's menu: who is signed in, then Mi perfil, Ajustes and Cerrar sesión. */
export function AccountSheet({ s, onClose = noop }) {
  const relation = s.contacts.find((c) => c.person === 'me')?.relation;
  return (
    <BottomSheet title={s.me.name || 'Mi cuenta'} subtitle={relation} onClose={onClose}>
      <Menu label="Mi cuenta" items={ACCOUNT_ITEMS} onClose={onClose} />
    </BottomSheet>
  );
}

/**
 * The frame every app screen sits in, built from a scenario `s`:
 * - the AppBar: a back button when `onBack`, the `title` (the screen's h1), the
 *   bell with the unread count (`countLabel`, so "99+" past 99) and the avatar
 *   button that opens the account menu;
 * - a `Page` holding the bar (edge to edge, below the top safe area) and the
 *   body, a `main` Stack with the offline Alert on top;
 * - the BottomNav (APP_NAV, `tab` is current) with the Equipo badge counting
 *   requests waiting for an answer (`status === 'asked'`); hidden while
 *   `keyboardOpen`, as the on-screen keyboard covers it;
 * - `toast` (a message) as a Toast above the nav;
 * - `panel` ('notifications' | 'avatar') opens the bell's or the avatar's sheet;
 *   `overlay` renders anything else over the screen (sheets, dialogs).
 * Handlers (`onTab`, `onBell`, `onAccount`, `onPanelClose`) are optional.
 */
export function ScreenShell({
  s, tab, title, onBack, keyboardOpen = false, offline = false, toast, overlay, panel = null,
  onTab, onBell, onAccount, onPanelClose, children,
}) {
  const unread = s.notifications.filter((n) => n.unread).length;
  const asked = s.requests.filter((r) => r.status === 'asked').length;
  const items = APP_NAV.map((it) => (it.value === 'team' && asked ? { ...it, badge: countLabel(asked) } : it));
  const bell = {
    icon: 'bell',
    label: 'Notificaciones',
    onClick: onBell,
    ...(unread ? { badge: countLabel(unread), badgeLabel: `${countLabel(unread)} notificaciones sin leer` } : {}),
  };
  return (
    <>
      <Page>
        <AppBar
          title={title}
          onBack={onBack}
          actions={[bell]}
          account={{ name: s.me.name, label: 'Mi cuenta', onClick: onAccount, expanded: panel === 'avatar' }}
        />
        <Stack gap={3} as="main">
          {offline && <Alert tone="warning">Sin conexión: se guardará al volver.</Alert>}
          {children}
        </Stack>
      </Page>
      {!keyboardOpen && <BottomNav items={items} value={tab} onChange={onTab} />}
      {toast && <Toast message={toast} autoHideDuration={null} offset={keyboardOpen ? undefined : 88} />}
      {panel === 'notifications' && <NotificationsSheet s={s} onClose={onPanelClose} />}
      {panel === 'avatar' && <AccountSheet s={s} onClose={onPanelClose} />}
      {overlay}
    </>
  );
}
