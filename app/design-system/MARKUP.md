# Relevo · marcado de los componentes

El HTML exacto que genera cada componente del sistema, para escribirlo a mano en la app (que no usa React). Las clases `rl-*` vienen de `components.css`; los colores, de `tokens.css`.

- Los envoltorios `rl-demo…` son solo de la documentación: copia lo de dentro.
- Los `id` se han quitado; donde ponía `for`, `aria-controls`, `aria-labelledby` o `aria-describedby` con `"…"`, pon un id único tuyo.
- Los iconos se pintan con `rlIcon('nombre', tamaño)` de `icons.js`.
- Para verlos en vivo, abre `catalogo.html`.

## Icon · Átomo

A 24-grid stroke icon drawn in `currentColor`. Use for every glyph in the system; it inherits colour from its parent, so set `color` on the parent, never a fill.

```html
<div class="rl-demo">
<span title="check" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
<span title="close" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 6l12 12">
</path>
<path d="M18 6L6 18">
</path>
</svg>
</span>
<span title="plus" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 5v14">
</path>
<path d="M5 12h14">
</path>
</svg>
</span>
<span title="minus" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12h14">
</path>
</svg>
</span>
<span title="chevron-down" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 9l6 6 6-6">
</path>
</svg>
</span>
<span title="chevron-up" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 15l6-6 6 6">
</path>
</svg>
</span>
<span title="chevron-right" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 6l6 6-6 6">
</path>
</svg>
</span>
<span title="chevron-left" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M15 6l-6 6 6 6">
</path>
</svg>
</span>
<span title="search" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z">
</path>
<path d="M15.5 15.5L20 20">
</path>
</svg>
</span>
<span title="info" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M12 11v5">
</path>
<path d="M12 7.5v.5">
</path>
</svg>
</span>
<span title="warning" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 4L2.5 20h19L12 4z">
</path>
<path d="M12 10v4">
</path>
<path d="M12 17v.5">
</path>
</svg>
</span>
<span title="error" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M9 9l6 6">
</path>
<path d="M15 9l-6 6">
</path>
</svg>
</span>
<span title="success" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M8 12.5l2.7 2.7L16 10">
</path>
</svg>
</span>
<span title="calendar" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
</span>
<span title="user" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8z">
</path>
<path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5">
</path>
</svg>
</span>
<span title="eye" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z">
</path>
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
</svg>
</span>
<span title="eye-off" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 4l16 16">
</path>
<path d="M10.6 5.6c.5-.1.9-.1 1.4-.1 6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.7 3.5">
</path>
<path d="M6.6 6.6C4 8.3 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.7 0 3.2-.5 4.4-1.2">
</path>
<path d="M9.9 9.9a3 3 0 0 0 4.2 4.2">
</path>
</svg>
</span>
<span title="mail" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M3.5 6.5h17v11h-17z">
</path>
<path d="M4 7l8 6 8-6">
</path>
</svg>
</span>
<span title="users" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>
</span>
<span title="menu" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M4 12h16">
</path>
<path d="M4 17h16">
</path>
</svg>
</span>
<span title="home" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 11l8-7 8 7">
</path>
<path d="M6 9.5V20h12V9.5">
</path>
</svg>
</span>
<span title="star" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</span>
<span title="settings" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M12 2.5v3">
</path>
<path d="M12 18.5v3">
</path>
<path d="M2.5 12h3">
</path>
<path d="M18.5 12h3">
</path>
<path d="M5.3 5.3l2.1 2.1">
</path>
<path d="M16.6 16.6l2.1 2.1">
</path>
<path d="M5.3 18.7l2.1-2.1">
</path>
<path d="M16.6 7.4l2.1-2.1">
</path>
</svg>
</span>
<span title="more" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5.5 12h.01">
</path>
<path d="M12 12h.01">
</path>
<path d="M18.5 12h.01">
</path>
</svg>
</span>
<span title="relay" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--brand-ink)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 18.5A6.5 6.5 0 0 1 7.5 8">
</path>
<path d="M5 6.5h4v4">
</path>
<path d="M15 5.5A6.5 6.5 0 0 1 16.5 16">
</path>
<path d="M19 17.5h-4v-4">
</path>
</svg>
</span>
<span title="trash" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M9 7V4h6v3">
</path>
<path d="M6 7l1 13h10l1-13">
</path>
</svg>
</span>
<span title="edit" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 20h4L19 9l-4-4L4 16v4z">
</path>
<path d="M13.5 6.5l4 4">
</path>
</svg>
</span>
<span title="bell" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z">
</path>
<path d="M10 20.5h4">
</path>
</svg>
</span>
<span title="logout" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M14 4h5v16h-5">
</path>
<path d="M10 8l-4 4 4 4">
</path>
<path d="M6 12h10">
</path>
</svg>
</span>
<span title="upload" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 16V4">
</path>
<path d="M7 9l5-5 5 5">
</path>
<path d="M4 17v3h16v-3">
</path>
</svg>
</span>
<span title="filter" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 5h16l-6 7.5V19l-4-2v-4.5z">
</path>
</svg>
</span>
<span title="sun" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z">
</path>
<path d="M12 2v2">
</path>
<path d="M12 20v2">
</path>
<path d="M2 12h2">
</path>
<path d="M20 12h2">
</path>
</svg>
</span>
<span title="child" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M7 21v-5l-2-3 4-2h6l4 2-2 3v5">
</path>
</svg>
</span>
<span title="plan" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M8 4h8v3H8z">
</path>
<path d="M6 5.5H5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1h-1">
</path>
<path d="M8 12l2 2 4-4">
</path>
<path d="M8 17h8">
</path>
</svg>
</span>
<span title="school" style="display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--background-neutral);color:var(--text-primary)">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M3 9l9-5 9 5-9 5z">
</path>
<path d="M7 11.5V16c1.5 1.5 3 2 5 2s3.5-.5 5-2v-4.5">
</path>
<path d="M21 9v5">
</path>
</svg>
</span>
</div>
```

## Button · Átomo

The main action control: contained, outlined, text or soft, in three sizes. One contained `primary` button per view: it is the action with the verb ("Pedir cuidador", "Guardar"). Everything else is outlined, soft or text.

```html
<div class="rl-demo rl-demo--col">
<div class="rl-demo__row">
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary">
<span>Pedir cuidador</span>
</button>
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-inherit">
<span>Ver el día</span>
</button>
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-secondary">
<span>Vacaciones</span>
</button>
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-error">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M9 7V4h6v3">
</path>
<path d="M6 7l1 13h10l1-13">
</path>
</svg>
<span>Borrar</span>
</button>
</div>
<div class="rl-demo__row">
<button type="button" class="rl-btn rl-btn--outlined rl-btn--medium rl-c-primary">
<span>Pedir cuidador</span>
</button>
<button type="button" class="rl-btn rl-btn--outlined rl-btn--medium rl-c-inherit">
<span>Ver el día</span>
</button>
<button type="button" class="rl-btn rl-btn--outlined rl-btn--medium rl-c-secondary">
<span>Vacaciones</span>
</button>
<button type="button" class="rl-btn rl-btn--outlined rl-btn--medium rl-c-error">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M9 7V4h6v3">
</path>
<path d="M6 7l1 13h10l1-13">
</path>
</svg>
<span>Borrar</span>
</button>
</div>
<div class="rl-demo__row">
<button type="button" class="rl-btn rl-btn--soft rl-btn--medium rl-c-primary">
<span>Pedir cuidador</span>
</button>
<button type="button" class="rl-btn rl-btn--soft rl-btn--medium rl-c-inherit">
<span>Ver el día</span>
</button>
<button type="button" class="rl-btn rl-btn--soft rl-btn--medium rl-c-secondary">
<span>Vacaciones</span>
</button>
<button type="button" class="rl-btn rl-btn--soft rl-btn--medium rl-c-error">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M9 7V4h6v3">
</path>
<path d="M6 7l1 13h10l1-13">
</path>
</svg>
<span>Borrar</span>
</button>
</div>
<div class="rl-demo__row">
<button type="button" class="rl-btn rl-btn--text rl-btn--medium rl-c-primary">
<span>Pedir cuidador</span>
</button>
<button type="button" class="rl-btn rl-btn--text rl-btn--medium rl-c-inherit">
<span>Ver el día</span>
</button>
<button type="button" class="rl-btn rl-btn--text rl-btn--medium rl-c-secondary">
<span>Vacaciones</span>
</button>
<button type="button" class="rl-btn rl-btn--text rl-btn--medium rl-c-error">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M9 7V4h6v3">
</path>
<path d="M6 7l1 13h10l1-13">
</path>
</svg>
<span>Borrar</span>
</button>
</div>
<div class="rl-demo__row">
<button type="button" class="rl-btn rl-btn--contained rl-btn--small rl-c-primary">
<span>Small</span>
</button>
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary">
<span>Medium</span>
</button>
<button type="button" class="rl-btn rl-btn--contained rl-btn--large rl-c-primary">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 5v14">
</path>
<path d="M5 12h14">
</path>
</svg>
<span>Añadir vacaciones</span>
</button>
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary" disabled="" aria-busy="true">
<span class="rl-spinner" style="width:18px;height:18px" aria-hidden="true">
</span>
<span>Guardando</span>
</button>
<button type="button" disabled="" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary">
<span>Desactivado</span>
</button>
</div>
</div>
```

## IconButton · Átomo

An icon-only action with a required accessible label. For secondary actions in bars, cards and rows. Always pass `label`: it becomes the `aria-label` and tooltip.

```html
<div class="rl-demo">
<button type="button" aria-label="Menú" title="Menú" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M4 12h16">
</path>
<path d="M4 17h16">
</path>
</svg>
</button>
<button type="button" aria-label="Avisos" title="Avisos" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z">
</path>
<path d="M10 20.5h4">
</path>
</svg>
</button>
<button type="button" aria-label="Editar" title="Editar" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-primary">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 20h4L19 9l-4-4L4 16v4z">
</path>
<path d="M13.5 6.5l4 4">
</path>
</svg>
</button>
<button type="button" aria-label="Cambiar turno" title="Cambiar turno" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--soft rl-c-primary">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 18.5A6.5 6.5 0 0 1 7.5 8">
</path>
<path d="M5 6.5h4v4">
</path>
<path d="M15 5.5A6.5 6.5 0 0 1 16.5 16">
</path>
<path d="M19 17.5h-4v-4">
</path>
</svg>
</button>
<button type="button" aria-label="Añadir" title="Añadir" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--contained rl-c-primary">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 5v14">
</path>
<path d="M5 12h14">
</path>
</svg>
</button>
<button type="button" aria-label="Borrar" title="Borrar" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-error">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M9 7V4h6v3">
</path>
<path d="M6 7l1 13h10l1-13">
</path>
</svg>
</button>
<button type="button" aria-label="Ajustes" title="Ajustes" class="rl-iconbtn rl-iconbtn--small rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M12 2.5v3">
</path>
<path d="M12 18.5v3">
</path>
<path d="M2.5 12h3">
</path>
<path d="M18.5 12h3">
</path>
<path d="M5.3 5.3l2.1 2.1">
</path>
<path d="M16.6 16.6l2.1 2.1">
</path>
<path d="M5.3 18.7l2.1-2.1">
</path>
<path d="M16.6 7.4l2.1-2.1">
</path>
</svg>
</button>
<button type="button" aria-label="Ajustes" title="Ajustes" class="rl-iconbtn rl-iconbtn--large rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M12 2.5v3">
</path>
<path d="M12 18.5v3">
</path>
<path d="M2.5 12h3">
</path>
<path d="M18.5 12h3">
</path>
<path d="M5.3 5.3l2.1 2.1">
</path>
<path d="M16.6 16.6l2.1 2.1">
</path>
<path d="M5.3 18.7l2.1-2.1">
</path>
<path d="M16.6 7.4l2.1-2.1">
</path>
</svg>
</button>
<button type="button" disabled="" aria-label="Más" title="Más" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5.5 12h.01">
</path>
<path d="M12 12h.01">
</path>
<path d="M18.5 12h.01">
</path>
</svg>
</button>
</div>
```

## Fab · Átomo

The floating action button for the one creation action on a screen. One per screen, bottom right above the safe area: the creation action ("Añadir").

```html
<div class="rl-demo">
<button type="button" aria-label="Añadir" class="rl-fab rl-fab--large rl-fab--circular rl-c-primary">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 5v14">
</path>
<path d="M5 12h14">
</path>
</svg>
</button>
<button type="button" class="rl-fab rl-fab--large rl-fab--extended rl-fab--ext rl-c-primary">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 5v14">
</path>
<path d="M5 12h14">
</path>
</svg>
<span>Añadir día</span>
</button>
<button type="button" aria-label="Cambiar" class="rl-fab rl-fab--large rl-fab--soft rl-c-primary">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 18.5A6.5 6.5 0 0 1 7.5 8">
</path>
<path d="M5 6.5h4v4">
</path>
<path d="M15 5.5A6.5 6.5 0 0 1 16.5 16">
</path>
<path d="M19 17.5h-4v-4">
</path>
</svg>
</button>
<button type="button" aria-label="Hoy" class="rl-fab rl-fab--medium rl-fab--outlined rl-c-primary">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
</button>
<button type="button" aria-label="Añadir" class="rl-fab rl-fab--small rl-fab--circular rl-c-inherit">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 5v14">
</path>
<path d="M5 12h14">
</path>
</svg>
</button>
</div>
```

## Label · Átomo

A 24px status tag: one or two words of state beside a name. Height 24, radius 6, padding 6, gap 6, 12/20 bold. Status, never decoration.

```html
<div class="rl-demo rl-demo--col">
<div class="rl-demo__row">
<span class="rl-label rl-label--soft rl-c-primary">Pendiente</span>
<span class="rl-label rl-label--soft rl-c-error">
<svg class="rl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 4L2.5 20h19L12 4z">
</path>
<path d="M12 10v4">
</path>
<path d="M12 17v.5">
</path>
</svg>Sin cubrir</span>
<span class="rl-label rl-label--soft rl-c-success">Cubierto</span>
<span class="rl-label rl-label--soft rl-c-secondary">Tú</span>
<span class="rl-label rl-label--soft rl-c-warning">Festivo</span>
<span class="rl-label rl-label--soft rl-c-default">12</span>
</div>
<div class="rl-demo__row">
<span class="rl-label rl-label--filled rl-c-primary">Pendiente</span>
<span class="rl-label rl-label--filled rl-c-error">
<svg class="rl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 4L2.5 20h19L12 4z">
</path>
<path d="M12 10v4">
</path>
<path d="M12 17v.5">
</path>
</svg>Sin cubrir</span>
<span class="rl-label rl-label--filled rl-c-success">Cubierto</span>
<span class="rl-label rl-label--filled rl-c-secondary">Tú</span>
<span class="rl-label rl-label--filled rl-c-warning">Festivo</span>
<span class="rl-label rl-label--filled rl-c-default">12</span>
</div>
<div class="rl-demo__row">
<span class="rl-label rl-label--outlined rl-c-primary">Pendiente</span>
<span class="rl-label rl-label--outlined rl-c-error">
<svg class="rl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 4L2.5 20h19L12 4z">
</path>
<path d="M12 10v4">
</path>
<path d="M12 17v.5">
</path>
</svg>Sin cubrir</span>
<span class="rl-label rl-label--outlined rl-c-success">Cubierto</span>
<span class="rl-label rl-label--outlined rl-c-secondary">Tú</span>
<span class="rl-label rl-label--outlined rl-c-warning">Festivo</span>
<span class="rl-label rl-label--outlined rl-c-default">12</span>
</div>
<div class="rl-demo__row">
<span class="rl-label rl-label--inverted rl-c-primary">Pendiente</span>
<span class="rl-label rl-label--inverted rl-c-error">
<svg class="rl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 4L2.5 20h19L12 4z">
</path>
<path d="M12 10v4">
</path>
<path d="M12 17v.5">
</path>
</svg>Sin cubrir</span>
<span class="rl-label rl-label--inverted rl-c-success">Cubierto</span>
<span class="rl-label rl-label--inverted rl-c-secondary">Tú</span>
<span class="rl-label rl-label--inverted rl-c-warning">Festivo</span>
<span class="rl-label rl-label--inverted rl-c-default">12</span>
</div>
</div>
```

## Chip · Átomo

A compact choice, filter or entity: filled, outlined or soft pill. Use for filters ("Excedencia"), selected people, and removable values.

```html
<div class="rl-demo rl-demo--col">
<div class="rl-demo__row">
<button type="button" aria-pressed="true" class="rl-chip rl-chip--outlined rl-chip--medium rl-c-default is-selected is-clickable">
<svg class="rl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
<span class="rl-chip__label">Vacaciones</span>
</button>
<button type="button" aria-pressed="false" class="rl-chip rl-chip--outlined rl-chip--medium rl-c-default is-clickable">
<span class="rl-chip__label">Excedencia</span>
</button>
<button type="button" aria-pressed="false" class="rl-chip rl-chip--outlined rl-chip--medium rl-c-default is-clickable">
<span class="rl-chip__label">Festivo local</span>
</button>
<button type="button" aria-pressed="false" class="rl-chip rl-chip--outlined rl-chip--medium rl-c-default is-clickable">
<span class="rl-chip__label">Cuidador</span>
</button>
</div>
<div class="rl-demo__row">
<span class="rl-chip rl-chip--filled rl-chip--medium rl-c-default">
<span class="rl-avatar rl-avatar--circular rl-p-me" style="width:24px;height:24px;font-size:10px" role="img" aria-label="Ana">A</span>
<span class="rl-chip__label">Ana</span>
<span role="button" tabindex="0" aria-label="Quitar Ana" class="rl-chip__del">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 6l12 12">
</path>
<path d="M18 6L6 18">
</path>
</svg>
</span>
</span>
<span class="rl-chip rl-chip--outlined rl-chip--medium rl-c-default">
<span class="rl-avatar rl-avatar--circular rl-p-partner" style="width:24px;height:24px;font-size:10px" role="img" aria-label="Pablo">P</span>
<span class="rl-chip__label">Pablo</span>
<span role="button" tabindex="0" aria-label="Quitar Pablo" class="rl-chip__del">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 6l12 12">
</path>
<path d="M18 6L6 18">
</path>
</svg>
</span>
</span>
<span class="rl-chip rl-chip--soft rl-chip--medium rl-c-secondary-d">
<span class="rl-chip__label">Abuela Carmen</span>
</span>
<span class="rl-chip rl-chip--soft rl-chip--small rl-c-error">
<svg class="rl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 4L2.5 20h19L12 4z">
</path>
<path d="M12 10v4">
</path>
<path d="M12 17v.5">
</path>
</svg>
<span class="rl-chip__label">Sin cubrir</span>
</span>
<span class="rl-chip rl-chip--filled rl-chip--medium rl-c-primary">
<span class="rl-chip__label">Primary</span>
</span>
<span class="rl-chip rl-chip--filled rl-chip--medium rl-c-default">
<span class="rl-chip__label">Default</span>
</span>
</div>
</div>
```

## Badge · Átomo

A 20px count or dot pinned to the corner of an icon or avatar. Relevo badge: a 20px circle, number centred, tabular figures, 2px ring in `background-paper`.

```html
<div class="rl-demo" style="gap:32px">
<span class="rl-badge">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z">
</path>
<path d="M10 20.5h4">
</path>
</svg>
<span class="rl-badge__dot rl-c-primary" aria-label="3 avisos">3</span>
</span>
<span class="rl-badge">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
<span class="rl-badge__dot rl-c-error" aria-label="120 sin cubrir">99+</span>
</span>
<span class="rl-badge">
<span class="rl-avatar rl-avatar--circular rl-p-me" style="width:36px;height:36px;font-size:14px" role="img" aria-label="Ana López">AL</span>
<span class="rl-badge__dot rl-badge__dot--dot rl-c-success" aria-label="En línea">
</span>
</span>
<span class="rl-badge">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>
<span class="rl-badge__dot rl-c-secondary">2</span>
</span>
</div>
```

## Avatar · Átomo

A person: photo or initials on their Relevo person colour. Each person keeps one colour everywhere: `me` teal for "tú", `partner` coral, `person3` sage, `person4` sand, `kid1`–`kid3` for the children. Text on them is `on-person` (dark) except `me` in light.

```html
<div class="rl-demo">
<span class="rl-avatar rl-avatar--circular rl-p-me" style="width:40px;height:40px;font-size:16px" role="img" aria-label="Ana López">AL</span>
<span class="rl-avatar rl-avatar--circular rl-p-partner" style="width:40px;height:40px;font-size:16px" role="img" aria-label="Pablo Ruiz">PR</span>
<span class="rl-avatar rl-avatar--circular rl-p-person3" style="width:40px;height:40px;font-size:16px" role="img" aria-label="Carmen">C</span>
<span class="rl-avatar rl-avatar--circular rl-p-person4" style="width:40px;height:40px;font-size:16px" role="img" aria-label="Luis">L</span>
<span class="rl-avatar rl-avatar--rounded rl-p-kid1" style="width:40px;height:40px;font-size:16px" role="img" aria-label="Lía">L</span>
<span class="rl-avatar rl-avatar--rounded rl-p-kid2" style="width:40px;height:40px;font-size:16px" role="img" aria-label="Teo">T</span>
<span class="rl-avatar rl-avatar--rounded rl-p-kid3" style="width:40px;height:40px;font-size:16px" role="img" aria-label="Mar">M</span>
<span class="rl-avatar rl-avatar--circular rl-p-brand" style="width:56px;height:56px;font-size:22px" role="img" aria-label="Relevo">R</span>
<span class="rl-avatar rl-avatar--circular rl-p-default" style="width:28px;height:28px;font-size:11px" role="img" aria-label="Sin cuenta">SC</span>
</div>
```

## Checkbox · Átomo

A native checkbox with an 18px box in the brand colour. For independent yes/no choices and multi-select lists. Checked fill is the colour's main (`brand` by default), unchecked border is `components-textfield-outline` (3:1).

```html
<div class="rl-demo">
<label class="rl-choice rl-choice--checkbox rl-c-primary" for="…">
<span class="rl-choice__control">
<input type="checkbox" checked=""/>
<span class="rl-choice__box" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
</span>
<span class="rl-choice__label">Lunes</span>
</label>
<label class="rl-choice rl-choice--checkbox rl-c-primary" for="…">
<span class="rl-choice__control">
<input type="checkbox"/>
<span class="rl-choice__box" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
</span>
<span class="rl-choice__label">Martes</span>
</label>
<label class="rl-choice rl-choice--checkbox rl-c-primary" for="…">
<span class="rl-choice__control">
<input type="checkbox"/>
<span class="rl-choice__box" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12h14">
</path>
</svg>
</span>
</span>
<span class="rl-choice__label">Toda la semana</span>
</label>
<label class="rl-choice rl-choice--checkbox rl-c-secondary" for="…">
<span class="rl-choice__control">
<input type="checkbox" checked=""/>
<span class="rl-choice__box" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
</span>
<span class="rl-choice__label">Teal</span>
</label>
<label class="rl-choice rl-choice--checkbox rl-c-primary is-disabled" for="…">
<span class="rl-choice__control">
<input type="checkbox" disabled=""/>
<span class="rl-choice__box" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
</span>
<span class="rl-choice__label">Desactivado</span>
</label>
<label class="rl-choice rl-choice--checkbox rl-c-primary rl-choice--small" for="…">
<span class="rl-choice__control">
<input type="checkbox" checked=""/>
<span class="rl-choice__box" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
</span>
<span class="rl-choice__label">Small</span>
</label>
</div>
```

## Radio · Átomo

A native radio for one choice among a few, always in a named group. Wrap related radios in a `fieldset` with a `legend`, all sharing one `name`. Use for two to five options; more goes in a Select.

```html
<fieldset class="rl-demo" style="border:0;margin:0">
<legend class="rl-demo__cap" style="padding:0">¿Quién recoge?</legend>
<label class="rl-choice rl-choice--radio rl-c-primary" for="…">
<span class="rl-choice__control">
<input type="radio" name="q" checked=""/>
<span class="rl-choice__box" aria-hidden="true">
</span>
</span>
<span class="rl-choice__label">Tú</span>
</label>
<label class="rl-choice rl-choice--radio rl-c-primary" for="…">
<span class="rl-choice__control">
<input type="radio" name="q"/>
<span class="rl-choice__box" aria-hidden="true">
</span>
</span>
<span class="rl-choice__label">La pareja</span>
</label>
<label class="rl-choice rl-choice--radio rl-c-primary" for="…">
<span class="rl-choice__control">
<input type="radio" name="q"/>
<span class="rl-choice__box" aria-hidden="true">
</span>
</span>
<span class="rl-choice__label">Abuelos</span>
</label>
<label class="rl-choice rl-choice--radio rl-c-secondary" for="…">
<span class="rl-choice__control">
<input type="radio" name="q2" checked=""/>
<span class="rl-choice__box" aria-hidden="true">
</span>
</span>
<span class="rl-choice__label">Teal</span>
</label>
<label class="rl-choice rl-choice--radio rl-c-primary is-disabled" for="…">
<span class="rl-choice__control">
<input type="radio" name="q3" disabled=""/>
<span class="rl-choice__box" aria-hidden="true">
</span>
</span>
<span class="rl-choice__label">Desactivado</span>
</label>
</fieldset>
```

## Switch · Átomo

An on/off setting that applies at once (track 33 × 20). For settings that take effect immediately ("Avisarme el día antes"). If the change needs a Save, use a Checkbox.

```html
<div class="rl-demo">
<label class="rl-switch rl-c-primary" for="…">
<input type="checkbox" role="switch" checked=""/>
<span class="rl-switch__track" aria-hidden="true">
<span class="rl-switch__thumb">
</span>
</span>
<span>Avisarme el día antes</span>
</label>
<label class="rl-switch rl-c-primary" for="…">
<input type="checkbox" role="switch"/>
<span class="rl-switch__track" aria-hidden="true">
<span class="rl-switch__thumb">
</span>
</span>
<span>Festivos locales</span>
</label>
<label class="rl-switch rl-c-secondary" for="…">
<input type="checkbox" role="switch" checked=""/>
<span class="rl-switch__track" aria-hidden="true">
<span class="rl-switch__thumb">
</span>
</span>
<span>Teal</span>
</label>
<label class="rl-switch rl-c-primary is-disabled" for="…">
<input type="checkbox" role="switch" disabled=""/>
<span class="rl-switch__track" aria-hidden="true">
<span class="rl-switch__thumb">
</span>
</span>
<span>Desactivado</span>
</label>
</div>
```

## TextField · Átomo

A labelled text input: outlined or filled, 56 or 40 high, with help and error text. The label sits above the field (`input-label` 12/12 semibold) so it never collides with the value. Outlined border is `components-textfield-outline` (3:1); focus turns it `brand`.

```html
<div class="rl-demo" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));align-items:start">
<div class="rl-field rl-field--outlined rl-field--medium rl-field--full">
<label class="rl-field__label" for="…">Nombre</label>
<div class="rl-field__box">
<input class="rl-field__input" value="Ana López"/>
</div>
</div>
<div class="rl-field rl-field--outlined rl-field--medium rl-field--full">
<label class="rl-field__label" for="…">Correo</label>
<div class="rl-field__box">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8z">
</path>
<path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5">
</path>
</svg>
<input aria-describedby="…" class="rl-field__input" placeholder="ana@ejemplo.com"/>
</div>
<p class="rl-field__help">Te avisaremos aquí.</p>
</div>
<div class="rl-field rl-field--outlined rl-field--medium is-error rl-field--full">
<label class="rl-field__label" for="…">Fecha</label>
<div class="rl-field__box">
<input aria-invalid="true" aria-describedby="…" class="rl-field__input" value="31/02"/>
</div>
<p class="rl-field__help">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M9 9l6 6">
</path>
<path d="M15 9l-6 6">
</path>
</svg>Escribe una fecha como 24/12.</p>
</div>
<div class="rl-field rl-field--filled rl-field--small rl-field--full">
<label class="rl-field__label" for="…">Nota</label>
<div class="rl-field__box">
<input class="rl-field__input" placeholder="Opcional"/>
</div>
</div>
<div class="rl-field rl-field--outlined rl-field--medium is-disabled rl-field--full">
<label class="rl-field__label" for="…">Desactivado</label>
<div class="rl-field__box">
<input class="rl-field__input" disabled="" value="No editable"/>
</div>
</div>
<div class="rl-field rl-field--outlined rl-field--medium rl-field--full">
<label class="rl-field__label" for="…">Comentario</label>
<div class="rl-field__box">
<textarea rows="2" style="--rows:2" class="rl-field__input" placeholder="¿Algo que deba saber el cuidador?">
</textarea>
</div>
</div>
</div>
```

## Select · Átomo

A native select styled as a field, for one choice among many. Same anatomy as TextField. Native `select` keeps the phone's own picker.

```html
<div class="rl-demo" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));align-items:start">
<div class="rl-field rl-field--outlined rl-field--medium rl-field--full">
<label class="rl-field__label" for="…">Quién cubre</label>
<div class="rl-field__box">
<select class="rl-field__input rl-field__select">
<option value="ana" selected="">Ana (tú)</option>
<option value="pablo">Pablo</option>
<option value="carmen">Abuela Carmen</option>
</select>
<svg class="rl-icon rl-field__chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 9l6 6 6-6">
</path>
</svg>
</div>
</div>
<div class="rl-field rl-field--filled rl-field--medium rl-field--full">
<label class="rl-field__label" for="…">Comunidad</label>
<div class="rl-field__box">
<select class="rl-field__input rl-field__select">
<option value="" disabled="" selected="">Elige una</option>
<option value="Madrid">Madrid</option>
<option value="Cataluña">Cataluña</option>
<option value="Andalucía">Andalucía</option>
</select>
<svg class="rl-icon rl-field__chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 9l6 6 6-6">
</path>
</svg>
</div>
</div>
</div>
```

## Slider · Átomo

A range input for a value on a continuous scale. For quantities a person tunes by feel (days, hours). Show the value in the head.

```html
<div class="rl-demo" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
<div class="rl-slider rl-c-primary">
<div class="rl-slider__head">
<label for="…">Días de vacaciones</label>
<output for="…">28 de 60</output>
</div>
<input type="range" min="0" max="60" style="--pct:46.666666666666664%" value="28"/>
</div>
<div class="rl-slider rl-c-secondary">
<div class="rl-slider__head">
<label for="…">Horas</label>
<output for="…">5</output>
</div>
<input type="range" min="0" max="12" style="--pct:41.66666666666667%" value="5"/>
</div>
</div>
```

## Rating · Átomo

A five-star score in the warning yellow, interactive or read-only. For rating a carer or a day. Read-only ratings announce "N de 5".

```html
<div class="rl-demo">
<div class="rl-rating" role="group" aria-label="Valora a la cuidadora">
<button type="button" class="rl-rating__star is-on" aria-label="1 estrella" aria-pressed="false">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</button>
<button type="button" class="rl-rating__star is-on" aria-label="2 estrellas" aria-pressed="false">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</button>
<button type="button" class="rl-rating__star is-on" aria-label="3 estrellas" aria-pressed="false">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</button>
<button type="button" class="rl-rating__star is-on" aria-label="4 estrellas" aria-pressed="true">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</button>
<button type="button" class="rl-rating__star" aria-label="5 estrellas" aria-pressed="false">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</button>
</div>
<div class="rl-rating is-readonly" role="img" aria-label="Valoración: 3 de 5">
<span class="rl-rating__star is-on">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</span>
<span class="rl-rating__star is-on">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</span>
<span class="rl-rating__star is-on">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</span>
<span class="rl-rating__star">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</span>
<span class="rl-rating__star">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</span>
</div>
<div class="rl-rating" role="group" aria-label="Valoración">
<button type="button" class="rl-rating__star is-on" aria-label="1 estrella" aria-pressed="false">
<svg class="rl-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</button>
<button type="button" class="rl-rating__star is-on" aria-label="2 estrellas" aria-pressed="false">
<svg class="rl-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</button>
<button type="button" class="rl-rating__star is-on" aria-label="3 estrellas" aria-pressed="false">
<svg class="rl-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</button>
<button type="button" class="rl-rating__star is-on" aria-label="4 estrellas" aria-pressed="false">
<svg class="rl-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</button>
<button type="button" class="rl-rating__star is-on" aria-label="5 estrellas" aria-pressed="true">
<svg class="rl-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z">
</path>
</svg>
</button>
</div>
</div>
```

## Tooltip · Átomo

A short dark label on hover or focus that names an icon or adds one fact. Padding 3px 6px, `components-tooltip-bg` with white text. Never put actions or essential information in it.

```html
<div class="rl-demo" style="padding-top:40px;gap:40px">
<span class="rl-tip rl-tip--top is-open">
<button type="button" aria-describedby="…" aria-label="Cambiar turno" title="Cambiar turno" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 18.5A6.5 6.5 0 0 1 7.5 8">
</path>
<path d="M5 6.5h4v4">
</path>
<path d="M15 5.5A6.5 6.5 0 0 1 16.5 16">
</path>
<path d="M19 17.5h-4v-4">
</path>
</svg>
</button>
<span role="tooltip" class="rl-tip__bubble">Cambiar turno</span>
</span>
<span class="rl-tip rl-tip--top">
<button type="button" aria-describedby="…" class="rl-btn rl-btn--outlined rl-btn--medium rl-c-inherit">
<span>Pasa el ratón</span>
</button>
<span role="tooltip" class="rl-tip__bubble">Festivo en Madrid</span>
</span>
<span class="rl-tip rl-tip--bottom">
<button type="button" aria-describedby="…" aria-label="Información" title="Información" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M12 11v5">
</path>
<path d="M12 7.5v.5">
</path>
</svg>
</button>
<span role="tooltip" class="rl-tip__bubble">Abajo</span>
</span>
</div>
```

## LinearProgress · Átomo

A 6px bar for progress, with an optional label and percentage. Determinate when you know the share ("28 de 60 días"); indeterminate while loading.

```html
<div class="rl-demo rl-demo--col">
<div class="rl-lprog rl-c-primary">
<div class="rl-lprog__head">
<span>Vacaciones usadas</span>
<span>47%</span>
</div>
<div class="rl-lprog__track" role="progressbar" aria-label="Vacaciones usadas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="47">
<span class="rl-lprog__bar" style="width:47%">
</span>
</div>
</div>
<div class="rl-lprog rl-c-success">
<div class="rl-lprog__head">
<span>Días cubiertos</span>
<span>82%</span>
</div>
<div class="rl-lprog__track" role="progressbar" aria-label="Días cubiertos" aria-valuemin="0" aria-valuemax="100" aria-valuenow="82">
<span class="rl-lprog__bar" style="width:82%">
</span>
</div>
</div>
<div class="rl-lprog rl-c-secondary">
<div class="rl-lprog__track is-indeterminate" role="progressbar" aria-label="Cargando" aria-valuemin="0" aria-valuemax="100">
<span class="rl-lprog__bar">
</span>
</div>
</div>
</div>
```

## CircularProgress · Átomo

A ring for progress or loading. Use indeterminate for waits under a few seconds; determinate with `showValue` for a share.

```html
<div class="rl-demo">
<span class="rl-cprog is-indeterminate rl-c-primary" style="width:40px;height:40px" role="progressbar" aria-label="Cargando" aria-valuemin="0" aria-valuemax="100">
<svg viewBox="22 22 44 44" width="40" height="40">
<circle class="rl-cprog__track" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6">
</circle>
<circle class="rl-cprog__bar" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="126.92034320502763" stroke-dashoffset="88.84424024351934">
</circle>
</svg>
</span>
<span class="rl-cprog rl-c-primary" style="width:48px;height:48px" role="progressbar" aria-label="Cargando" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100">
<svg viewBox="22 22 44 44" width="48" height="48">
<circle class="rl-cprog__track" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6">
</circle>
<circle class="rl-cprog__bar" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="126.92034320502763" stroke-dashoffset="40.614509825608835">
</circle>
</svg>
<span class="rl-cprog__val">68%</span>
</span>
<span class="rl-cprog rl-c-secondary" style="width:48px;height:48px" role="progressbar" aria-label="Cargando" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100">
<svg viewBox="22 22 44 44" width="48" height="48">
<circle class="rl-cprog__track" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6">
</circle>
<circle class="rl-cprog__bar" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="126.92034320502763" stroke-dashoffset="88.84424024351934">
</circle>
</svg>
<span class="rl-cprog__val">30%</span>
</span>
<span class="rl-cprog is-indeterminate rl-c-inherit" style="width:24px;height:24px" role="progressbar" aria-label="Cargando" aria-valuemin="0" aria-valuemax="100">
<svg viewBox="22 22 44 44" width="24" height="24">
<circle class="rl-cprog__track" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6">
</circle>
<circle class="rl-cprog__bar" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="126.92034320502763" stroke-dashoffset="88.84424024351934">
</circle>
</svg>
</span>
</div>
```

## Skeleton · Átomo

A placeholder block shown while content loads. Match the shape of what is coming (text lines, an avatar circle, a rounded card). Pulses between `components-skeleton-default` and `-active`.

```html
<div class="rl-demo" style="align-items:flex-start">
<span class="rl-skel rl-skel--circular" aria-hidden="true" style="width:48px;height:48px">
</span>
<div style="flex:1;min-width:160px">
<span class="rl-skel rl-skel--text" aria-hidden="true" style="width:60%">
</span>
<span class="rl-skel rl-skel--text" aria-hidden="true">
</span>
<span class="rl-skel rl-skel--text" aria-hidden="true" style="width:80%">
</span>
</div>
<span class="rl-skel rl-skel--rounded" aria-hidden="true" style="width:160px;height:88px">
</span>
</div>
```

## Divider · Átomo

A 1px hairline in `divider`, horizontal, vertical, inset or with text. Separates groups, not every row; prefer spacing first.

```html
<div class="rl-demo rl-demo--col">
<hr class="rl-divider"/>
<div class="rl-divider rl-divider--text" role="separator">
<span>o</span>
</div>
<div class="rl-demo__row">
<span>Lunes</span>
<span class="rl-divider--v" role="separator" aria-orientation="vertical">
</span>
<span>Martes</span>
<span class="rl-divider--v" role="separator" aria-orientation="vertical">
</span>
<span>Miércoles</span>
</div>
</div>
```

## ButtonGroup · Molécula

Buttons joined into one control for closely related actions. Children are Buttons; the group passes its `variant`, `color` and `size` down.

```html
<div class="rl-demo rl-demo--col">
<div class="rl-demo__row">
<div role="group" aria-label="Exportar" class="rl-btngroup">
<button type="button" class="rl-btn rl-btn--outlined rl-btn--medium rl-c-inherit">
<span>PDF</span>
</button>
<button type="button" class="rl-btn rl-btn--outlined rl-btn--medium rl-c-inherit">
<span>Imagen</span>
</button>
<button type="button" class="rl-btn rl-btn--outlined rl-btn--medium rl-c-inherit">
<span>Calendario</span>
</button>
</div>
<div role="group" aria-label="Acciones" class="rl-btngroup">
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary">
<span>Guardar</span>
</button>
<button type="button" aria-label="Más opciones" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 9l6 6 6-6">
</path>
</svg>
<span>
</span>
</button>
</div>
</div>
<div class="rl-demo__row">
<div role="group" aria-label="Navegar" class="rl-btngroup">
<button type="button" class="rl-btn rl-btn--soft rl-btn--small rl-c-primary">
<svg class="rl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M15 6l-6 6 6 6">
</path>
</svg>
<span>Anterior</span>
</button>
<button type="button" class="rl-btn rl-btn--soft rl-btn--small rl-c-primary">
<span>Hoy</span>
</button>
<button type="button" class="rl-btn rl-btn--soft rl-btn--small rl-c-primary">
<span>Siguiente</span>
<svg class="rl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 6l6 6-6 6">
</path>
</svg>
</button>
</div>
</div>
</div>
```

## ToggleButtonGroup · Molécula

A segmented control for choosing one (or several) views or values. A bordered group with a 4px inset; the selected item takes the colour's soft fill. Use for views (Mes · Semana · Día) and small exclusive filters.

```html
<div class="rl-demo">
<div role="group" aria-label="Vista" class="rl-toggle rl-toggle--medium rl-c-primary">
<button type="button" aria-pressed="true" class="rl-toggle__btn is-on">Mes</button>
<button type="button" aria-pressed="false" class="rl-toggle__btn">Semana</button>
<button type="button" aria-pressed="false" class="rl-toggle__btn">Día</button>
</div>
<div role="group" aria-label="Personas" class="rl-toggle rl-toggle--medium rl-c-secondary">
<button type="button" aria-pressed="true" class="rl-toggle__btn is-on">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8z">
</path>
<path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5">
</path>
</svg>Tú</button>
<button type="button" aria-pressed="false" class="rl-toggle__btn">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>Pareja</button>
</div>
<div role="group" aria-label="Tema" class="rl-toggle rl-toggle--small rl-c-primary">
<button type="button" aria-pressed="true" aria-label="Claro" class="rl-toggle__btn is-on">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z">
</path>
<path d="M12 2v2">
</path>
<path d="M12 20v2">
</path>
<path d="M2 12h2">
</path>
<path d="M20 12h2">
</path>
</svg>
</button>
<button type="button" aria-pressed="false" aria-label="Agenda" class="rl-toggle__btn">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
</button>
</div>
</div>
```

## AvatarGroup · Molécula

Overlapping avatars for the people on a day or a task, with a "+N". Shows who is involved at a glance; the last slot becomes "+N" past `max`.

```html
<div class="rl-demo" style="gap:32px">
<div class="rl-avgroup" role="group" aria-label="Ana, Pablo, Carmen">
<span class="rl-avatar rl-avatar--circular rl-p-me" style="width:32px;height:32px;font-size:13px" role="img" aria-label="Ana">A</span>
<span class="rl-avatar rl-avatar--circular rl-p-partner" style="width:32px;height:32px;font-size:13px" role="img" aria-label="Pablo">P</span>
<span class="rl-avatar rl-avatar--circular rl-p-person3" style="width:32px;height:32px;font-size:13px" role="img" aria-label="Carmen">C</span>
</div>
<div class="rl-avgroup" role="group" aria-label="Ana, Pablo, Carmen, Luis, Lía, Teo">
<span class="rl-avatar rl-avatar--circular rl-p-me" style="width:32px;height:32px;font-size:13px" role="img" aria-label="Ana">A</span>
<span class="rl-avatar rl-avatar--circular rl-p-partner" style="width:32px;height:32px;font-size:13px" role="img" aria-label="Pablo">P</span>
<span class="rl-avatar rl-avatar--circular rl-p-person3" style="width:32px;height:32px;font-size:13px" role="img" aria-label="Carmen">C</span>
<span class="rl-avatar rl-avatar--circular rl-p-default" style="width:32px;height:32px;font-size:13px" role="img" aria-label="+3 más">+3</span>
</div>
</div>
```

## SearchField · Molécula

A pill text field with a search icon and a clear button. TextField + Icon + IconButton. Clears with one tap; Escape keeps native behaviour.

```html
<div class="rl-demo" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
<div class="rl-field rl-field--outlined rl-field--small rl-field--full rl-search">
<div class="rl-field__box">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z">
</path>
<path d="M15.5 15.5L20 20">
</path>
</svg>
<input class="rl-field__input" type="search" placeholder="Buscar persona" aria-label="Buscar persona" value="Carmen"/>
<button type="button" class="rl-search__clear" aria-label="Borrar búsqueda">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 6l12 12">
</path>
<path d="M18 6L6 18">
</path>
</svg>
</button>
</div>
</div>
<div class="rl-field rl-field--filled rl-field--small rl-field--full rl-search">
<div class="rl-field__box">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z">
</path>
<path d="M15.5 15.5L20 20">
</path>
</svg>
<input class="rl-field__input" type="search" placeholder="Buscar fecha" aria-label="Buscar fecha" value=""/>
</div>
</div>
</div>
```

## Alert · Molécula

An inline message with an icon, in standard (soft), filled or outlined form. For messages that belong to a section. Severity picks the icon and colour; the text still says the state, so colour is never the only signal.

```html
<div class="rl-demo rl-demo--col">
<div role="alert" class="rl-alert rl-alert--standard rl-c-error">
<span class="rl-alert__icon">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M9 9l6 6">
</path>
<path d="M15 9l-6 6">
</path>
</svg>
</span>
<div class="rl-alert__body">
<p class="rl-alert__title">3 días sin cubrir</p>
<div>Del 23 al 25 de diciembre nadie recoge a los niños.</div>
</div>
<button type="button" class="rl-btn rl-btn--text rl-btn--small rl-c-error">
<span>Pedir cuidador</span>
</button>
</div>
<div role="status" class="rl-alert rl-alert--standard rl-c-success">
<span class="rl-alert__icon">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M8 12.5l2.7 2.7L16 10">
</path>
</svg>
</span>
<div class="rl-alert__body">
<div>Pablo cubre el martes 24.</div>
</div>
<button type="button" aria-label="Cerrar" title="Cerrar" class="rl-iconbtn rl-iconbtn--small rl-iconbtn--standard rl-c-default rl-alert__close">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 6l12 12">
</path>
<path d="M18 6L6 18">
</path>
</svg>
</button>
</div>
<div role="alert" class="rl-alert rl-alert--outlined rl-c-warning">
<span class="rl-alert__icon">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 4L2.5 20h19L12 4z">
</path>
<path d="M12 10v4">
</path>
<path d="M12 17v.5">
</path>
</svg>
</span>
<div class="rl-alert__body">
<div>El 8 de diciembre es festivo en Madrid.</div>
</div>
</div>
<div role="status" class="rl-alert rl-alert--filled rl-c-info">
<span class="rl-alert__icon">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M12 11v5">
</path>
<path d="M12 7.5v.5">
</path>
</svg>
</span>
<div class="rl-alert__body">
<div>Has usado 28 de 60 días de vacaciones.</div>
</div>
</div>
</div>
```

## Snackbar · Molécula

A confirmation bar at the bottom of the screen, with one action (usually Deshacer). Relevo rule: every change confirms with a full sentence and "Deshacer". Inverted bar (`global-inherit-bg`) that slides up; it hides itself after 6 s (`autoHideDuration`, `null` to keep it), one action at most. Errors are announced at once (`role=alert`), everything else politely. Above a BottomNav, set `--rl-snack-offset` to the nav's height plus its gap.

```html
<div class="rl-demo rl-demo--col rl-demo--narrow" style="gap:16px">
<div class="rl-demo__glassbg">
<div class="rl-demo__under">
<article class="rl-card rl-card--outlined">
<header class="rl-card__head">
<div class="rl-card__titles">
<h3 class="rl-card__title">Diciembre</h3>
<p class="rl-card__sub">3 días sin cubrir</p>
</div>
</header>
</article>
</div>
<div class="rl-demo__over">
<div role="status" aria-live="polite" class="rl-snack rl-snack--inline">
<span class="rl-snack__msg">Marcado como vacaciones: 3 días, del 23 al 25.</span>
<span class="rl-snack__action">
<button type="button" class="rl-btn rl-btn--text rl-btn--small rl-c-primary">
<span>Deshacer</span>
</button>
</span>
</div>
</div>
<nav aria-label="Secciones" class="rl-bnav is-inline">
<div class="rl-bnav__in">
<button type="button" aria-current="page" class="rl-bnav__item is-on">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
</span>
<span class="rl-bnav__label">Agenda</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M7 21v-5l-2-3 4-2h6l4 2-2 3v5">
</path>
</svg>
</span>
<span class="rl-bnav__label">Niños</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M8 4h8v3H8z">
</path>
<path d="M6 5.5H5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1h-1">
</path>
<path d="M8 12l2 2 4-4">
</path>
<path d="M8 17h8">
</path>
</svg>
</span>
<span class="rl-bnav__label">Plan</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>
</span>
<span class="rl-bnav__label">Equipo</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M12 2.5v3">
</path>
<path d="M12 18.5v3">
</path>
<path d="M2.5 12h3">
</path>
<path d="M18.5 12h3">
</path>
<path d="M5.3 5.3l2.1 2.1">
</path>
<path d="M16.6 16.6l2.1 2.1">
</path>
<path d="M5.3 18.7l2.1-2.1">
</path>
<path d="M16.6 7.4l2.1-2.1">
</path>
</svg>
</span>
<span class="rl-bnav__label">Ajustes</span>
</span>
</button>
</div>
</nav>
</div>
<div role="status" aria-live="polite" class="rl-snack rl-snack--inline rl-c-success">
<span class="rl-snack__icon">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M8 12.5l2.7 2.7L16 10">
</path>
</svg>
</span>
<span class="rl-snack__msg">Invitación enviada a Pablo.</span>
<button type="button" class="rl-snack__close" aria-label="Cerrar">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 6l12 12">
</path>
<path d="M18 6L6 18">
</path>
</svg>
</button>
</div>
<div role="alert" aria-live="assertive" class="rl-snack rl-snack--inline rl-c-error">
<span class="rl-snack__icon">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M9 9l6 6">
</path>
<path d="M15 9l-6 6">
</path>
</svg>
</span>
<span class="rl-snack__msg">No se pudo guardar. Revisa la conexión.</span>
<span class="rl-snack__action">
<button type="button" class="rl-btn rl-btn--text rl-btn--small rl-c-primary">
<span>Reintentar</span>
</button>
</span>
</div>
</div>
```

## Toast · Molécula

A short floating pill that says something happened, with no action. Use it for small confirmations nobody needs to undo: "Foto actualizada.", "Enlace copiado.". One short sentence (it may wrap to two lines on a phone; the corners stay 24px), an optional icon, no buttons. A pill in `global-inherit-bg` that rises from the bottom and hides itself after 3 s; `position="top"` shows it under the app bar instead. When the change can be undone, or needs a reply, use **Snackbar**. Errors are announced at once (`role=alert`), everything else politely. Above a BottomNav, set `--rl-toast-offset` to the nav's height plus its gap.

```html
<div class="rl-demo rl-demo--col rl-demo--narrow" style="gap:16px">
<div class="rl-demo__glassbg">
<div class="rl-demo__under">
<article class="rl-card rl-card--outlined">
<header class="rl-card__head">
<div class="rl-card__titles">
<h3 class="rl-card__title">Diciembre</h3>
<p class="rl-card__sub">3 días sin cubrir</p>
</div>
</header>
</article>
</div>
<div class="rl-demo__over">
<div role="status" aria-live="polite" class="rl-toast rl-toast--inline rl-c-success">
<span class="rl-toast__icon">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M8 12.5l2.7 2.7L16 10">
</path>
</svg>
</span>
<span class="rl-toast__msg">Foto actualizada.</span>
</div>
</div>
<nav aria-label="Secciones" class="rl-bnav is-inline">
<div class="rl-bnav__in">
<button type="button" aria-current="page" class="rl-bnav__item is-on">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
</span>
<span class="rl-bnav__label">Agenda</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M7 21v-5l-2-3 4-2h6l4 2-2 3v5">
</path>
</svg>
</span>
<span class="rl-bnav__label">Niños</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M8 4h8v3H8z">
</path>
<path d="M6 5.5H5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1h-1">
</path>
<path d="M8 12l2 2 4-4">
</path>
<path d="M8 17h8">
</path>
</svg>
</span>
<span class="rl-bnav__label">Plan</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>
</span>
<span class="rl-bnav__label">Equipo</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M12 2.5v3">
</path>
<path d="M12 18.5v3">
</path>
<path d="M2.5 12h3">
</path>
<path d="M18.5 12h3">
</path>
<path d="M5.3 5.3l2.1 2.1">
</path>
<path d="M16.6 16.6l2.1 2.1">
</path>
<path d="M5.3 18.7l2.1-2.1">
</path>
<path d="M16.6 7.4l2.1-2.1">
</path>
</svg>
</span>
<span class="rl-bnav__label">Ajustes</span>
</span>
</button>
</div>
</nav>
</div>
<div class="rl-demo__over" style="padding:0">
<div role="status" aria-live="polite" class="rl-toast rl-toast--inline">
<span class="rl-toast__msg">Enlace copiado.</span>
</div>
<div role="status" aria-live="polite" class="rl-toast rl-toast--inline">
<span class="rl-toast__icon">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
</span>
<span class="rl-toast__msg">Ya estás en diciembre.</span>
</div>
<div role="alert" aria-live="assertive" class="rl-toast rl-toast--inline rl-c-error">
<span class="rl-toast__icon">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M9 9l6 6">
</path>
<path d="M15 9l-6 6">
</path>
</svg>
</span>
<span class="rl-toast__msg">Sin conexión.</span>
</div>
<div role="status" aria-live="polite" class="rl-toast rl-toast--inline rl-c-success">
<span class="rl-toast__icon">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z">
</path>
<path d="M8 12.5l2.7 2.7L16 10">
</path>
</svg>
</span>
<span class="rl-toast__msg">Petición creada. Toca el botón de WhatsApp para pedírselo a la abuela Carmen.</span>
</div>
</div>
</div>
```

## Tabs · Molécula

Tabs with an optional count pill; the active one is underlined in `brand`. Relevo's summary uses three tabs with their figures: Vacaciones "28 de 60", Sin cole "47" (alert), Derechos. Arrow keys move between tabs.

```html
<div class="rl-demo rl-demo--col">
<div class="rl-tabs">
<div role="tablist" aria-label="Resumen" class="rl-tabs__list">
<button role="tab" type="button" aria-selected="true" aria-controls="…" tabindex="0" class="rl-tab is-on">
<span>Vacaciones</span>
<span class="rl-tab__count">28 de 60</span>
</button>
<button role="tab" type="button" aria-selected="false" aria-controls="…" tabindex="-1" class="rl-tab">
<span>Sin cole</span>
<span class="rl-tab__count is-alert">47</span>
</button>
<button role="tab" type="button" aria-selected="false" aria-controls="…" tabindex="-1" class="rl-tab">
<span>Derechos</span>
</button>
</div>
<div role="tabpanel" aria-labelledby="…" class="rl-tabs__panel" tabindex="0">Has usado 28 de tus 60 días. Te quedan 32.</div>
</div>
</div>
```

## Breadcrumbs · Molécula

The path to the current page, last item not a link. For desktop pages two or more levels deep. On phones use the app bar's back button instead.

```html
<div class="rl-demo">
<nav aria-label="Ruta" class="rl-crumbs">
<ol>
<li>
<a href="#">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 11l8-7 8 7">
</path>
<path d="M6 9.5V20h12V9.5">
</path>
</svg>Inicio</a>
<span class="rl-crumbs__sep" aria-hidden="true">
<svg class="rl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 6l6 6-6 6">
</path>
</svg>
</span>
</li>
<li>
<a href="#">Familia</a>
<span class="rl-crumbs__sep" aria-hidden="true">
<svg class="rl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 6l6 6-6 6">
</path>
</svg>
</span>
</li>
<li>
<span aria-current="page">Abuela Carmen</span>
</li>
</ol>
</nav>
</div>
```

## Pagination · Molécula

The calendar's month stepper: ‹ Diciembre 2026 ›, a year stepper, or onboarding dots. Relevo pages by time, not by page number. The month stepper heads every calendar: two 48px round outlined buttons around the month in bold and the year in `text-secondary`; the optional ☰ opens the calendar menu (month, year, list). Buttons dim to 35 % at the edges of the plan (`min`/`max`). The title is announced politely when it changes.

```html
<div class="rl-demo rl-demo--col rl-demo--narrow" style="gap:24px">
<div class="rl-mpag has-menu">
<h2 class="rl-sr" aria-live="polite">Diciembre 2026</h2>
<button type="button" class="rl-mpag__btn rl-mpag__menu" aria-label="Vista del calendario" aria-haspopup="menu">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M4 12h16">
</path>
<path d="M4 17h16">
</path>
</svg>
</button>
<button type="button" class="rl-mpag__btn" aria-label="Mes anterior">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M15 6l-6 6 6 6">
</path>
</svg>
</button>
<div class="rl-mpag__title" aria-hidden="true">
<span>Diciembre</span> <small>2026</small>
</div>
<button type="button" class="rl-mpag__btn" aria-label="Mes siguiente">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 6l6 6-6 6">
</path>
</svg>
</button>
</div>
<div class="rl-mpag">
<h2 class="rl-sr" aria-live="polite">Enero 2026</h2>
<button type="button" class="rl-mpag__btn" aria-label="Mes anterior" disabled="">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M15 6l-6 6 6 6">
</path>
</svg>
</button>
<div class="rl-mpag__title" aria-hidden="true">
<span>Enero</span> <small>2026</small>
</div>
<button type="button" class="rl-mpag__btn" aria-label="Mes siguiente">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 6l6 6-6 6">
</path>
</svg>
</button>
</div>
<div class="rl-mpag">
<h2 class="rl-sr" aria-live="polite">2026</h2>
<button type="button" class="rl-mpag__btn" aria-label="Año anterior, 2025">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M15 6l-6 6 6 6">
</path>
</svg>
</button>
<div class="rl-mpag__title" aria-hidden="true">
<span>2026</span>
</div>
<button type="button" class="rl-mpag__btn" aria-label="Año siguiente, 2027">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 6l6 6-6 6">
</path>
</svg>
</button>
</div>
<div class="rl-dots" role="group" aria-label="Pasos">
<button type="button" class="rl-dots__dot" aria-label="Paso 1 de 4">
</button>
<button type="button" class="rl-dots__dot is-on" aria-label="Paso 2 de 4" aria-current="step">
</button>
<button type="button" class="rl-dots__dot" aria-label="Paso 3 de 4">
</button>
<button type="button" class="rl-dots__dot" aria-label="Paso 4 de 4">
</button>
</div>
</div>
```

## Stepper · Molécula

Numbered steps for a short guided flow (onboarding, inviting the family). Done and active steps take `brand`; a done step shows a check.

```html
<div class="rl-demo rl-demo--col">
<ol class="rl-stepper" aria-label="Progreso">
<li class="rl-step is-done">
<span class="rl-step__dot" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
<span class="rl-step__text">
<span class="rl-step__label">Tu familia</span>
</span>
<span class="rl-step__line" aria-hidden="true">
</span>
</li>
<li class="rl-step is-active" aria-current="step">
<span class="rl-step__dot" aria-hidden="true">2</span>
<span class="rl-step__text">
<span class="rl-step__label">Calendario escolar</span>
<span class="rl-step__opt">Desde imagen o PDF</span>
</span>
<span class="rl-step__line" aria-hidden="true">
</span>
</li>
<li class="rl-step is-todo">
<span class="rl-step__dot" aria-hidden="true">3</span>
<span class="rl-step__text">
<span class="rl-step__label">Invitar</span>
</span>
</li>
</ol>
<ol class="rl-stepper rl-stepper--v" aria-label="Progreso">
<li class="rl-step is-done">
<span class="rl-step__dot" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
<span class="rl-step__text">
<span class="rl-step__label">Elige los días</span>
</span>
<span class="rl-step__line" aria-hidden="true">
</span>
</li>
<li class="rl-step is-done">
<span class="rl-step__dot" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
<span class="rl-step__text">
<span class="rl-step__label">Quién cubre</span>
</span>
<span class="rl-step__line" aria-hidden="true">
</span>
</li>
<li class="rl-step is-active" aria-current="step">
<span class="rl-step__dot" aria-hidden="true">3</span>
<span class="rl-step__text">
<span class="rl-step__label">Confirmar</span>
</span>
</li>
</ol>
</div>
```

## Menu · Molécula

A dropdown list of actions or options on frosted paper. Paper radius 10, padding 4; items 6px 8px, radius 6, `body2`. Danger items use `darkLight-error`. Arrow keys, Home and End move between items; Escape calls `onClose`. Items are 44px tall on touch screens.

```html
<div class="rl-demo" style="align-items:flex-start">
<div class="rl-menu" role="menu" aria-label="Día">
<p class="rl-menu__sub">Martes 24</p>
<button type="button" role="menuitem" class="rl-menu__item">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z">
</path>
<path d="M12 2v2">
</path>
<path d="M12 20v2">
</path>
<path d="M2 12h2">
</path>
<path d="M20 12h2">
</path>
</svg>
<span class="rl-menu__label">Vacaciones</span>
</button>
<button type="button" role="menuitem" class="rl-menu__item">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>
<span class="rl-menu__label">Pedir cuidador</span>
</button>
<button type="button" role="menuitemcheckbox" aria-checked="true" class="rl-menu__item">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
<span class="rl-menu__label">Festivo local</span>
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</button>
<hr class="rl-divider" role="separator"/>
<button type="button" role="menuitem" class="rl-menu__item is-selected">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 6l6 6-6 6">
</path>
</svg>
<span class="rl-menu__label">Ver el día</span>
</button>
<button type="button" role="menuitem" class="rl-menu__item is-danger">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M9 7V4h6v3">
</path>
<path d="M6 7l1 13h10l1-13">
</path>
</svg>
<span class="rl-menu__label">Quitar</span>
</button>
</div>
</div>
```

## Accordion · Molécula

Expandable sections; the open one lifts on paper with `shadow-z8`. For FAQs and long settings. Keep titles short; the summary line goes in `secondary`.

```html
<div class="rl-demo rl-demo--col">
<div class="rl-acc">
<div class="rl-acc__item is-open">
<h3 class="rl-acc__h">
<button type="button" aria-expanded="true" aria-controls="…" class="rl-acc__btn">
<span>¿Qué es un permiso por cuidado?</span>
<span class="rl-acc__sec">5 días</span>
<svg class="rl-icon rl-acc__chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 9l6 6 6-6">
</path>
</svg>
</button>
</h3>
<div role="region" aria-labelledby="…" class="rl-acc__panel">Hasta cinco días al año para cuidar de un familiar, retribuidos según convenio.</div>
</div>
<div class="rl-acc__item">
<h3 class="rl-acc__h">
<button type="button" aria-expanded="false" aria-controls="…" class="rl-acc__btn">
<span>Excedencia</span>
<span class="rl-acc__sec">Hasta 3 años</span>
<svg class="rl-icon rl-acc__chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 9l6 6 6-6">
</path>
</svg>
</button>
</h3>
<div role="region" aria-labelledby="…" hidden="" class="rl-acc__panel">Sin sueldo, con reserva del puesto el primer año.</div>
</div>
<div class="rl-acc__item">
<h3 class="rl-acc__h">
<button type="button" aria-expanded="false" aria-controls="…" class="rl-acc__btn">
<span>Lactancia</span>
<svg class="rl-icon rl-acc__chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 9l6 6 6-6">
</path>
</svg>
</button>
</h3>
<div role="region" aria-labelledby="…" hidden="" class="rl-acc__panel">Una hora diaria o acumulada en jornadas completas.</div>
</div>
</div>
</div>
```

## NavItem · Molécula

A navigation row: icon, label, optional count; active on `brand-soft`. 44px, radius 8, 14/22 medium → semibold when active. `mini` stacks icon over a 10px label for the collapsed rail and the bottom bar.

```html
<div class="rl-demo" style="align-items:flex-start;gap:24px">
<nav style="width:260px;display:flex;flex-direction:column;gap:4px">
<p class="rl-demo__cap" style="padding:0 12px">Familia</p>
<button type="button" aria-current="page" class="rl-nav is-active">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Calendario</span>
</span>
<span class="rl-label rl-label--soft rl-c-primary">3</span>
</button>
<button type="button" class="rl-nav">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Personas</span>
<span class="rl-nav__caption">5 personas</span>
</span>
</button>
<button type="button" class="rl-nav rl-nav--sub">
<span class="rl-nav__bullet" aria-hidden="true">
</span>
<span class="rl-nav__text">
<span class="rl-nav__label">Abuelos</span>
</span>
</button>
<button type="button" class="rl-nav">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M12 2.5v3">
</path>
<path d="M12 18.5v3">
</path>
<path d="M2.5 12h3">
</path>
<path d="M18.5 12h3">
</path>
<path d="M5.3 5.3l2.1 2.1">
</path>
<path d="M16.6 16.6l2.1 2.1">
</path>
<path d="M5.3 18.7l2.1-2.1">
</path>
<path d="M16.6 7.4l2.1-2.1">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Ajustes</span>
</span>
</button>
</nav>
<nav style="display:flex;gap:4px">
<button type="button" aria-current="page" class="rl-nav is-active rl-nav--mini">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Calendario</span>
</span>
</button>
<button type="button" class="rl-nav rl-nav--mini">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Familia</span>
</span>
</button>
<button type="button" class="rl-nav rl-nav--mini">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M12 2.5v3">
</path>
<path d="M12 18.5v3">
</path>
<path d="M2.5 12h3">
</path>
<path d="M18.5 12h3">
</path>
<path d="M5.3 5.3l2.1 2.1">
</path>
<path d="M16.6 16.6l2.1 2.1">
</path>
<path d="M5.3 18.7l2.1-2.1">
</path>
<path d="M16.6 7.4l2.1-2.1">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Ajustes</span>
</span>
</button>
</nav>
</div>
```

## Day · Átomo

One calendar day (`rl-cell`): an empty cell with the date and, under it, one 8px line per state, with no text inside. Lines stack in a fixed order (me, partner, holiday, noschool, uncovered, covered) and keep their slot for the whole week row (`rl-cell__line--spacer` where a day lacks one), so consecutive days join: `--r` continues to the next day, `--l` comes from the previous one. Modifiers: `--leave` (hatched, with me or partner), `--part` (half-day without school). States: `rl-cell--weekend`, `is-today`, `aria-pressed="true"` (selected), `rl-cell--blank` (outside the month), `is-new` (lines draw in). The colour is never alone: no school is dashed, uncovered has a thick edge, leave is hatched, and the `aria-label` says it all in words. The app draws the same thing with `.dc` / `.ln`.

```html
<div class="rl-demo rl-demo--col rl-demo--narrow">
<div class="rl-month" style="max-width:390px">
<div class="rl-month__head" aria-hidden="true">
<span>L</span>
<span>M</span>
<span>X</span>
<span>J</span>
<span>V</span>
<span>S</span>
<span>D</span>
</div>
<div class="rl-month__grid">
<button class="rl-cell" type="button" aria-pressed="false" aria-label="21 de diciembre, tus vacaciones, sin cole">
<span class="rl-cell__n" aria-hidden="true">21</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--r" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="22 de diciembre, tus vacaciones, sin cole">
<span class="rl-cell__n" aria-hidden="true">22</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--l" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="23 de diciembre, sin cole, cubre la abuela">
<span class="rl-cell__n" aria-hidden="true">23</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--covered" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="24 de diciembre, sin cole, nadie cubre">
<span class="rl-cell__n" aria-hidden="true">24</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--uncovered" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="25 de diciembre, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">25</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--partner" aria-hidden="true">
</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="26 de diciembre">
<span class="rl-cell__n" aria-hidden="true">26</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="27 de diciembre">
<span class="rl-cell__n" aria-hidden="true">27</span>
</button>
</div>
</div>
</div>
```

## Calendar · Organismo

The month grid with lines: who takes the children each day, holidays, days without school and gaps nobody covers. Relevo's main screen. The month stepper (Pagination), then a flat month card (`rl-month`, radius 24) with weekday letters, Day cells 72 high on a 1px `divider` grid, and the legend (`rl-legend`) that names each line. `rl-month--sm` is the read-only year view: small cells, 3px lines, one legend for the year.

```html
<div class="rl-demo rl-demo--col rl-demo--narrow">
<section class="rl-cal" aria-label="Calendario">
<div class="rl-mpag has-menu">
<h2 class="rl-sr" aria-live="polite">Diciembre 2026</h2>
<button type="button" class="rl-mpag__btn rl-mpag__menu" aria-label="Vista del calendario" aria-haspopup="menu">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M4 12h16">
</path>
<path d="M4 17h16">
</path>
</svg>
</button>
<button type="button" class="rl-mpag__btn" aria-label="Mes anterior">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M15 6l-6 6 6 6">
</path>
</svg>
</button>
<div class="rl-mpag__title" aria-hidden="true">
<span>Diciembre</span> <small>2026</small>
</div>
<button type="button" class="rl-mpag__btn" aria-label="Mes siguiente">
<svg class="rl-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 6l6 6-6 6">
</path>
</svg>
</button>
</div>
<div class="rl-month">
<div class="rl-month__head" aria-hidden="true">
<span>L</span>
<span>M</span>
<span>X</span>
<span>J</span>
<span>V</span>
<span>S</span>
<span>D</span>
</div>
<div class="rl-month__grid">
<span class="rl-cell rl-cell--blank" aria-hidden="true">
</span>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="1 de diciembre">
<span class="rl-cell__n" aria-hidden="true">1</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="2 de diciembre">
<span class="rl-cell__n" aria-hidden="true">2</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="3 de diciembre">
<span class="rl-cell__n" aria-hidden="true">3</span>
</button>
<button class="rl-cell is-today" type="button" aria-pressed="false" aria-label="4 de diciembre, media jornada sin cole, hoy">
<span class="rl-cell__n" aria-hidden="true">4</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--part" aria-hidden="true">
</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="5 de diciembre">
<span class="rl-cell__n" aria-hidden="true">5</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="6 de diciembre, festivo">
<span class="rl-cell__n" aria-hidden="true">6</span>
<span class="rl-cell__line rl-cell__line--holiday" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="7 de diciembre, sin cole, cubre la abuela">
<span class="rl-cell__n" aria-hidden="true">7</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--covered" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="8 de diciembre, festivo">
<span class="rl-cell__n" aria-hidden="true">8</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--holiday" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="9 de diciembre, tu excedencia">
<span class="rl-cell__n" aria-hidden="true">9</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--leave rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="10 de diciembre, tu excedencia">
<span class="rl-cell__n" aria-hidden="true">10</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--leave rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="11 de diciembre, tu excedencia">
<span class="rl-cell__n" aria-hidden="true">11</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--leave rl-cell__line--l" aria-hidden="true">
</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="12 de diciembre">
<span class="rl-cell__n" aria-hidden="true">12</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="13 de diciembre">
<span class="rl-cell__n" aria-hidden="true">13</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="14 de diciembre, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">14</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--partner rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="15 de diciembre, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">15</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--partner rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="16 de diciembre, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">16</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--partner rl-cell__line--l" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="true" aria-label="17 de diciembre, seleccionado">
<span class="rl-cell__n" aria-hidden="true">17</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="18 de diciembre, tus vacaciones, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">18</span>
<span class="rl-cell__line rl-cell__line--me" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--partner" aria-hidden="true">
</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="19 de diciembre">
<span class="rl-cell__n" aria-hidden="true">19</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="20 de diciembre">
<span class="rl-cell__n" aria-hidden="true">20</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="21 de diciembre">
<span class="rl-cell__n" aria-hidden="true">21</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="22 de diciembre, tus vacaciones, sin cole">
<span class="rl-cell__n" aria-hidden="true">22</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--r" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="23 de diciembre, tus vacaciones, sin cole">
<span class="rl-cell__n" aria-hidden="true">23</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="24 de diciembre, tus vacaciones, sin cole">
<span class="rl-cell__n" aria-hidden="true">24</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--l" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="25 de diciembre, festivo">
<span class="rl-cell__n" aria-hidden="true">25</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--holiday" aria-hidden="true">
</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="26 de diciembre">
<span class="rl-cell__n" aria-hidden="true">26</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="27 de diciembre">
<span class="rl-cell__n" aria-hidden="true">27</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="28 de diciembre, sin cole, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">28</span>
<span class="rl-cell__line rl-cell__line--partner rl-cell__line--r" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="29 de diciembre, sin cole, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">29</span>
<span class="rl-cell__line rl-cell__line--partner rl-cell__line--l" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="30 de diciembre, sin cole, cubre la abuela">
<span class="rl-cell__n" aria-hidden="true">30</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--covered" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="31 de diciembre, sin cole, nadie cubre">
<span class="rl-cell__n" aria-hidden="true">31</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--uncovered" aria-hidden="true">
</span>
</button>
<span class="rl-cell rl-cell--blank" aria-hidden="true">
</span>
<span class="rl-cell rl-cell--blank" aria-hidden="true">
</span>
<span class="rl-cell rl-cell--blank" aria-hidden="true">
</span>
</div>
<ul class="rl-legend" aria-label="Leyenda">
<li>
<span class="rl-line-key rl-cell__line rl-cell__line--me" aria-hidden="true">
</span>Tú</li>
<li>
<span class="rl-line-key rl-cell__line rl-cell__line--partner" aria-hidden="true">
</span>Sara</li>
<li>
<span class="rl-line-key rl-cell__line rl-cell__line--me rl-cell__line--leave" aria-hidden="true">
</span>Excedencia</li>
<li>
<span class="rl-line-key rl-cell__line rl-cell__line--holiday" aria-hidden="true">
</span>Festivo</li>
<li>
<span class="rl-line-key rl-cell__line rl-cell__line--noschool" aria-hidden="true">
</span>Sin cole</li>
<li>
<span class="rl-line-key rl-cell__line rl-cell__line--noschool rl-cell__line--part" aria-hidden="true">
</span>Media jornada</li>
<li>
<span class="rl-line-key rl-cell__line rl-cell__line--uncovered" aria-hidden="true">
</span>Nadie cubre</li>
<li>
<span class="rl-line-key rl-cell__line rl-cell__line--covered" aria-hidden="true">
</span>Cuidador</li>
</ul>
</div>
</section>
</div>
```

## BottomNav · Organismo

The floating glass tab bar: five sections, one thumb away. Relevo's primary navigation on phones. A pill floating 12px (`size-nav-gap`) off the screen edges and above the home indicator (`env(safe-area-inset-bottom)`), max 560px wide. Its ground is glass: `glass-surface` behind `backdrop-filter: glass-blur`, a `glass-border` hairline with a light top edge, and `shadow-nav`; content scrolls visibly beneath it. Where backdrop blur is unsupported it falls back to solid `background-paper`; `solid` forces that (e.g. for reduced transparency).

```html
<div class="rl-demo rl-demo--col rl-demo--narrow" style="gap:16px">
<div class="rl-demo__glassbg">
<div class="rl-demo__under">
<section class="rl-cal" aria-label="Calendario">
<div class="rl-month">
<div class="rl-month__head" aria-hidden="true">
<span>L</span>
<span>M</span>
<span>X</span>
<span>J</span>
<span>V</span>
<span>S</span>
<span>D</span>
</div>
<div class="rl-month__grid">
<span class="rl-cell rl-cell--blank" aria-hidden="true">
</span>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="1 de diciembre">
<span class="rl-cell__n" aria-hidden="true">1</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="2 de diciembre">
<span class="rl-cell__n" aria-hidden="true">2</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="3 de diciembre">
<span class="rl-cell__n" aria-hidden="true">3</span>
</button>
<button class="rl-cell is-today" type="button" aria-pressed="false" aria-label="4 de diciembre, media jornada sin cole, hoy">
<span class="rl-cell__n" aria-hidden="true">4</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--part" aria-hidden="true">
</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="5 de diciembre">
<span class="rl-cell__n" aria-hidden="true">5</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="6 de diciembre, festivo">
<span class="rl-cell__n" aria-hidden="true">6</span>
<span class="rl-cell__line rl-cell__line--holiday" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="7 de diciembre, sin cole, cubre la abuela">
<span class="rl-cell__n" aria-hidden="true">7</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--covered" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="8 de diciembre, festivo">
<span class="rl-cell__n" aria-hidden="true">8</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--holiday" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="9 de diciembre, tu excedencia">
<span class="rl-cell__n" aria-hidden="true">9</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--leave rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="10 de diciembre, tu excedencia">
<span class="rl-cell__n" aria-hidden="true">10</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--leave rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="11 de diciembre, tu excedencia">
<span class="rl-cell__n" aria-hidden="true">11</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--leave rl-cell__line--l" aria-hidden="true">
</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="12 de diciembre">
<span class="rl-cell__n" aria-hidden="true">12</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="13 de diciembre">
<span class="rl-cell__n" aria-hidden="true">13</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="14 de diciembre, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">14</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--partner rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="15 de diciembre, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">15</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--partner rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="16 de diciembre, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">16</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--partner rl-cell__line--l" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="true" aria-label="17 de diciembre, seleccionado">
<span class="rl-cell__n" aria-hidden="true">17</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="18 de diciembre, tus vacaciones, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">18</span>
<span class="rl-cell__line rl-cell__line--me" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--partner" aria-hidden="true">
</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="19 de diciembre">
<span class="rl-cell__n" aria-hidden="true">19</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="20 de diciembre">
<span class="rl-cell__n" aria-hidden="true">20</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="21 de diciembre">
<span class="rl-cell__n" aria-hidden="true">21</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="22 de diciembre, tus vacaciones, sin cole">
<span class="rl-cell__n" aria-hidden="true">22</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--r" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="23 de diciembre, tus vacaciones, sin cole">
<span class="rl-cell__n" aria-hidden="true">23</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="24 de diciembre, tus vacaciones, sin cole">
<span class="rl-cell__n" aria-hidden="true">24</span>
<span class="rl-cell__line rl-cell__line--me rl-cell__line--l" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="25 de diciembre, festivo">
<span class="rl-cell__n" aria-hidden="true">25</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--holiday" aria-hidden="true">
</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="26 de diciembre">
<span class="rl-cell__n" aria-hidden="true">26</span>
</button>
<button class="rl-cell rl-cell--weekend" type="button" aria-pressed="false" aria-label="27 de diciembre">
<span class="rl-cell__n" aria-hidden="true">27</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="28 de diciembre, sin cole, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">28</span>
<span class="rl-cell__line rl-cell__line--partner rl-cell__line--r" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="29 de diciembre, sin cole, vacaciones de Sara">
<span class="rl-cell__n" aria-hidden="true">29</span>
<span class="rl-cell__line rl-cell__line--partner rl-cell__line--l" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="30 de diciembre, sin cole, cubre la abuela">
<span class="rl-cell__n" aria-hidden="true">30</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l rl-cell__line--r" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--covered" aria-hidden="true">
</span>
</button>
<button class="rl-cell" type="button" aria-pressed="false" aria-label="31 de diciembre, sin cole, nadie cubre">
<span class="rl-cell__n" aria-hidden="true">31</span>
<span class="rl-cell__line rl-cell__line--spacer" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--noschool rl-cell__line--l" aria-hidden="true">
</span>
<span class="rl-cell__line rl-cell__line--uncovered" aria-hidden="true">
</span>
</button>
<span class="rl-cell rl-cell--blank" aria-hidden="true">
</span>
<span class="rl-cell rl-cell--blank" aria-hidden="true">
</span>
<span class="rl-cell rl-cell--blank" aria-hidden="true">
</span>
</div>
</div>
</section>
</div>
<nav aria-label="Secciones" class="rl-bnav is-inline">
<div class="rl-bnav__in">
<button type="button" aria-current="page" class="rl-bnav__item is-on">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
</span>
<span class="rl-bnav__label">Agenda</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M7 21v-5l-2-3 4-2h6l4 2-2 3v5">
</path>
</svg>
</span>
<span class="rl-bnav__label">Niños</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M8 4h8v3H8z">
</path>
<path d="M6 5.5H5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1h-1">
</path>
<path d="M8 12l2 2 4-4">
</path>
<path d="M8 17h8">
</path>
</svg>
<span class="rl-bnav__badge">
<span class="rl-sr">, </span>3</span>
</span>
<span class="rl-bnav__label">Plan</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>
</span>
<span class="rl-bnav__label">Equipo</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M12 2.5v3">
</path>
<path d="M12 18.5v3">
</path>
<path d="M2.5 12h3">
</path>
<path d="M18.5 12h3">
</path>
<path d="M5.3 5.3l2.1 2.1">
</path>
<path d="M16.6 16.6l2.1 2.1">
</path>
<path d="M5.3 18.7l2.1-2.1">
</path>
<path d="M16.6 7.4l2.1-2.1">
</path>
</svg>
</span>
<span class="rl-bnav__label">Ajustes</span>
</span>
</button>
</div>
</nav>
</div>
<nav aria-label="Secciones" class="rl-bnav is-inline is-solid">
<div class="rl-bnav__in">
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
</span>
<span class="rl-bnav__label">Agenda</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M7 21v-5l-2-3 4-2h6l4 2-2 3v5">
</path>
</svg>
</span>
<span class="rl-bnav__label">Niños</span>
</span>
</button>
<button type="button" aria-current="page" class="rl-bnav__item is-on">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M8 4h8v3H8z">
</path>
<path d="M6 5.5H5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1h-1">
</path>
<path d="M8 12l2 2 4-4">
</path>
<path d="M8 17h8">
</path>
</svg>
<span class="rl-bnav__badge">
<span class="rl-sr">, </span>3</span>
</span>
<span class="rl-bnav__label">Plan</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>
</span>
<span class="rl-bnav__label">Equipo</span>
</span>
</button>
<button type="button" class="rl-bnav__item">
<span class="rl-bnav__hl">
<span class="rl-bnav__ic">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M12 2.5v3">
</path>
<path d="M12 18.5v3">
</path>
<path d="M2.5 12h3">
</path>
<path d="M18.5 12h3">
</path>
<path d="M5.3 5.3l2.1 2.1">
</path>
<path d="M16.6 16.6l2.1 2.1">
</path>
<path d="M5.3 18.7l2.1-2.1">
</path>
<path d="M16.6 7.4l2.1-2.1">
</path>
</svg>
</span>
<span class="rl-bnav__label">Ajustes</span>
</span>
</button>
</div>
</nav>
</div>
```

## BottomSheet · Organismo

The phone's modal: slides up from the bottom with a grab handle; the day sheet. Use it on phones instead of a centred Dialog: the day or selection sheet ("Martes 23 de diciembre"), choosing who covers, quick forms. Radius 24 on the top corners, `shadow-sheet`, 40 × 4 grab handle, max 88 % of the screen; actions stack full width at the bottom, primary first, within thumb reach. Respects the bottom safe area.

```html
<div class="rl-demo rl-demo--col rl-demo--narrow" style="padding:0">
<div style="height:440px;position:relative;overflow:hidden;border-radius:24px">
<div class="rl-sheet-root is-inline">
<div class="rl-backdrop">
</div>
<div tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="…" class="rl-sheet">
<span class="rl-sheet__grab" aria-hidden="true">
</span>
<header class="rl-sheet__head">
<div>
<h2>Martes 23 de diciembre</h2>
<p>Sin cole · nadie lo cubre todavía</p>
</div>
<button type="button" aria-label="Cerrar" title="Cerrar" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 6l12 12">
</path>
<path d="M18 6L6 18">
</path>
</svg>
</button>
</header>
<div class="rl-sheet__body">
<div style="display:flex;gap:8px;flex-wrap:wrap">
<span class="rl-chip rl-chip--soft rl-chip--medium rl-c-secondary">
<span class="rl-chip__label">Tú</span>
</span>
<span class="rl-chip rl-chip--outlined rl-chip--medium rl-c-default">
<span class="rl-chip__label">Tu pareja</span>
</span>
<span class="rl-chip rl-chip--outlined rl-chip--medium rl-c-default">
<span class="rl-chip__label">Abuela</span>
</span>
</div>
</div>
<div class="rl-sheet__actions">
<button type="button" class="rl-btn rl-btn--contained rl-btn--large rl-c-primary">
<span>Lo cubro yo</span>
</button>
<button type="button" class="rl-btn rl-btn--outlined rl-btn--large rl-c-inherit">
<span>Pedir cuidador</span>
</button>
</div>
</div>
</div>
</div>
</div>
```

## Card · Organismo

A surface for one subject: header, body, footer; elevation, outlined or hero. Radius 16, `shadow-card`, header padding 24 left / 16 right. Relevo's `hero` variant is the charcoal card that leads the summary.

```html
<div class="rl-demo" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));align-items:start">
<article class="rl-card rl-card--hero">
<header class="rl-card__head">
<div class="rl-card__titles">
<h3 class="rl-card__title">Esta semana</h3>
<p class="rl-card__sub">Del 21 al 27 de diciembre</p>
</div>
</header>
<div class="rl-card__body">
<p style="margin:0;font-size:32px;line-height:40px;font-weight:700;color:#fff">3 días sin cubrir</p>
<div style="margin-top:16px">
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary">
<span>Pedir cuidador</span>
</button>
</div>
</div>
</article>
<article class="rl-card rl-card--elevation">
<header class="rl-card__head">
<span class="rl-avatar rl-avatar--circular rl-p-partner" style="width:40px;height:40px;font-size:16px" role="img" aria-label="Pablo">P</span>
<div class="rl-card__titles">
<h3 class="rl-card__title">Martes 24</h3>
<p class="rl-card__sub">Nochebuena</p>
</div>
<button type="button" aria-label="Más" title="Más" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5.5 12h.01">
</path>
<path d="M12 12h.01">
</path>
<path d="M18.5 12h.01">
</path>
</svg>
</button>
</header>
<div class="rl-card__body">Pablo recoge a Lía y Teo a las 14:00.</div>
<footer class="rl-card__foot">
<button type="button" class="rl-btn rl-btn--text rl-btn--medium rl-c-inherit">
<span>Ver el día</span>
</button>
</footer>
</article>
<article class="rl-card rl-card--outlined">
<header class="rl-card__head">
<div class="rl-card__titles">
<h3 class="rl-card__title">Vacaciones</h3>
<p class="rl-card__sub">28 de 60 días</p>
</div>
</header>
<div class="rl-card__body">
<div class="rl-lprog rl-c-primary">
<div class="rl-lprog__track" role="progressbar" aria-label="Vacaciones usadas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="47">
<span class="rl-lprog__bar" style="width:47%">
</span>
</div>
</div>
</div>
</article>
</div>
```

## Dialog · Organismo

A modal decision: title, short body, at most two actions. Radius 16, padding 24 (header 24 / 12), `shadow-dialog` over `components-backdrop`. Ask one question; the primary button repeats its verb.

```html
<div style="height:330px">
<div class="rl-dialog-root is-inline">
<div class="rl-backdrop">
</div>
<div tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="…" class="rl-dialog rl-dialog--xs">
<header class="rl-dialog__head">
<h2>¿Quitar las vacaciones?</h2>
<button type="button" aria-label="Cerrar" title="Cerrar" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 6l12 12">
</path>
<path d="M18 6L6 18">
</path>
</svg>
</button>
</header>
<div class="rl-dialog__body">Los días 23, 24 y 25 de diciembre volverán a estar sin cubrir. Podrás deshacerlo justo después.</div>
<footer class="rl-dialog__actions">
<button type="button" class="rl-btn rl-btn--outlined rl-btn--medium rl-c-inherit">
<span>Cancelar</span>
</button>
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-error">
<span>Quitar 3 días</span>
</button>
</footer>
</div>
</div>
</div>
```

## Table · Organismo

A data table with a neutral head row, dashed row lines and optional selection. Head `table-head` (14/24 semibold) on `background-neutral`, rows separated by a dashed `divider`. Numbers are tabular and right-aligned.

```html
<div class="rl-demo rl-demo--col">
<div class="rl-table-wrap">
<table class="rl-table">
<thead>
<tr>
<th class="rl-table__check">
<label class="rl-choice rl-choice--checkbox rl-c-primary" for="…">
<span class="rl-choice__control">
<input type="checkbox" aria-label="Seleccionar todo"/>
<span class="rl-choice__box" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12h14">
</path>
</svg>
</span>
</span>
</label>
</th>
<th scope="col" style="text-align:left">Persona</th>
<th scope="col" style="text-align:right">Días</th>
<th scope="col" style="text-align:left">Estado</th>
</tr>
</thead>
<tbody>
<tr aria-selected="false">
<td class="rl-table__check">
<label class="rl-choice rl-choice--checkbox rl-c-primary" for="…">
<span class="rl-choice__control">
<input type="checkbox" aria-label="Seleccionar fila"/>
<span class="rl-choice__box" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
</span>
</label>
</td>
<td style="text-align:left">
<span style="display:inline-flex;gap:12px;align-items:center">
<span class="rl-avatar rl-avatar--circular rl-p-me" style="width:28px;height:28px;font-size:11px" role="img" aria-label="Ana López">AL</span>Ana López</span>
</td>
<td style="text-align:right">12</td>
<td style="text-align:left">
<span class="rl-label rl-label--soft rl-c-success">Cubierto</span>
</td>
</tr>
<tr class="is-selected" aria-selected="true">
<td class="rl-table__check">
<label class="rl-choice rl-choice--checkbox rl-c-primary" for="…">
<span class="rl-choice__control">
<input type="checkbox" aria-label="Seleccionar fila" checked=""/>
<span class="rl-choice__box" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
</span>
</label>
</td>
<td style="text-align:left">
<span style="display:inline-flex;gap:12px;align-items:center">
<span class="rl-avatar rl-avatar--circular rl-p-partner" style="width:28px;height:28px;font-size:11px" role="img" aria-label="Pablo Ruiz">PR</span>Pablo Ruiz</span>
</td>
<td style="text-align:right">9</td>
<td style="text-align:left">
<span class="rl-label rl-label--soft rl-c-success">Cubierto</span>
</td>
</tr>
<tr aria-selected="false">
<td class="rl-table__check">
<label class="rl-choice rl-choice--checkbox rl-c-primary" for="…">
<span class="rl-choice__control">
<input type="checkbox" aria-label="Seleccionar fila"/>
<span class="rl-choice__box" aria-hidden="true">
<svg class="rl-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 12.5l4.5 4.5L19 7.5">
</path>
</svg>
</span>
</span>
</label>
</td>
<td style="text-align:left">
<span style="display:inline-flex;gap:12px;align-items:center">
<span class="rl-avatar rl-avatar--circular rl-p-person3" style="width:28px;height:28px;font-size:11px" role="img" aria-label="Abuela Carmen">AC</span>Abuela Carmen</span>
</td>
<td style="text-align:right">3</td>
<td style="text-align:left">
<span class="rl-label rl-label--soft rl-c-error">Sin cubrir</span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
```

## AppBar · Organismo

The top bar: menu, title with subtitle, actions; 64 on phones, 80 on desktop. Relevo: the bar blends with the page (`transparent`) in the dark theme. Keep two or three actions; the rest go in a Menu. The bar always fits its container: the title shrinks and ends in an ellipsis before the menu button or the actions move, and below 360px the side padding and gaps drop to 8px so a month title such as "Diciembre 2026" still fits next to two actions on a 320px phone.

```html
<div class="rl-demo rl-demo--col" style="gap:16px">
<header class="rl-appbar">
<button type="button" aria-label="Abrir menú" title="Abrir menú" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M4 7h16">
</path>
<path d="M4 12h16">
</path>
<path d="M4 17h16">
</path>
</svg>
</button>
<div class="rl-appbar__titles">
<h1 class="rl-appbar__title">Diciembre 2026</h1>
<p class="rl-appbar__sub">3 días sin cubrir</p>
</div>
<div class="rl-appbar__end">
<span class="rl-badge">
<button type="button" aria-label="Avisos" title="Avisos" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z">
</path>
<path d="M10 20.5h4">
</path>
</svg>
</button>
<span class="rl-badge__dot rl-c-primary">2</span>
</span>
<span class="rl-avatar rl-avatar--circular rl-p-me" style="width:32px;height:32px;font-size:13px" role="img" aria-label="Ana López">AL</span>
</div>
</header>
<header class="rl-appbar rl-appbar--clear">
<img src="relevo-mark.svg" alt="" width="32" height="32" style="border-radius:8px"/>
<div class="rl-appbar__titles">
<h1 class="rl-appbar__title">Familia</h1>
</div>
<div class="rl-appbar__end">
<button type="button" aria-label="Buscar" title="Buscar" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z">
</path>
<path d="M15.5 15.5L20 20">
</path>
</svg>
</button>
</div>
</header>
</div>
```

## Drawer · Organismo

A side sheet for navigation or a detail panel, over the backdrop. 280px, `shadow-drawer-left`/`-right`, header and footer separated by `divider`.

```html
<div style="height:360px;position:relative;overflow:hidden">
<div class="rl-drawer-root is-inline">
<div class="rl-backdrop">
</div>
<aside tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="…" class="rl-drawer rl-drawer--left">
<header class="rl-drawer__head">
<h2>Relevo</h2>
<button type="button" aria-label="Cerrar" title="Cerrar" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 6l12 12">
</path>
<path d="M18 6L6 18">
</path>
</svg>
</button>
</header>
<div class="rl-drawer__body">
<button type="button" aria-current="page" class="rl-nav is-active">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Calendario</span>
</span>
</button>
<button type="button" class="rl-nav">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z">
</path>
<path d="M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5">
</path>
<path d="M16 5.5a3 3 0 0 1 0 6">
</path>
<path d="M18 15c2 .5 3 2 3.5 4">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Familia</span>
</span>
<span class="rl-label rl-label--soft rl-c-default">5</span>
</button>
<button type="button" class="rl-nav">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 3.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M7 21v-5l-2-3 4-2h6l4 2-2 3v5">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Niños</span>
</span>
</button>
<button type="button" class="rl-nav">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z">
</path>
<path d="M12 2.5v3">
</path>
<path d="M12 18.5v3">
</path>
<path d="M2.5 12h3">
</path>
<path d="M18.5 12h3">
</path>
<path d="M5.3 5.3l2.1 2.1">
</path>
<path d="M16.6 16.6l2.1 2.1">
</path>
<path d="M5.3 18.7l2.1-2.1">
</path>
<path d="M16.6 7.4l2.1-2.1">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Ajustes</span>
</span>
</button>
</div>
<footer class="rl-drawer__foot">
<button type="button" class="rl-nav">
<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M14 4h5v16h-5">
</path>
<path d="M10 8l-4 4 4 4">
</path>
<path d="M6 12h10">
</path>
</svg>
<span class="rl-nav__text">
<span class="rl-nav__label">Cerrar sesión</span>
</span>
</button>
</footer>
</aside>
</div>
</div>
```

## EmptyState · Organismo

What a screen shows before it has content: what will appear and how to start. Name what goes here and give the first action. No apology, no illustration of people.

```html
<div class="rl-demo rl-demo--col">
<section class="rl-empty">
<span class="rl-empty__art" aria-hidden="true">
<svg class="rl-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z">
</path>
<path d="M4 10h16">
</path>
<path d="M8 3v4">
</path>
<path d="M16 3v4">
</path>
</svg>
</span>
<h3 class="rl-empty__title">Aún no hay días marcados</h3>
<p class="rl-empty__desc">Toca un día del calendario para marcar vacaciones, festivos o pedir un cuidador.</p>
<div class="rl-empty__action">
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 5v14">
</path>
<path d="M5 12h14">
</path>
</svg>
<span>Marcar días</span>
</button>
</div>
</section>
</div>
```

## Banner · Organismo

A promotional or onboarding strip on a gradient ground. Tones: `colorful` (teal to raspberry tint), `primary` (bold raspberry gradient), `secondary`, `ai` (AI-assisted features), `hero` (charcoal). One banner per screen, dismissible.

```html
<div class="rl-demo rl-demo--col">
<section class="rl-banner rl-banner--colorful">
<div class="rl-banner__text">
<p class="rl-banner__eyebrow">Nuevo</p>
<h3 class="rl-banner__title">Importa el calendario escolar</h3>
<p class="rl-banner__desc">Haz una foto al PDF del colegio y marcamos los días sin cole por ti.</p>
<div class="rl-banner__action">
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary">
<svg class="rl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M12 16V4">
</path>
<path d="M7 9l5-5 5 5">
</path>
<path d="M4 17v3h16v-3">
</path>
</svg>
<span>Subir imagen o PDF</span>
</button>
</div>
</div>
<button type="button" aria-label="Cerrar" title="Cerrar" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default rl-banner__close">
<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
<path d="M6 6l12 12">
</path>
<path d="M18 6L6 18">
</path>
</svg>
</button>
</section>
<section class="rl-banner rl-banner--primary">
<div class="rl-banner__text">
<h3 class="rl-banner__title">Invita a tu pareja</h3>
<p class="rl-banner__desc">Compartid el calendario y repartid los días.</p>
<div class="rl-banner__action">
<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-primary">
<span>Invitar</span>
</button>
</div>
</div>
</section>
</div>
```

