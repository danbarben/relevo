import { render, screen } from '@testing-library/react';
import { Calendar, CalendarLegend, describeDay } from '../src/index.js';

const legendText = (container) => [...container.querySelectorAll('.rl-legend li')].map((li) => li.textContent);

test('CalendarLegend lists the partner line by default', () => {
  const { container } = render(<CalendarLegend />);
  expect(legendText(container)).toContain('Sara');
});

test('CalendarLegend leaves the partner line out without a partner label', () => {
  const { container } = render(<CalendarLegend labels={{ partner: null }} />);
  expect(legendText(container)).not.toContain('Sara');
  expect(container.querySelectorAll('.rl-legend .rl-line--partner').length).toBe(0);
  expect(legendText(container)).toContain('Tú');
});

test('describeDay names a parent other than "Tú" instead of "tus vacaciones"', () => {
  expect(describeDay(7, 'Diciembre', { me: true })).toContain('tus vacaciones');
  expect(describeDay(7, 'Diciembre', { me: true }, { me: 'Daniel' })).toContain('vacaciones de Daniel');
});

test('Calendar passes its labels to the days and the legend', () => {
  const { container } = render(
    <Calendar year={2026} month={11} days={{ '2026-12-07': { me: true, partner: true } }} labels={{ me: 'Daniel', partner: 'Sara' }} />,
  );
  expect(screen.getByRole('button', { name: /vacaciones de Daniel, vacaciones de Sara/ })).toBeTruthy();
  expect(legendText(container)).toContain('Daniel');
});
