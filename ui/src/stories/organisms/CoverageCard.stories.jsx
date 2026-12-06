import { CoverageCard } from '../../index.js';

const KIDS = [{ name: 'Lía', person: 'kid' }, { name: 'Teo', person: 'kid' }];
const ABUELA = [{ name: 'La abuela', person: 'person3' }];
const SARA = [{ name: 'Sara Ruiz', person: 'partner' }];

const EXAMPLES = {
  covered: { title: 'La abuela se queda con Lía y Teo', dates: 'Del 23 al 25 de diciembre', people: ABUELA, note: 'La abuela', actions: [{ label: 'Enviar evento', startIcon: 'calendar' }, { label: 'Quitar', variant: 'tertiary' }] },
  uncovered: { title: 'Nadie se queda con Lía y Teo', dates: '31 de diciembre', people: KIDS, note: 'Lía y Teo', actions: [{ label: 'Pedir cuidador', variant: 'primary', startIcon: 'user-plus' }] },
  asking: { title: 'Has pedido a la abuela que se quede', dates: 'Del 30 al 31 de diciembre', people: ABUELA, note: 'Enviado hace 2 h', actions: [{ label: 'Recordar', startIcon: 'bell' }, { label: 'Cancelar', variant: 'tertiary' }] },
  asked: { title: 'Sara te pide que recojas a Lía y Teo', dates: 'Viernes 18 de diciembre, 16:30', people: SARA, note: 'Sara Ruiz', actions: [{ label: 'Aceptar', variant: 'primary' }, { label: 'No puedo' }] },
};

export default {
  title: 'Organisms/CoverageCard',
  component: CoverageCard,
  args: { status: 'covered', ...EXAMPLES.covered },
  argTypes: { status: { control: 'inline-radio', options: ['covered', 'uncovered', 'asking', 'asked'] } },
  render: (args) => <div style={{ maxWidth: 390 }}><CoverageCard {...args} /></div>,
};

export const Playground = {};

/** The four statuses share one order: label top right, title, dates, people, actions. */
export const AllStatuses = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxWidth: 390 }}>
      {Object.entries(EXAMPLES).map(([status, ex]) => <CoverageCard key={status} status={status} {...ex} />)}
    </div>
  ),
};

export const Covered = { args: { status: 'covered', ...EXAMPLES.covered } };
export const Uncovered = { args: { status: 'uncovered', ...EXAMPLES.uncovered } };
export const Asking = { args: { status: 'asking', ...EXAMPLES.asking } };
export const Asked = { args: { status: 'asked', ...EXAMPLES.asked } };
