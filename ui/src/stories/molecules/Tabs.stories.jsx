import { Tabs } from '../../index.js';

export default {
  title: 'Molecules/Tabs',
  component: Tabs,
  args: {
    label: 'Resumen',
    tabs: [
      { value: 'vac', label: 'Vacaciones', count: '28 de 60', content: 'Has usado 28 de tus 60 días.' },
      { value: 'school', label: 'Sin cole', count: 47, alert: true, content: '47 días sin cole este curso; 3 sin cubrir.' },
      { value: 'rights', label: 'Derechos', content: 'Permisos a los que tienes derecho este año.' },
    ],
  },
};

export const Playground = {};
