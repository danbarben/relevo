/* Guarda la app en el móvil para que abra sin conexión. Los datos (Supabase) nunca se guardan aquí. */
var CACHE = "relevo-v88";
var SHELL = ["./", "index.html", "fonts/fonts.css", "fonts/castoro-normal-latin.woff2", "fonts/castoro-normal-latin-ext.woff2", "fonts/castoro-italic-latin.woff2", "fonts/castoro-italic-latin-ext.woff2", "fonts/epilogue-normal-latin.woff2", "fonts/epilogue-normal-latin-ext.woff2", "design-system/rl-tokens.css", "design-system/tokens.css", "design-system/components.css", "design-system/app-bridge.css", "design-system/app-skin.css", "design-system/ds-spec.css", "design-system/icons.js", "relevo-tokens.css", "relevo.css", "relevo-fluent.css", "relevo-palette.css", "app.js", "i18n.js", "config.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/art-relay.png", "icons/art-school.png", "icons/art-days.png", "icons/art-kids.png", "icons/art-care.png",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.hostname.endsWith("supabase.co")) return;
  /* la app: primero la red (así llegan las actualizaciones) y, sin conexión, la copia guardada */
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); return res;
    }).catch(function () { return caches.match(req).then(function (r) { return r || caches.match("index.html"); }); }));
    return;
  }
  /* librerías y fuentes: primero la copia guardada */
  e.respondWith(caches.match(req).then(function (r) {
    return r || fetch(req).then(function (res) {
      var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); return res;
    });
  }));
});
