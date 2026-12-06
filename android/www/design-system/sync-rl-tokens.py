# Copia relevo/ui/src/styles/tokens.css -> app/design-system/rl-tokens.css
# y duplica el bloque [data-theme="dark"] bajo prefers-color-scheme (la app usa tema «auto»).
# Uso: python app/design-system/sync-rl-tokens.py  (desde relevo/)
import re, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
src = (root/'ui/src/styles/tokens.css').read_text(encoding='utf-8')
m = re.search(r'\[data-theme="dark"\]\s*\{(.*?)\n\}', src, re.S)
head = ('/* Copia de relevo/ui/src/styles/tokens.css (@relevo/ui), la fuente de verdad del DS.\n'
        '   Generado por sync-rl-tokens.py: no editar aquí, cambia relevo/ui y vuelve a ejecutarlo. */\n')
out = head + src + '\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {' + m.group(1) + '\n  }\n}\n'
(root/'app/design-system/rl-tokens.css').write_text(out, encoding='utf-8')
print('ok', len(out))
