// Copia los CSS del sistema a la app (relevo/app)
import { copyFileSync } from 'node:fs';
const APP = process.env.RELEVO_APP || 'C:/portfolio/relevo/app';
copyFileSync('dist/relevo-tokens.css', APP + '/relevo-tokens.css');
copyFileSync('src/relevo-fluent.css', APP + '/relevo-fluent.css');
console.log('copiado a', APP);
