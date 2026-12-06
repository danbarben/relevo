import { render, screen, fireEvent } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { AuthLayout, OnboardingStep, Splash, Button, TextField, PageDots } from '../src/index.js';
import { expectAccessible } from './a11y.js';

describe('AuthLayout', () => {
  test('shows the app icon, an h1 title, the description, the form and the footer', async () => {
    const { container } = render(
      <AuthLayout title="Entra en Relevo" description="Con tu correo." footer={<a href="#alta">Crear cuenta</a>}>
        <TextField label="Correo" />
        <Button fullWidth>Entrar</Button>
      </AuthLayout>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Entra en Relevo' })).toBeTruthy();
    expect(screen.getByText('Con tu correo.')).toBeTruthy();
    expect(container.querySelector('.rl-auth__icon svg')).toBeTruthy();
    expect(screen.getByLabelText('Correo')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Crear cuenta' }).closest('.rl-auth__footer')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
    await expectAccessible(container);
  });

  test('is the main landmark', () => {
    render(<AuthLayout title="Entra en Relevo"><Button>Entrar</Button></AuthLayout>);
    expect(screen.getByRole('main')).toBeTruthy();
  });

  test('the head is not a banner landmark', () => {
    render(<AuthLayout title="Entra en Relevo"><Button>Entrar</Button></AuthLayout>);
    expect(screen.queryByRole('banner')).toBeNull();
  });

  test('an error renders an alert with the text', async () => {
    const { container } = render(
      <AuthLayout title="Entra en Relevo" error="Sin conexión. Revisa tu red e inténtalo de nuevo.">
        <Button>Entrar</Button>
      </AuthLayout>,
    );
    const alert = screen.getByRole('alert');
    expect(alert.textContent).toContain('Sin conexión. Revisa tu red e inténtalo de nuevo.');
    await expectAccessible(container);
  });
});

describe('OnboardingStep', () => {
  test('step 0 has Saltar, the dots and Siguiente but no Atrás', async () => {
    const onNext = vi.fn();
    const onSkip = vi.fn();
    const { container } = render(
      <OnboardingStep step={0} count={4} title="Bienvenido a Relevo" description="Organiza el cuidado." onNext={onNext} onBack={() => {}} onSkip={onSkip} />,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Bienvenido a Relevo' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Atrás' })).toBeNull();
    const skip = screen.getByRole('button', { name: 'Saltar' });
    expect(skip.classList.contains('rl-btn--tertiary')).toBe(true);
    expect(screen.getByRole('img', { name: 'Pasos: paso 1 de 4' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /^Paso / })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    fireEvent.click(skip);
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onSkip).toHaveBeenCalledTimes(1);
    await expectAccessible(container);
  });

  test('a middle step shows Atrás and calls onBack', () => {
    const onBack = vi.fn();
    render(<OnboardingStep step={1} count={4} title="Tu calendario" onNext={() => {}} onBack={onBack} />);
    fireEvent.click(screen.getByRole('button', { name: 'Atrás' }));
    expect(onBack).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeTruthy();
  });

  test('Atrás needs onBack, and the last step has no Saltar', () => {
    const { rerender } = render(<OnboardingStep step={1} count={3} title="T" onNext={() => {}} />);
    expect(screen.queryByRole('button', { name: 'Atrás' })).toBeNull();
    rerender(<OnboardingStep step={2} count={3} title="T" onNext={() => {}} onSkip={() => {}} />);
    expect(screen.queryByRole('button', { name: 'Saltar' })).toBeNull();
    rerender(<OnboardingStep step={1} count={3} title="T" onNext={() => {}} onSkip={() => {}} />);
    expect(screen.getByRole('button', { name: 'Saltar' })).toBeTruthy();
  });

  test('the last step shows Empezar', async () => {
    const { container } = render(
      <OnboardingStep step={3} count={4} title="Cuéntanos de ti" onNext={() => {}} onBack={() => {}}>
        <TextField label="Tu nombre" />
      </OnboardingStep>,
    );
    expect(screen.getByRole('button', { name: 'Empezar' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Siguiente' })).toBeNull();
    expect(screen.getByLabelText('Tu nombre')).toBeTruthy();
    await expectAccessible(container);
  });

  test('an explicit nextLabel wins, even on the last step', () => {
    render(<OnboardingStep step={3} count={4} title="Cuéntanos de ti" nextLabel="Guardar" onNext={() => {}} />);
    expect(screen.getByRole('button', { name: 'Guardar' })).toBeTruthy();
  });
});

describe('Splash', () => {
  test('has the accessible name Relevo and animates by default', async () => {
    const { container } = render(<Splash />);
    expect(screen.getByRole('img', { name: 'Relevo' })).toBeTruthy();
    expect(container.querySelector('.rl-splash').classList.contains('rl-splash--animated')).toBe(true);
    await expectAccessible(container);
  });

  test('animated={false} drops the motion modifier', () => {
    const { container } = render(<Splash animated={false} />);
    expect(screen.getByRole('img', { name: 'Relevo' })).toBeTruthy();
    expect(container.querySelector('.rl-splash').classList.contains('rl-splash--animated')).toBe(false);
  });
});

describe('PageDots', () => {
  test('without onChange the dots are one image, not dead buttons', async () => {
    const { container } = render(<PageDots count={4} current={1} />);
    expect(screen.getByRole('img', { name: 'Pasos: paso 2 de 4' })).toBeTruthy();
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    await expectAccessible(container);
  });

  test('with onChange every dot is a button that jumps to its step', async () => {
    const onChange = vi.fn();
    const { container } = render(<PageDots count={4} current={0} onChange={onChange} />);
    expect(screen.getAllByRole('button')).toHaveLength(4);
    expect(screen.getByRole('button', { name: 'Paso 1 de 4' }).getAttribute('aria-current')).toBe('step');
    fireEvent.click(screen.getByRole('button', { name: 'Paso 3 de 4' }));
    expect(onChange).toHaveBeenCalledWith(2);
    await expectAccessible(container);
  });

  test('each button is a 44x44 target with no gap that overlaps its neighbour', () => {
    const css = readFileSync('src/styles/molecules.css', 'utf8');
    expect(css).toMatch(/\.rl-dots__tap \{[^}]*width: 44px; height: 44px/);
    expect(css).toMatch(/\.rl-dots--tap \{ gap: 0; \}/);
  });
});
