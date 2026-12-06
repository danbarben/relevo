# Relevo Design System en la app

Esta carpeta lleva el sistema de diseño de Relevo a la app web que se empaqueta en la APK. El diseño se describe en [`../DESIGN.md`](../DESIGN.md); aquí están los archivos y los pasos para aplicarlo.

| Archivo | Qué es |
|---|---|
| `tokens.css` | Todos los tokens como variables CSS: colores en claro y oscuro, espacio, radios, sombras, tamaños, duraciones, curvas y estilos de texto (`--type-*`). El tema sigue al móvil y `data-theme="light"` / `"dark"` en `<html>` lo fuerza, igual que ahora. |
| `components.css` | Los 43 componentes del sistema (clases `rl-*`): átomos, moléculas y organismos. Se carga después de `tokens.css`. |
| `app-bridge.css` | Puente: redefine las variables que ya usa la app (`--accent`, `--fg`, `--s3`, `--t-h4`…) con los tokens del sistema. Con él, la app entera cambia de aspecto sin tocar el HTML. |
| `app-skin.css` | Piel: viste las piezas que la app ya dibuja (barra inferior, cabecera, calendario, tarjetas, botones, campos, hoja, aviso) con el aspecto de los componentes del sistema. Se carga la última. Cada bloque se borra cuando su pieza pasa a `rl-*`. |
| `icons.js` | Los iconos del sistema. `rlIcon('calendar', 24)` devuelve el `<svg>` como texto. |
| `MARKUP.md` | El HTML exacto de cada componente, para escribirlo en `app.js` sin React. |
| `catalogo.html` | Todos los componentes en vivo, con botón claro/oscuro. Ábrelo en el navegador para comparar. |
| `tokens.json` | Los tokens en bruto, por si hace falta generar otra cosa (por ejemplo `colors.xml` de Android). |
| `relevo-mark.svg` | El logotipo. |

No edites estos archivos a mano: salen del sistema de diseño publicado. Si algo cambia, se cambia en el sistema y se vuelve a exportar.

## Estilo 2027 · cristal granulado (dic 2026)

- **Fundamentos con nombre** (al final de `tokens.css`): espacio `--space-3xs…3xl` (base 4), `--gutter`, `--inset-card`, `--gap-stack`; radio `--radius-xs…3xl` y usos `--radius-control` 20, `--radius-tile` 24, `--radius-card` 32, `--radius-sheet` 40; trazo y foco; capas `--z-*`; movimiento `--motion-press/hover/enter/pop`.
- **Cristal en tres niveles** (`--glass-1/2/3`, clases `.rl-glass-1/2/3`): controles, tarjetas, flotantes. Todos llevan **grano** (`--grain`, ruido SVG de 180 px) y brillo interior (`--glass-inner`). Elevación teñida `--elevation-0…4` y `--elevation-brand`.
- **Lato solo tiene 400/700/900**: los tokens de tipo que pedían 500/600 ahora usan 400/700.
- **Day (`rl-cell`)** y **Calendar (`rl-cal` + `rl-month`)** usan líneas desde dic. 2026: cada estado es una línea de 8px bajo el número, sin anillos ni flores; la leyenda (`rl-legend`) los nombra. `rl-day` y la rejilla `rl-cal__grid` quedan en components.css solo por compatibilidad: no los uses.
- Los controles de nivel 1 conservan su borde de 3:1; snackbar y toast siguen siendo superficies inversas.

## Fase 1: el aspecto del sistema en toda la app (sin tocar HTML)

1. En `index.html`, deja las hojas actuales y añade las del sistema así:

   ```html
   <link rel="stylesheet" href="design-system/tokens.css">
   <link rel="stylesheet" href="relevo-tokens.css">
   <link rel="stylesheet" href="relevo.css">
   <link rel="stylesheet" href="relevo-fluent.css">
   <link rel="stylesheet" href="relevo-palette.css">
   <link rel="stylesheet" href="design-system/components.css">
   <link rel="stylesheet" href="design-system/app-bridge.css">
   <link rel="stylesheet" href="design-system/app-skin.css">
   ```

   y antes de `app.js`:

   ```html
   <script src="design-system/icons.js"></script>
   ```

2. Carga **Abril Fatface** (H1 y H2) y **Lato** (400, 500, 600 y 700, el resto). La app no la carga ahora y cae en la letra del sistema. Para que funcione sin conexión dentro de la APK, descarga los `.woff2` de Google Fonts a `fonts/` y decláralos con `@font-face` (`font-display: swap`); mientras tanto vale el enlace:

   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Lato:ital,wght@0,400;0,700;0,900;1,400&display=swap">
   ```

3. Revisa cada pantalla en claro y en oscuro (Calendario, Niños, Plan, Cuidadores, Ajustes, la ficha del día, la introducción). Lo que cambia:
   - Encabezados en los tamaños de móvil del sistema (H4 de pantalla 20/30 en vez de 24/32).
   - Subtítulos en semibold (600) en vez de bold.
   - Sombras más suaves (`shadow-card`) y foco de 2 px en `focus-ring` en todos los controles.
   - «Sin cubrir» y «cubierto» con los rojos y verdes del sistema.
4. Copia la app a `relevo/android/www/` (la carpeta `design-system/` incluida) y genera la APK como siempre (ver `relevo/android/LEEME.md`). Sube `versionCode` y `versionName`.

## Fase 2: pasar cada pieza a los componentes `rl-*`

Una pantalla cada vez, cambia el HTML que genera `app.js` por el de `MARKUP.md`. Orden recomendado, de más visible a menos:

| Pieza actual | Componente del sistema | Notas |
|---|---|---|
| `.nav` (barra inferior) | **BottomNav** | Píldora de cristal flotante. Cinco columnas iguales a 4 px; cada elemento lleva 8 px de relleno, icono de 24, 8 de hueco y etiqueta de 16 (80 px de alto). El activo lleva `is-on` y `aria-current="page"`. |
| `.mhead`, `.months` | **Pagination** (`rl-mpag`) | El paso de mes del calendario, con menú de vista. |
| `.d` (celdas) | **Calendar** (`rl-cal`) | Días cuadrados de 44 px como mínimo; sin cubrir = punto rojo relleno, cubierto = anillo verde hueco. |
| `.selbar`, `.dock` | **Snackbar** y **Button** | Las acciones con verbo; cada cambio confirma con frase y «Deshacer». |
| `#msg` | **Toast** o **Snackbar** | Sin botón: Toast (píldora, 3 s). Con «Deshacer» o «Reintentar»: Snackbar (barra, 6 s). Hasta pasar a `rl-*`, `app-skin.css` ya lo dibuja así. |
| `.sheet`, `.fsheet` | **BottomSheet** | Asa, cabecera con cierre, acciones apiladas a lo ancho. |
| `.appbar` | **AppBar** | 64 px; 8 px de relleno por debajo de 360 px. |
| `.btn`, `.btn.pri`, `.btn.ghost`, `.btn.danger` | **Button** | `rl-btn--contained rl-c-primary`, `rl-btn--soft`, `rl-btn--text`, `rl-c-error`. |
| `.fld` + `input/select/textarea` | **TextField**, **Select** | Etiqueta encima, 48 px de alto, texto de 16 px. |
| `.card`, `.card.hero` | **Card** | `hero` = tarjeta carbón invertida. |
| `.pill`, `.prio` | **Label**, **Chip** | |
| `.seg`, `.seg2`, `.ptabs` | **ToggleButtonGroup**, **Tabs** | |
| `.notice`, `.banner` | **Alert**, **Banner** | |
| `.av`, `.avs` | **Avatar**, **AvatarGroup** | Color fijo por persona (`rl-p-me`, `rl-p-partner`…). |
| `.acc`, `details` | **Accordion** | |

Comportamiento que la app tiene que poner en JS (en React lo hace el componente):

- **BottomNav**: mover `is-on` y `aria-current="page"` al elemento tocado.
- **Tabs**: `aria-selected`, `tabindex` y flechas del teclado entre pestañas.
- **BottomSheet, Dialog, Drawer**: al abrir, foco dentro; Tab no sale; Escape cierra; al cerrar, el foco vuelve al botón que lo abrió; la página de detrás no se desplaza. La app ya hace parte de esto en `syncModal()`.
- **Snackbar**: se cierra sola a los 6 s salvo que tenga acción pendiente; `role="alert"` solo para errores.
- **Toast**: se cierra sola a los 3 s; nunca lleva botones. Sobre la barra inferior, `--rl-toast-offset` = alto de la barra + su hueco.
- **Menu**: flechas, Inicio, Fin y Escape.

Cuando una hoja antigua ya no la use nadie, se quita su `<link>`. Al final quedan solo `tokens.css`, `components.css` y lo propio de la app, y `app-bridge.css` se borra.

## Decisiones pendientes

- **Etiquetas de la barra inferior** (aplicado en 15.1: «Agenda» y «Equipo»; en catalán «Agenda» y «Equip», en inglés «Agenda» y «Team»). Con cinco columnas iguales y 8 px de relleno, en un móvil de 375 px cada etiqueta tiene unos 47 px: una palabra de 7 letras como mucho. «Calendario» y «Cuidadores» no caben; el sistema usa «Agenda» y «Equipo». Hay que cambiarlo también en catalán e inglés (`i18n.js`, claves `nav.*`).
- **Contraste.** El sistema garantiza 4,5:1 en todo el texto, en claro y en oscuro. El `DESIGN.md` anterior pedía 7:1 (AAA); si se quiere mantener AAA, habría que oscurecer algunos textos secundarios del sistema.

## Barras del sistema en Android

Con `@capacitor/status-bar`, pon la barra de estado del color de `background-default` (`#FFFFFF` en claro, `#1D1E1D` en oscuro) con iconos oscuros en claro y claros en oscuro. La pantalla de inicio (`capacitor.config.json`, `SplashScreen.backgroundColor`) ya es blanca.
