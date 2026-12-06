# Vacaciones 2027: APK de Android

La app web está empaquetada dentro de la APK con Capacitor. No usa Netlify.

## APK lista

`C:\portfolio\relevo\apk\Relevo.apk` (3 MB, firmada). Pásala a cada móvil Android, ábrela y permite «instalar de esta fuente» cuando Android lo pida.

## Copia de seguridad de la firma (importante)

La carpeta `firma\` contiene `vacaciones.keystore` y `keystore.properties` (con la contraseña).
**Guárdala fuera de este PC** (Drive, USB). Android solo deja actualizar una app instalada si la nueva APK está firmada con la misma clave. Si la pierdes, habría que desinstalar la app en los móviles e instalar la nueva (los datos no se pierden: están en Supabase).
No compartas esa carpeta.

## Cambiar algo de la app y generar una APK nueva

1. Edita los archivos de `..\app\` (C:\portfolio\relevo\app) (index.html, app.js…).
2. Cópialos a `www\` (todo menos `LEEME.md`, `supabase.sql`, `sw.js`, `netlify.toml`).
3. En una terminal, dentro de `relevo\android`:

```
npx cap sync android
cd android
set JAVA_HOME=C:\portfolio\.tools\jdk-21.0.13+9
gradlew assembleRelease
```

4. La APK queda en `android\app\build\outputs\apk\release\app-release.apk`.
5. Súbele 1 a `versionCode` y cambia `versionName` en `android\app\build.gradle` antes de compilar, para que Android la acepte como actualización.

## Abrirlo en Android Studio

Abre la carpeta `android\`. Android Studio usa por defecto su Java 25, que Gradle 8 no admite: en **Settings → Build Tools → Gradle → Gradle JDK** elige un JDK 17 o 21 (puede descargarlo él mismo) o apunta a `C:\portfolio\.tools\jdk-21.0.13+9`.
