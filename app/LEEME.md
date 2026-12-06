# Vacaciones 2027 en familia: cómo instalarla en vuestros móviles

Son tres pasos y solo se hacen una vez. Todo es gratis.

## 1. Crear la base de datos (Supabase, unos 10 minutos)

1. Entra en https://supabase.com, crea una cuenta y pulsa **New project**. Ponle un nombre (por ejemplo `vacaciones`), elige una contraseña para la base de datos (guárdala, no la necesita la app) y la región **West EU**.
2. Cuando esté listo, ve a **SQL Editor → New query**, pega todo el contenido de `supabase.sql` y pulsa **Run**. Debe decir *Success*.
3. Ve a **Authentication → Sign In / Providers → Email** y desactiva **Confirm email**. Así podéis entrar nada más crear la cuenta, sin esperar un correo. (Si prefieres dejarlo activo, funciona igual: cada uno tendrá que pulsar el enlace del correo una vez.)
4. Ve a **Project Settings → API** y copia dos valores:
   - **Project URL** (algo como `https://abcd1234.supabase.co`)
   - **anon public** key (una clave larga que empieza por `eyJ`)
5. Abre `config.js` y pégalos entre las comillas:

```js
window.APP_CONFIG = {
  supabaseUrl: "https://abcd1234.supabase.co",
  supabaseAnonKey: "eyJ..."
};
```

La clave *anon* es pública por diseño: lo que protege vuestros datos son las reglas de `supabase.sql`, que solo dejan ver y cambiar los datos a los miembros de vuestra familia.

## 2. Publicar la app (Netlify, unos 2 minutos)

1. Entra en https://app.netlify.com/drop (con tu cuenta de Netlify).
2. Arrastra **la carpeta `relevo\app` entera** a la página.
3. Netlify te da una dirección del tipo `https://nombre-raro.netlify.app`. En **Site configuration → Change site name** puedes cambiarla, por ejemplo a `vacaciones-familia.netlify.app`.

Cada vez que haya una versión nueva, vuelve a arrastrar la carpeta en **Deploys**. Los móviles la reciben solos.

## 3. Generar la APK (PWABuilder, unos 5 minutos)

1. Entra en https://www.pwabuilder.com, pega la dirección de Netlify y pulsa **Start**.
2. Pulsa **Package for stores → Android → Generate Package**. Deja las opciones por defecto.
3. Descarga el `.zip`. Dentro hay un archivo `.apk` (para instalar directamente) y otros para Google Play que no necesitáis.
4. Pasa el `.apk` a cada móvil (por WhatsApp a ti mismo, Google Drive o cable) y ábrelo. Android pedirá permiso para **instalar apps de origen desconocido** la primera vez: acéptalo para esa app.

> Si prefieres no usar la APK, también podéis abrir la dirección de Netlify en Chrome y pulsar **⋮ → Instalar app**. El resultado es el mismo.

## Primer uso

- **Tú**: abre la app, pulsa **Crear cuenta nueva** con tu email y una contraseña, y luego **Crear familia**. Se crea con los festivos de Catalunya 2027 y el calendario escolar oficial, y tu plan de vacaciones se coloca solo.
- **Tu mujer**: instala la app, crea su cuenta y elige **Unirme** con el código de 8 letras que verás en **Ajustes → Tu pareja** (el botón **Enviar invitación** se lo manda por WhatsApp). Su plan se coloca solo, turnándose con el tuyo.
- En **Escuelas**, añade cada escuela con el nombre de vuestro hijo y pega el texto de su circular de calendario. La app reconoce fechas en castellano y catalán: «del 20 al 29 de marzo», «3, 4 y 5 de mayo», «del 22 de juny al 7 de setembre», «15/02/2027».

## Qué hay en la carpeta

| Archivo | Para qué |
|---|---|
| `index.html`, `app.js` | La app |
| `config.js` | Tus dos valores de Supabase |
| `manifest.webmanifest`, `sw.js`, `icons/` | Lo que la hace instalable y que abra sin conexión |
| `supabase.sql` | Las tablas y reglas de seguridad, para pegar una vez en Supabase |
| `netlify.toml` | Para que las actualizaciones lleguen sin quedarse en caché |

Sin conexión, la app abre con lo último guardado; los cambios que hagas se envían al volver la conexión.

---

## Actualización v2: agenda de los niños, familia y Google Calendar

### 1. SQL nuevo (una vez)
En Supabase → **SQL Editor → New query**, pega todo `supabase-v2.sql` y pulsa **Run**. Añade:
- el papel de cada miembro (padre/madre o familiar),
- que la nómina solo la vean los padres,
- el espacio privado para las fotos de perfil.

### 2. Google Calendar (función «ics»)
En una terminal, dentro de la carpeta `relevo\app`:

```
npx supabase login
npx supabase link --project-ref uwmxhsgsmodffjksvfth
npx supabase functions deploy ics --no-verify-jwt
```

`--no-verify-jwt` es necesario porque Google Calendar descarga el enlace sin iniciar sesión; la función solo responde a quien tenga el enlace secreto de vuestra familia.
Luego, en la app: **Ajustes → Google Calendar → Crear enlace → Añadir a Google Calendar**.

### 3. Familiares
Abuelos, tíos o la canguro instalan Relevo, crean su cuenta, se unen con el código de familia y eligen su papel en la bienvenida. Ven la agenda de los niños y responden «Puedo / No puedo» cuando les pedís ayuda desde la app. No ven nóminas ni pueden cambiar vuestros días.


## Actualización v3: permisos de la familia

En Supabase → SQL Editor, pega `supabase-v3.sql` y pulsa Run. Desde entonces, quien se une con el código entra con acceso de solo ver. Para dar acceso completo a tu pareja, ve a Ajustes → Familia y pulsa «Dar acceso completo» junto a su nombre.

## Años y citas médicas de Google Calendar (v10.4)

- **Otros años**: en el calendario, las flechas del mes pasan de diciembre a enero del año siguiente (y al revés); en la vista del año hay flechas de año. Se puede ver de 2020 a 2035. Los festivos de cada año se calculan solos (fijos, Viernes Santo y Lunes de Pascua) salvo que la familia haya guardado los suyos para ese año. Las escuelas sin calendario de ese año simplemente no marcan días sin cole.
- **Citas médicas**: en Ajustes → Google Calendar → «Citas médicas desde tu Google Calendar», pega la *Dirección secreta en formato iCal* de tu calendario (Google Calendar en la web → Configuración → tu calendario → Integrar el calendario). Se guarda solo en ese móvil. La app la lee al abrirse (como mucho cada 6 horas) o con «Importar ahora». Las citas con palabras como médico, metge, pediatra, CAP, ambulatorio, vacuna, dentista, hospital, revisión médica, analítica… se marcan como «Médico»: en la agenda del hijo si su nombre aparece en la cita y, si no, en tus compromisos. No se duplican al volver a importar. Funciona en la app de Android; desde el navegador Google lo bloquea.

## v12: peticiones en la app, límites de la familia, eliminar cuenta y avisos push

### 1. Ejecuta `supabase-v4.sql` (obligatorio)
Supabase → SQL Editor → New query → pega el archivo → Run. Incluye todo lo de v3 (no pasa nada si ya lo habías ejecutado) y añade:
- Quien se une con el código entra con **solo ver**; como mucho **2 personas con acceso completo** por familia (lo comprueba el servidor).
- Los padres pueden **quitar a alguien de la familia** (Ajustes → Familia).
- Los familiares responden **«Puedo / No puedo»** a las peticiones dirigidas a ellos, y nada más.
- La tabla `push_tokens` para los avisos.

Si ahora mismo hay alguien con acceso completo que no debería (por ejemplo, una segunda cuenta), ve a Ajustes → Familia → «Quitar acceso» o «Quitar de la familia».

### 2. Funciones del servidor
`notify` (avisos push) y `delete-account` (eliminar cuenta). Desde esta carpeta:
```
npx supabase functions deploy notify --project-ref <tu-proyecto> --use-api
npx supabase functions deploy delete-account --project-ref <tu-proyecto> --use-api
```

### 3. Avisos push (Firebase), una sola vez
1. https://console.firebase.google.com → **Crear proyecto** (sin Analytics hace falta nada más).
2. **Añadir app → Android**, nombre del paquete `app.vacaciones.familia`. Descarga **google-services.json** y cópialo en `C:\portfolio\relevo\android\android\app\`.
3. Firebase → ⚙ Configuración del proyecto → **Cuentas de servicio → Generar nueva clave privada**. Se descarga un JSON (no lo compartas).
4. Supabase → Edge Functions → **Secrets** → nuevo secreto `FCM_SERVICE_ACCOUNT` con **todo el contenido** de ese JSON.
5. En `config.js` cambia `push: false` por `push: true` y vuelve a compilar la APK.
Al abrir la app, Android pedirá permiso para avisos. A partir de ahí, a quien se le pide ayuda le llega un aviso, y a quien la pidió, la respuesta.
