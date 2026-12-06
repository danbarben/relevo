import { render, screen, fireEvent, within } from '@testing-library/react';
import { InviteCode, AllowanceSummary, WeekSchedule, CareCircle, WEEKDAYS } from '../src/index.js';
import { expectAccessible } from './a11y.js';

describe('InviteCode', () => {
  test('spells the code out in its aria-label and offers Compartir and Copiar código', async () => {
    const onShare = vi.fn();
    const onCopy = vi.fn();
    const { container } = render(<InviteCode code="AB12CD" onShare={onShare} onCopy={onCopy} />);
    const code = screen.getByLabelText('A B 1 2 C D');
    expect(code.textContent).toBe('AB12CD');
    expect(screen.getByRole('heading', { name: 'Código de familia' })).toBeTruthy();
    expect(screen.getByText('Quien lo escriba al entrar en Relevo se une a vuestra familia.')).toBeTruthy();
    const share = screen.getByRole('button', { name: 'Compartir' });
    const copy = screen.getByRole('button', { name: 'Copiar código' });
    expect(share.classList.contains('rl-btn--primary')).toBe(true);
    expect(copy.classList.contains('rl-btn--secondary')).toBe(true);
    expect(share.parentElement.classList.contains('rl-actions')).toBe(true);
    fireEvent.click(share);
    fireEvent.click(copy);
    expect(onShare).toHaveBeenCalledWith('AB12CD');
    expect(onCopy).toHaveBeenCalledWith('AB12CD');
    await expectAccessible(container);
  });

  test('takes a custom title and description', () => {
    render(<InviteCode code="XY9" title="Invita a tu pareja" description="Pásale este código." />);
    expect(screen.getByRole('heading', { name: 'Invita a tu pareja' })).toBeTruthy();
    expect(screen.getByText('Pásale este código.')).toBeTruthy();
    expect(screen.getByLabelText('X Y 9')).toBeTruthy();
  });
});

describe('AllowanceSummary', () => {
  test('shows the days left, a progress bar for used + planned and a legend', async () => {
    const { container } = render(<AllowanceSummary total={22} used={8} planned={4} />);
    expect(screen.getByText('10 días libres de 22')).toBeTruthy();
    const bar = screen.getByRole('progressbar');
    expect(bar.getAttribute('aria-valuenow')).toBe(String(Math.round((12 / 22) * 100)));
    expect(bar.getAttribute('aria-valuetext')).toBe('12 de 22');
    expect(screen.getByText('8 usados')).toBeTruthy();
    expect(screen.getByText('4 planificados')).toBeTruthy();
    expect(screen.queryByText('Sin días')).toBeNull();
    await expectAccessible(container);
  });

  test('one day left reads in the singular', () => {
    render(<AllowanceSummary total={22} used={20} planned={1} />);
    expect(screen.getByText('1 día libre de 22')).toBeTruthy();
  });

  test('no days left shows a warning Label "Sin días"', async () => {
    const { container } = render(<AllowanceSummary total={22} used={18} planned={4} />);
    expect(screen.getByText('0 días libres de 22')).toBeTruthy();
    const label = screen.getByText('Sin días').closest('.rl-label');
    expect(label.classList.contains('rl-label--warning')).toBe(true);
    await expectAccessible(container);
  });

  test('never reports negative days or an overfull bar', () => {
    render(<AllowanceSummary total={10} used={9} planned={4} />);
    expect(screen.getByText('0 días libres de 10')).toBeTruthy();
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('100');
  });

  test('autonomo shows an info Alert and no progress', async () => {
    const { container } = render(<AllowanceSummary total={22} used={3} planned={0} autonomo />);
    const status = screen.getByRole('status');
    expect(status.textContent).toContain('Como autónomo no tienes días de vacaciones que contar');
    expect(screen.queryByRole('progressbar')).toBeNull();
    expect(screen.queryByText(/días libres/)).toBeNull();
    await expectAccessible(container);
  });
});

describe('WeekSchedule', () => {
  const days = [
    { weekday: 1, from: '9:00', to: '17:00' },
    { weekday: 2, from: '09:00', to: '17:00' },
    { weekday: 3, from: '9:00', to: '14:00' },
    { weekday: 4, from: '9:00', to: '17:00' },
    { weekday: 5, from: '8:00', to: '15:00' },
    { weekday: 6, off: true },
    { weekday: 7, off: true },
  ];

  test('lists the 7 days Monday first, with hours or "Libre"', async () => {
    const { container } = render(<WeekSchedule days={days} />);
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items).toHaveLength(7);
    expect(items.map((li) => li.querySelector('.rl-listitem__title').textContent)).toEqual(WEEKDAYS);
    expect(WEEKDAYS[0]).toBe('Lunes');
    expect(WEEKDAYS[6]).toBe('Domingo');
    expect(items[0].textContent).toContain('9:00 – 17:00');
    expect(items[1].textContent).toContain('9:00 – 17:00');
    expect(items[6].textContent).toContain('Libre');
    await expectAccessible(container);
  });

  test('a day missing from the array reads "Libre"; weekday 0 is Sunday', () => {
    render(<WeekSchedule days={[{ weekday: 0, from: '10:00', to: '12:00' }]} />);
    const items = screen.getAllByRole('listitem');
    expect(items[0].textContent).toContain('Libre');
    expect(items[6].textContent).toContain('10:00 – 12:00');
  });

  test('with onEdit each day is a button that passes its weekday', async () => {
    const onEdit = vi.fn();
    const { container } = render(<WeekSchedule days={days} onEdit={onEdit} />);
    const tue = screen.getByRole('button', { name: 'Martes' });
    fireEvent.click(tue);
    expect(onEdit).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole('button', { name: 'Domingo' }));
    expect(onEdit).toHaveBeenCalledWith(7);
    await expectAccessible(container);
  });

  test('an empty schedule shows the EmptyState with Añadir horario', async () => {
    const onAdd = vi.fn();
    const { container } = render(<WeekSchedule days={[]} onAdd={onAdd} />);
    expect(screen.getByRole('heading', { name: 'Aún no has puesto tu horario' })).toBeTruthy();
    expect(screen.queryByRole('list')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Añadir horario' }));
    expect(onAdd).toHaveBeenCalled();
    await expectAccessible(container);
  });
});

describe('CareCircle', () => {
  const kids = [{ name: 'Lucía' }, { name: 'Pablo', photo: 'pablo.jpg' }];
  const tiers = [
    { label: 'Familia', people: [{ name: 'Carmen', relation: 'Abuela', person: 'person3' }, { name: 'Luis', relation: 'Tío', person: 'person4' }] },
    { label: 'Cuidadores', people: [{ name: 'Sara', relation: 'Canguro', person: 'neutral' }] },
  ];

  test('shows the kids on top, then one Section per tier', async () => {
    const { container } = render(<CareCircle kids={kids} tiers={tiers} />);
    const group = screen.getByRole('group', { name: 'Niños' });
    expect(within(group).getByRole('img', { name: 'Lucía' })).toBeTruthy();
    expect(within(group).getByRole('img', { name: 'Pablo' })).toBeTruthy();
    const fam = screen.getByRole('region', { name: 'Familia' });
    expect(within(fam).getAllByRole('listitem')).toHaveLength(2);
    expect(within(fam).getByText('Carmen')).toBeTruthy();
    expect(within(fam).getByText('Abuela')).toBeTruthy();
    const care = screen.getByRole('region', { name: 'Cuidadores' });
    expect(within(care).getByText('Sara')).toBeTruthy();
    expect(within(care).getByText('Canguro')).toBeTruthy();
    await expectAccessible(container);
  });

  test('skips an empty tier', () => {
    render(<CareCircle kids={kids} tiers={[tiers[0], { label: 'Cuidadores', people: [] }]} />);
    expect(screen.getByRole('region', { name: 'Familia' })).toBeTruthy();
    expect(screen.queryByRole('region', { name: 'Cuidadores' })).toBeNull();
  });

  test('all tiers empty shows "Tu equipo está vacío"', async () => {
    const onAdd = vi.fn();
    const { container } = render(<CareCircle kids={kids} tiers={[{ label: 'Familia', people: [] }, { label: 'Cuidadores', people: [] }]} onAdd={onAdd} />);
    expect(screen.getByRole('heading', { name: 'Tu equipo está vacío' })).toBeTruthy();
    expect(screen.queryByRole('region', { name: 'Familia' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Añadir contacto' }));
    expect(onAdd).toHaveBeenCalled();
    await expectAccessible(container);
  });

  test('no tiers at all also shows the empty state', () => {
    render(<CareCircle kids={[]} />);
    expect(screen.getByRole('heading', { name: 'Tu equipo está vacío' })).toBeTruthy();
    expect(screen.queryByRole('group', { name: 'Niños' })).toBeNull();
  });
});
