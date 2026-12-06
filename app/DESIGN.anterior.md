---
name: Relevo
description: Organiza el cuidado de tus hijos con tu pareja y tu familia
colors:
  violeta-accion: "#5e3bc5"
  lila-suave: "#eee8fe"
  papel-frio: "#f6f4fb"
  superficie: "#ffffff"
  superficie-hundida: "#eeeaf7"
  tinta: "#1a1530"
  tinta-suave: "#4f4866"
  linea: "#e3def0"
  borde-control: "#857da3"
  verde-tu: "#0c625b"
  frambuesa-pareja: "#185b87"
  azul-excedencia: "#185b87"
  ambar-excedencia-pareja: "#8c4107"
  festivo-ambar: "#f5d565"
  festivo-tinta: "#4a3a00"
  naranja-pendiente: "#882f08"
  naranja-pendiente-fondo: "#fbe9df"
  verde-cubierto: "#105736"
  verde-cubierto-fondo: "#dff0e6"
  verde-whatsapp: "#136434"
  rojo-aviso: "#a72116"
  noche: "#0d1117"
  noche-superficie: "#161c26"
typography:
  h1:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 700
    lineHeight: "48px"
  h2:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: "40px"
  h3:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "36px"
  h4:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: "32px"
  h5:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: "28px"
  h6:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: "24px"
  body-lg:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body-sm:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  subhead-lg:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: "24px"
  subhead-sm:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: "20px"
  caption:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
rounded:
  sm: "8px"
  md: "16px"
  lg: "24px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.violeta-accion}"
    textColor: "{colors.superficie}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "48px"
  button-whatsapp:
    backgroundColor: "{colors.verde-whatsapp}"
    textColor: "{colors.superficie}"
    rounded: "{rounded.sm}"
    height: "48px"
  card:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.md}"
    padding: "16px"
  day-cell:
    backgroundColor: "{colors.superficie-hundida}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.sm}"
  day-cell-mine:
    backgroundColor: "{colors.verde-tu}"
    textColor: "{colors.superficie}"
    rounded: "{rounded.sm}"
  day-cell-partner:
    backgroundColor: "{colors.frambuesa-pareja}"
    textColor: "{colors.superficie}"
    rounded: "{rounded.sm}"
  mode-selector:
    backgroundColor: "{colors.superficie}"
    rounded: "{rounded.pill}"
    height: "56px"
  nav-bottom:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta-suave}"
    height: "72px"
---

> **Sistema base: Fluent UI 2.** Desde la versión 10, Relevo usa el **Relevo Design System** (`C:\portfolio
elevo-design-system`), generado desde los tokens de Fluent UI 2 con la marca violeta Relevo y texto AAA. Los tokens de color, tipografía, forma, sombra, espacio y movimiento vienen de Fluent (`relevo-tokens.css`) y la capa `relevo-fluent.css` los aplica a los componentes. Lo que sigue documenta las reglas propias de Relevo; donde un valor concreto contradiga a Fluent, manda Fluent.


# Design System: Relevo

## Overview

**Creative North Star: "El tablero de relevos"**

Relevo es un tablero donde se ve de un vistazo quién coge el testigo con los niños cada día. Todo el sistema sirve a esa lectura: el calendario manda, los colores identifican a las personas, y lo que falta por cubrir se señala con una marca que no se confunde con nada más. Es una herramienta de uso diario, con el móvil en una mano, así que la prioridad es la claridad y que se pueda tocar sin pensar.

La superficie es fría y limpia (un papel gris azulado con tarjetas blancas de esquinas suaves) y deja que hablen los colores de las personas. Un único acento violeta marca la acción. El tono es cercano, no corporativo: el título del mes es grande y redondeado, los botones son amplios, y los avisos tienen deshacer. Cuando algo se mueve, es para confirmar un gesto (marcar un día, cambiar de mes, cubrir un hueco), no para decorar.

**Key Characteristics:**
- El calendario ocupa la pantalla de entrada; los controles viven en la mitad inferior, al alcance del pulgar.
- Cada persona tiene un color fijo en toda la app; nunca se reutiliza para otra cosa.
- Lo pendiente y lo cubierto se distinguen por forma (punto frente a check), no solo por color.
- Contraste AAA verificado en claro y oscuro; objetivos táctiles de 44 px o más.
- Espacios en múltiplos de 8 px.

## Colors

Una base lavanda casi neutra en claro y una noche morada en oscuro, con el violeta y el lila como acento, y una paleta de personas con significado fijo. Cada color de persona tiene versión clara y oscura con el mismo papel.

**Tema oscuro, «noche lila».** Fondo `#141026`, superficies `#1e1938` y `#2a2350`, tinta `#f2eeff` y tinta suave `#bdb4de`. El acento es lila `#c3b1ff` con texto de noche, y el lila suave `#2e2662` marca selecciones y botones tonales. La excedencia pasa a azul cielo (`#7cc4f5`) para no confundirse con el acento. Todo el texto cumple AA sobre estas superficies.

### Dónde va el color macizo
El violeta se usa macizo solo donde algo manda: la barra de la app (la marca), la pestaña activa, el día de hoy (anillo de 3 px) y la tarjeta protagonista de cada pantalla (el plan, la petición abierta), que va rellena de violeta con su contenido en la tinta del acento. El indicador del selector de marcado toma el color del modo activo: verde azulado para tus vacaciones, azul para la excedencia y ámbar para los festivos. Todo lo demás queda en superficies tranquilas, para que esos puntos se lean de un vistazo. En oscuro, la barra es lila profundo (`#2e2662`) y la tarjeta protagonista, lila claro con tinta de noche.

Cada pantalla abre con un titular H2 (32/40), y el mes del calendario va en H3.

### El rojo solo significa «sin cubrir»
Los días laborables sin cole que nadie cubre llevan un borde rojo de 1 px en la celda; el rojo (`#962121`, `#ff9b93` en oscuro) no se usa para ninguna persona ni variante, solo para esa alerta, el contador de la navegación y los botones de borrar o cerrar sesión. Las personas usan tonos claros y bien separados con texto oscuro encima (AAA): tú, verde menta (`#7ddba5`); la pareja, azul cielo (`#9cc9f2`); una tercera persona con acceso completo, lavanda (`#d6d0ef`); el resto de la familia, arena (`#e7dcc2`). Los hijos usan lila, lima, gris azulado y arena. La excedencia es el color de la persona con rayas. El borde de «sin cubrir» mide 1 px.

### Hijos, Plan y contactos
- Hijos: una tarjeta rectangular por hijo (foto, nombre y escuela) y «Añadir hijo/a». Al tocar un hijo se abre su ficha: foto editable, nombre, su escuela con todos sus datos editables y «Eliminar escuela», y su agenda con «Añadir» arriba. Al final, «Eliminar a…».
- Plan: una tarjeta por persona con los días por coger en grande; dentro, sus vacaciones bloque a bloque y la excedencia que podría pedir con su coste. Debajo, un mapa por meses de los días sin cole: cuadros verdes cubiertos, cuadros con borde rojo sin cubrir; cada mes lleva al calendario.
- Contactos: una sola tarjeta con el botón «Añadir contacto» arriba (despliega el formulario, con Cancelar) y la lista debajo.
- Desplegables: flecha propia de 16 px a 16 px del borde; los campos dejan 48 px a la derecha.

### Accesibilidad AAA
Todo el texto cumple AAA: 7:1 el normal y 4,5:1 el grande (24 px, o 18,7 px en negrita), en claro y en oscuro, y también cuando el tema se elige a mano en Ajustes. Por eso los colores de persona y de estado del tema claro son algo más oscuros que en versiones anteriores. Al cambiar de tema no hay transición, para que los dos no se mezclen.

### Plan
Arriba, el resumen en cifras. Debajo, un menú propio de tres pestañas fijo bajo la barra: Vacaciones, Sin cole y Derechos. Cada pestaña lleva su cifra («28 de 60 días», «47 días» en naranja si falta cubrir) y muestra su contenido completo, sin «Ver más». Se navega con toque o con las flechas del teclado.

### Calendario: tocar selecciona, la acción tiene nombre (v11)
Tras la prueba con usuarios (ver el documento «Relevo · Patrones de calendarios móviles»), el calendario sigue los patrones de Google Calendar, iOS y las galerías de fotos:
- Tocar un día lo **selecciona** (anillo de marca de 3 px, check en la esquina y una leve ampliación); tocar más días los suma; mantener y arrastrar selecciona un tramo. Ningún gesto aplica nada por sí solo y no hay gestos ocultos.
- Abajo, la **barra de selección** dice «N días seleccionados» y el tramo, y ofrece acciones con verbo: Vacaciones, Excedencia, Pedir cuidador (en marca), Festivo local y Ver el día. Si todos los días ya lo son, la acción pasa a «Quitar…». Sin selección, la barra explica qué hacer y muestra los contadores.
- Cada cambio se confirma con una frase completa y «Deshacer».
- Cabecera con flechas, deslizar y botón «Hoy». Leyenda en dos grupos: «Quién libra» y «Los niños»; los días sin cubrir llevan borde rojo y un «!».
- Los familiares (solo ver) al tocar un día abren su ficha.

### Introducción y primeras visitas
La introducción sale siempre la primera vez para cada persona: qué es cada pestaña, quién eres (madre/padre o familiar, con lo que implica), tus días de vacaciones, cómo se marca un día y conectar Google Calendar (opcional). Se puede volver a ver desde Ajustes. Cada pestaña (Niños, Plan, Cuidadores) explica en una tarjeta qué es la primera vez que se abre.

### Permisos
Solo la madre y el padre tienen acceso completo. El resto de la familia solo ve el calendario y los cuidadores, y edita únicamente su propio perfil: nombre, horario, compromisos y foto. También puede invitar a otros con el código. Los botones que no puede usar no se le muestran, y Supabase lo impide aunque se intente.

### Primary
- **Violeta de acción** (`#5e3bc5` en claro, `#8ea4ff` en oscuro): botones principales, pestaña activa, enlaces, foco. Es el único acento de interfaz; aparece en una o dos cosas por pantalla.
- **Violeta suave** (`#eee8fe` / `#222c4a`): fondo del elemento activo (pestaña, opción del selector), de los avisos y de la caja de confirmación.

### Secondary (personas)
- **Verde de «tú»** (`#0c625b` / `#2dd4bf`): tus vacaciones y tu avatar.
- **Frambuesa de la pareja** (`#185b87` / `#f472b6`): las vacaciones y el avatar de la otra persona adulta.
- **Azul de excedencia** (`#185b87` / `#a78bfa`): tu excedencia y la tercera persona, siempre con rayas.
- **Ámbar de excedencia de la pareja** (`#8c4107` / `#fb923c`): su excedencia, con rayas.

### Tertiary (estado del calendario)
- **Festivo ámbar** (`#f5d565` con tinta `#4a3a00`): festivos oficiales y locales.
- **Naranja pendiente** (`#882f08` / `#ff922b`): un compromiso o un hueco sin cuidador.
- **Verde cubierto** (`#105736` / `#5ad39a`): un compromiso cubierto.
- **Violeta de «sin cole»**: la barra bajo el número cuando no hay cole.

### Neutral
- **Papel frío** (`#f6f4fb` / `#0d1117`): fondo de la app.
- **Superficie** (`#ffffff` / `#161c26`): tarjetas, barra superior, navegación.
- **Superficie hundida** (`#eeeaf7` / `#1f2733`): los días del mes, botones neutros, fondos de campos pequeños.
- **Tinta** (`#1a1530` / `#e9eef5`) y **tinta suave** (`#4f4866` / `#9aa6b8`): texto principal y secundario; la tinta suave pasa 4,5:1 sobre todas las superficies.
- **Línea** (`#e3def0` / `#283141`): separadores decorativos. **Borde de control** (`#857da3` / `#6b778c`): bordes de campos y botones, siempre con 3:1 como mínimo.

### Named Rules
**La regla de la identidad fija.** El verde es siempre «tú» y la frambuesa siempre «la pareja». Ningún otro elemento usa esos tonos, para que un color en el calendario se lea sin leyenda.
**La regla de forma y color.** Un estado nunca se codifica solo con color: lo cubierto lleva un check dentro de un círculo, lo pendiente un punto; la excedencia lleva rayas; los días de la pareja llevan una esquina recortada.
**La regla del acento escaso.** El violeta marca la acción actual; si hay más de dos violetas en una pantalla, sobra uno.

## Typography

**Font:** Noto Sans en toda la app (400, 500, 600 y 700), con system-ui de respaldo. Una sola familia: la jerarquía la dan el tamaño y el peso, no el cambio de letra. Cubre bien castellano, catalán e inglés.

### Hierarchy
Todas las alturas de línea son múltiplos de 8 (o de 4 en los tamaños pequeños).
- **H1** (700, 40/48): reservado a portadas (bienvenida).
- **H2** (700, 32/40): mensajes grandes de una sola idea.
- **H3** (700, 28/36): título de la introducción y del acceso.
- **H4** (700, 24/32): título de pantalla y el mes sobre el calendario.
- **H5** (700, 20/28): mensaje principal de una tarjeta, nombre en el perfil y marca.
- **H6** (700, 18/24): títulos de estados vacíos y de bloques secundarios.
- **Subtítulo 16** (700, 16/24): títulos de tarjeta. **Subtítulo 14** (700, 14/20): etiquetas de campo y títulos de grupo.
- **Cuerpo 16** (400, 16/24): texto corrido y lo que se escribe en los campos. **Cuerpo 14** (400, 14/20): textos de apoyo.
- **Leyenda 12** (400, 12/16): contadores, pestañas, etiquetas de prioridad y notas. Es el mínimo; solo las cifras de la vista del año bajan de ahí, como dato en miniatura.

En CSS son los tokens `--t-h1` … `--t-h6`, `--t-b1`, `--t-b2`, `--t-s1`, `--t-s2` y `--t-cap`.

### Named Rules
**La regla de los números alineados.** Todo número que se compara (días, contadores, horas) usa cifras tabulares.
**La regla del tamaño mínimo.** Ningún texto baja de 12 px; lo que no cabe se abrevia o se pliega, no se encoge.

## Layout

Una sola columna estrecha (máx. 864 px, el calendario a 520 px) centrada, con 16 px de margen lateral y respeto de las zonas seguras del móvil. La estructura es siempre la misma: barra superior fija (nombre y personas), contenido, y abajo el selector de marcado (solo en Calendario) y la navegación de 5 pestañas (3 para familiares).

El ritmo vertical se mide en múltiplos de 8 px: 8 dentro de un grupo, 16 entre elementos de una tarjeta, 24 entre bloques y 32 entre secciones. El 4 solo se usa como medio paso dentro de un componente. En la vista del mes, el tamaño de las celdas es cuadrado y crece para que el mes entero quepa en la pantalla sin desplazarse.

### Named Rules
**La regla del pulgar.** Toda acción frecuente está en la mitad inferior de la pantalla; arriba solo hay identidad y lectura.
**La regla de los 44.** Ningún control táctil mide menos de 44 px por lado (los días del calendario, unos 43 px, son la excepción asumida y están separados 4 px).

## Elevation & Depth

Una mezcla contenida: las superficies se separan sobre todo por tono y por una línea fina, y solo lo que flota (selector inferior, desplegable de personas, ficha del día, avisos) lleva sombra. En oscuro, las sombras se atenúan y el contraste lo da el tono.

### Shadow Vocabulary
- **Tarjeta en reposo** (`0 1px 2px rgba(17,24,39,.05), 0 8px 16px rgba(17,24,39,.06)`): tarjetas y meses; apenas se percibe.
- **Flotante** (`0 8px 24px rgba(17,24,39,.12)`): selector inferior.
- **Superpuesto** (`0 16px 40px rgba(17,24,39,.2)`): desplegable de personas; la ficha del día usa `0 -16px 40px rgba(0,0,0,.24)`.

### Named Rules
**La regla de la sombra con función.** Una sombra solo aparece si el elemento se separa del contenido que tiene debajo. Las tarjetas en reposo no deben «levantarse».

## Shapes

Esquinas suaves en tres escalas: 8 px para controles y días, 16 px para tarjetas y campos agrupados, 24 px para el mes y la ficha del día. Los selectores y los avatares son píldoras y círculos completos. Los iconos son trazos de 1,8 px con extremos redondeados, nunca rellenos.

El patrón de rayas diagonales a 45° significa siempre «excedencia, sin sueldo». La esquina recortada arriba a la izquierda de una celda significa «día de otra persona».

## Components

### Buttons
- **Shape:** esquina de 8 px, alto mínimo de 48 px (44 en los pequeños).
- **Primary:** fondo violeta, texto blanco (en oscuro, violeta claro con texto de noche). Una por zona.
- **Secondary (tonal):** fondo violeta suave y texto violeta oscuro, sin borde. Así no se confunde con un campo.
- **Text button:** sin fondo, texto violeta de 14 en negrita con icono de 20 px; para acciones ligeras como «Cambiar foto». Al pasar por encima toma el fondo violeta suave.
- **Destructive:** botón de texto en rojo de aviso («Eliminar escuela»).
- **WhatsApp:** fondo verde `#136434` (verde claro en oscuro), solo para pedir ayuda por ese canal.
- **Pulsado:** se hunde a 0,95. **Foco:** contorno violeta de 2 px con 2 px de separación.

### Cards / Containers
- **Corner Style:** 16 px. **Background:** superficie. **Border:** 1 px de línea.
- **Internal Padding:** 16 px. Las tarjetas destacadas («hero») llevan un borde en degradado violeta–verde de 2 px.

### Inputs / Fields
- **Label:** siempre encima del campo, en subtítulo de 14 en negrita y color de tinta, separada 8 px. Nunca al lado.
- **Width:** el campo ocupa todo el ancho de su contenedor; los pares de campos se apilan en una columna.
- **Style:** fondo hundido (`--field`), línea fina alrededor y un borde inferior de 2 px en color de control. Esquinas de 8 px arriba y 4 px abajo, alto de 48 px y texto de 16 px (evita el zoom del móvil). Ese borde inferior y el fondo hundido lo distinguen de cualquier botón.
- **Focus:** el borde inferior pasa a violeta y engorda a 4 px.
- **Ritmo:** 16 px entre campos de un formulario.

### Foto de perfil
Avatar de 80 px con una insignia de lápiz violeta de 32 px en la esquina, y al lado el botón de texto «Cambiar foto» con el mismo lápiz. Los dos abren el selector de imagen.

### Contactos
La prioridad de cada contacto es una etiqueta encima del nombre («Prioridad 1»). La primera va en violeta relleno y el resto en violeta suave. Las flechas cambian el orden.

### Navigation
- Barra inferior de 72 px con icono de 24 px y etiqueta siempre visible. La pestaña activa tiene píldora violeta suave y el icono da un salto corto al activarse. La insignia naranja cuenta los compromisos sin cubrir.

### Selector de marcado (componente de firma)
Control segmentado de tres opciones (Vacaciones, Excedencia, Festivo) con un indicador que se desliza con un pequeño rebote y se dimensiona midiendo el botón pulsado. Cada opción lleva su contador con etiqueta («23 de 23 días»).

### Celda de día (componente de firma)
Cuadrada, hundida por defecto; el color de la persona la rellena. Una barra inferior violeta indica sin cole (entera: todos los hijos; corta: algunos). Un punto naranja o un check en círculo, arriba a la derecha, indica el estado del cuidado.

### Ficha del día
Hoja inferior con cierre en la cabecera. Lo primero es el estado de cada niño (cubierto o sin nadie); debajo, un botón principal para pedir cuidador; los adultos quedan plegados.

### Árbol familiar
Árbol ramificado por generaciones: los abuelos arriba, los padres y los tíos en medio, los niños abajo. Cada pariente se coloca en el lado del padre o la madre por quien viene («Tía por parte de Ana»); ese lado se elige al añadir el contacto o en el perfil del familiar. Las líneas unen a la pareja, bajan hasta los niños y agrupan a los hermanos de cada lado bajo sus padres. Canguros y personas sin lado van debajo, en «Más cuidadores».
- Quien tiene cuenta en Relevo lleva su color; los contactos sin cuenta, un anillo de contorno.
- **Movimiento:** la primera vez se descubre por generaciones (niños, padres, tíos, abuelos y el resto, con 320 ms entre cada una) y las líneas se dibujan a la vez. Quien se une a la familia después aparece con la etiqueta «Nuevo» y un pulso verde. Con movimiento reducido todo aparece sin animar.

### Calendarios desde imagen o PDF
En cada escuela, el botón tonal «Subir imagen o PDF» lee el archivo en el propio móvil: pdf.js saca el texto de los PDF y Tesseract reconoce capturas y PDF escaneados. El texto se pega en el campo de fechas para revisarlo, y las fechas encontradas pasan a la lista de revisión de siempre. La primera vez descarga las librerías y necesita conexión.

## Do's and Don'ts

### Do:
- **Do** poner cada acción frecuente en la mitad inferior de la pantalla.
- **Do** usar los colores de persona solo para personas y las rayas solo para excedencia.
- **Do** distinguir cada estado por forma además de por color.
- **Do** dar al texto 4,5:1 de contraste (3:1 si es grande) y a los bordes de control 3:1, en claro y en oscuro.
- **Do** ofrecer «Deshacer» tras cualquier cambio que borre o cambie varios días, y pedir confirmación antes de una excedencia.
- **Do** medir en múltiplos de 8 px.

### Don't:
- **Don't** usar la frambuesa o el verde de las personas para estados o decoración.
- **Don't** añadir ilustraciones al calendario ni a las cabeceras: el calendario es el protagonista.
- **Don't** animar nada que no confirme un gesto; todo movimiento se desactiva con «reducir movimiento».
- **Don't** apilar más de cuatro opciones visibles en una decisión; agrupa o pliega.
- **Don't** meter en una pantalla de ajustes más de un grupo sin plegar.
- **Don't** enseñar el motivo de una ocupación privada a otra persona: solo «ocupado» y la hora.
