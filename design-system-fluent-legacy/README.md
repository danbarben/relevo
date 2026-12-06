# Relevo Design System

El sistema de diseño de Relevo, construido sobre **Fluent UI 2** de Microsoft.

- Fuente: el repo de Fluent clonado en `C:\portfolio\fluentui` (paquete `@fluentui/tokens`). **No se modifica**: este paquete lo lee y genera los tokens de Relevo.
- Marca: violeta Relevo `#5e3bc5`, convertido en la rampa de 16 tonos de Fluent (`BrandVariants`, 10…160, el 80 es el principal).
- Temas: claro y oscuro con `createLightTheme` / `createDarkTheme` de Fluent.
- Accesibilidad: **AAA**. El generador comprueba cada color de texto contra los fondos 1–4 y, si Fluent lo deja por debajo de 7:1, lo ajusta (solo la luminosidad, el tono se mantiene). La lista de ajustes sale en la consola al construir.

## Uso

```
npm install
npm run build
```

`npm run build` genera:

| Archivo | Qué es |
|---|---|
| `dist/relevo-tokens.css` | Todas las variables de Fluent (`--colorBrandBackground`, `--fontSizeBase400`, `--shadow4`…) con la marca Relevo, en claro y oscuro (`prefers-color-scheme` y `[data-theme]`). |
| `dist/tokens.json` | Los mismos valores en JSON, más la rampa de marca y los estilos tipográficos. |
| `src/relevo-fluent.css` | La capa de la app: traduce los tokens de Relevo a los de Fluent y ajusta botones, campos, tarjetas, navegación y etiquetas a la anatomía de Fluent 2. |

Y copia `relevo-tokens.css` y `relevo-fluent.css` a la app (`C:\portfolio\relevo\app`, o la ruta de `RELEVO_APP`). Para actualizar a una versión nueva de Fluent: `git pull` en el repo de Fluent y `npm run build`.

## Decisiones

- **Tipografía** (2026-12): H1 y H2 en **Abril Fatface** (peso 400, el único que tiene; el navegador no la engorda: `font-synthesis-weight: none`), todo lo demás en **Lato**. Tamaños de la rampa de Fluent: Caption 12/16, Body 14/20 y 16/22, Subtitle 20/28, Title 24/32 · 28/36 · 32/40, Large title 40/52.
- **Aspecto** (2026-12): fondo en degradado suave (lila y azul en claro; noche con brillo violeta en oscuro), tarjetas de cristal (`--card-surface`, `--card-blur`, `--card-border`, `--shadow-soft`), radios grandes (`--radius-control` 16, `--radius-card` 28, `--radius-sheet` 32) y botones, segmentos y barra inferior en píldora. Vive en `design-system/tokens.css` y `app-skin.css` de la app.
- **Forma**: controles con `borderRadiusMedium` (4 px), tarjetas con `borderRadiusXLarge` (8 px), sombras `shadow4` / `shadow8` / `shadow16`.
- **Espacio**: tokens de Fluent `spacingHorizontalXS…XXXL` (4, 8, 16, 24, 32).
- **Personas**: colores de la paleta compartida de Fluent (`Background2`), con el texto principal encima: tú `LightGreen`, pareja `Blue`, tercera persona `Lavender`, resto de la familia `Platinum`; hijos `Purple`, `Gold`, `Teal`. Festivos `Marigold`.
- **Rojo**: solo para «sin cubrir», borrar y cerrar sesión (`colorPaletteRedForeground1`, ajustado a AAA).
- **Táctil**: los controles miden al menos 44 px de alto aunque Fluent use 32 en escritorio.
- **Oscuro morado**: en el tema oscuro, los grises de Fluent (fondos, bordes y, muy levemente, textos) toman el tono violeta de la marca con la misma luminosidad. El fondo queda en `#1e1b35`, las tarjetas en `#282540` y las celdas del calendario en `#3c3956`. El ajuste AAA se aplica después, así que el contraste se mantiene.
- **Oscuro moderno**: las tarjetas se separan por tono, sin bordes ni sombras; la barra superior se funde con el fondo; la navegación inferior y el selector flotan con cristal translúcido; las personas usan los tonos pastel de la paleta de Fluent (`Foreground2`) con texto oscuro.
- **Forma**: tarjetas a 12 px (`borderRadius2XLarge`), controles y días a 8 px (`borderRadiusXLarge`).
- **Badge**: círculo de 20 px, número centrado (altura de línea 1, cifras tabulares).
- **Icono**: `icons/icon.svg` en la app; degradado violeta de marca (`#7e6dd9 → #5e3bc5 → #3a1c84`) con las dos flechas del relevo en blanco y lila alrededor de los niños.
