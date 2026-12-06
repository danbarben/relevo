import { useState } from 'react';
import { Breadcrumbs, MonthStepper, Pagination, PageDots, Stepper, NavItem } from '../../index.js';

export default {
  title: 'Molecules/Navigation',
  component: MonthStepper,
};

/** Heads every calendar. The buttons dim at the edges of the plan. */
export const MonthStepperStory = {
  name: 'MonthStepper',
  args: { month: 'Diciembre', year: 2026, canPrev: true, canNext: false },
  decorators: [(Story) => <div style={{ maxWidth: 390 }}><Story /></div>],
};

export const MonthStepperWithMenu = {
  render: () => <div style={{ maxWidth: 390 }}><MonthStepper month="Diciembre" year={2026} onMenu={() => {}} /></div>,
};

export const PaginationStory = {
  name: 'Pagination',
  render: () => {
    const [p, setP] = useState(4);
    return <Pagination count={12} page={p} onChange={setP} />;
  },
};

export const Dots = {
  render: () => {
    const [i, setI] = useState(1);
    return <PageDots count={4} current={i} onChange={setI} />;
  },
};

export const StepperStory = {
  name: 'Stepper',
  render: () => <div style={{ maxWidth: 480 }}><Stepper steps={['Tu familia', 'El cole', 'Invitar']} active={1} /></div>,
};

export const BreadcrumbsStory = {
  name: 'Breadcrumbs',
  render: () => <Breadcrumbs items={[{ label: 'Inicio', href: '#', icon: 'home' }, { label: 'Ajustes', href: '#' }, { label: 'Festivos locales' }]} />,
};

export const NavItems = {
  render: () => (
    <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start' }}>
      <nav aria-label="Menú" style={{ width: 260, display: 'grid', gap: 4 }}>
        <NavItem icon="calendar" label="Agenda" active />
        <NavItem icon="child" label="Niños" />
        <NavItem icon="bell" label="Avisos" count={3} />
        <NavItem icon="settings" label="Ajustes" />
      </nav>
      <nav aria-label="Menú compacto" style={{ display: 'flex', gap: 4 }}>
        <NavItem icon="calendar" label="Agenda" mini active />
        <NavItem icon="child" label="Niños" mini />
        <NavItem icon="plan" label="Plan" mini />
      </nav>
    </div>
  ),
};
