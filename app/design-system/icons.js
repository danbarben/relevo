/* Relevo Design System · iconos (rejilla de 24 px, trazo de 2 px, currentColor) */
(function (w) {
  var ICONS = {
  "check": "M5 12.5l4.5 4.5L19 7.5",
  "close": [
    "M6 6l12 12",
    "M18 6L6 18"
  ],
  "plus": [
    "M12 5v14",
    "M5 12h14"
  ],
  "minus": "M5 12h14",
  "chevron-down": "M6 9l6 6 6-6",
  "chevron-up": "M6 15l6-6 6 6",
  "chevron-right": "M9 6l6 6-6 6",
  "chevron-left": "M15 6l-6 6 6 6",
  "search": [
    "M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z",
    "M15.5 15.5L20 20"
  ],
  "info": [
    "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z",
    "M12 11v5",
    "M12 7.5v.5"
  ],
  "warning": [
    "M12 4L2.5 20h19L12 4z",
    "M12 10v4",
    "M12 17v.5"
  ],
  "error": [
    "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z",
    "M9 9l6 6",
    "M15 9l-6 6"
  ],
  "success": [
    "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z",
    "M8 12.5l2.7 2.7L16 10"
  ],
  "calendar": [
    "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
    "M4 10h16",
    "M8 3v4",
    "M16 3v4"
  ],
  "user": [
    "M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8z",
    "M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"
  ],
  "eye": [
    "M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z",
    "M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z"
  ],
  "eye-off": [
    "M4 4l16 16",
    "M10.6 5.6c.5-.1.9-.1 1.4-.1 6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.7 3.5",
    "M6.6 6.6C4 8.3 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.7 0 3.2-.5 4.4-1.2",
    "M9.9 9.9a3 3 0 0 0 4.2 4.2"
  ],
  "mail": [
    "M3.5 6.5h17v11h-17z",
    "M4 7l8 6 8-6"
  ],
  "users": [
    "M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z",
    "M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5",
    "M16 5.5a3 3 0 0 1 0 6",
    "M18 15c2 .5 3 2 3.5 4"
  ],
  "menu": [
    "M4 7h16",
    "M4 12h16",
    "M4 17h16"
  ],
  "home": [
    "M4 11l8-7 8 7",
    "M6 9.5V20h12V9.5"
  ],
  "star": "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z",
  "settings": [
    "M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z",
    "M12 2.5v3",
    "M12 18.5v3",
    "M2.5 12h3",
    "M18.5 12h3",
    "M5.3 5.3l2.1 2.1",
    "M16.6 16.6l2.1 2.1",
    "M5.3 18.7l2.1-2.1",
    "M16.6 7.4l2.1-2.1"
  ],
  "more": [
    "M5.5 12h.01",
    "M12 12h.01",
    "M18.5 12h.01"
  ],
  "relay": [
    "M9 18.5A6.5 6.5 0 0 1 7.5 8",
    "M5 6.5h4v4",
    "M15 5.5A6.5 6.5 0 0 1 16.5 16",
    "M19 17.5h-4v-4"
  ],
  "trash": [
    "M4 7h16",
    "M9 7V4h6v3",
    "M6 7l1 13h10l1-13"
  ],
  "edit": [
    "M4 20h4L19 9l-4-4L4 16v4z",
    "M13.5 6.5l4 4"
  ],
  "bell": [
    "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z",
    "M10 20.5h4"
  ],
  "logout": [
    "M14 4h5v16h-5",
    "M10 8l-4 4 4 4",
    "M6 12h10"
  ],
  "upload": [
    "M12 16V4",
    "M7 9l5-5 5 5",
    "M4 17v3h16v-3"
  ],
  "filter": "M4 5h16l-6 7.5V19l-4-2v-4.5z",
  "sun": [
    "M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z",
    "M12 2v2",
    "M12 20v2",
    "M2 12h2",
    "M20 12h2"
  ],
  "child": [
    "M12 3.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z",
    "M7 21v-5l-2-3 4-2h6l4 2-2 3v5"
  ],
  "plan": [
    "M8 4h8v3H8z",
    "M6 5.5H5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1h-1",
    "M8 12l2 2 4-4",
    "M8 17h8"
  ],
  "school": [
    "M3 9l9-5 9 5-9 5z",
    "M7 11.5V16c1.5 1.5 3 2 5 2s3.5-.5 5-2v-4.5",
    "M21 9v5"
  ]
};
  /* rlIcon('calendar', 24) devuelve el <svg> como texto; añade title para un icono con significado propio. */
  function rlIcon(name, size, title) {
    var d = [].concat(ICONS[name] || []); size = size || 20;
    return '<svg class="rl-icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"' +
      (title ? ' role="img"><title>' + title + '</title>' : ' aria-hidden="true">') + d.map(function (p) { return '<path d="' + p + '"/>'; }).join('') + '</svg>';
  }
  w.RelevoIcons = ICONS; w.rlIcon = rlIcon;
})(window);
