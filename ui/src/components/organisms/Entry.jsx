import { Button } from '../atoms/Button.jsx';
import { Alert } from '../molecules/Feedback.jsx';
import { PageDots } from '../molecules/Navigation.jsx';
import { cx } from '../../utils.js';

/**
 * The Relevo arrows mark: a crimson tile with two white arcs and arrowheads,
 * copied from the app's splash (relevo/app/index.html). The tile colour comes
 * from CSS (--rl-crimson) so it stays the brand crimson in both themes; the
 * arrows keep the icon's own white, which has no theme-independent token.
 * Decorative: callers give the accessible name.
 */
function Mark({ className }) {
  return (
    <svg className={cx('rl-mark', className)} viewBox="0 0 1024 1024" aria-hidden="true" focusable="false">
      <rect className="rl-mark__tile" width="1024" height="1024" rx="230" />
      <g className="rl-mark__arrows">
        <path className="rl-mark__arc" pathLength="1" d="M410.6 702.7A216 216 0 0 1 362.0 356.6" fill="none" stroke="#fff" strokeWidth="120" strokeLinecap="round" />
        <path className="rl-mark__head" d="M270.1 273.0L451.2 270.5L442.3 451.4Z" fill="#fff" stroke="#fff" strokeWidth="24" strokeLinejoin="round" />
        <path className="rl-mark__arc rl-mark__arc--b" pathLength="1" d="M613.4 321.3A216 216 0 0 1 662.0 667.4" fill="none" stroke="#fff" strokeWidth="120" strokeLinecap="round" />
        <path className="rl-mark__head rl-mark__head--b" d="M753.9 751.0L572.8 753.5L581.7 572.6Z" fill="#fff" stroke="#fff" strokeWidth="24" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/**
 * The login / sign-up screen: the app icon, a Castoro h1 title, an optional
 * description, an error Alert (role="alert") when `error` is set, the form
 * (`children`) and a `footer` slot for links ("¿No tienes cuenta?").
 * It is a whole screen, so it is the page's `main` landmark and the title is its only h1.
 */
export function AuthLayout({ title, description, error, children, footer, className }) {
  return (
    <main className={cx('rl-auth', className)}>
      <div className="rl-auth__head">
        <span className="rl-auth__icon"><Mark /></span>
        <h1 className="rl-auth__title">{title}</h1>
        {description && <p className="rl-auth__desc">{description}</p>}
      </div>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="rl-auth__body">{children}</div>
      {footer && <div className="rl-auth__footer">{footer}</div>}
    </main>
  );
}

/**
 * One onboarding screen. Top row: Saltar (tertiary, when `onSkip` is given)
 * and the PageDots; then a Castoro h1 title, the description and `children`;
 * then the footer: Atrás (secondary, only past step 0 and when `onBack` is given; Saltar is hidden on the last step) and the next
 * button. `nextLabel` defaults to "Siguiente", and to "Empezar" on the last
 * step. `step` is zero-based. `onStepChange(i)` makes the dots jump.
 */
export function OnboardingStep({ step = 0, count = 1, title, description, children, onNext, onBack, onSkip, onStepChange, nextLabel, className }) {
  const last = step >= count - 1;
  const label = nextLabel ?? (last ? 'Empezar' : 'Siguiente');
  return (
    <main className={cx('rl-onb', className)}>
      <div className="rl-onb__top">
        <PageDots count={count} current={step} onChange={onStepChange} />
        {onSkip && !last && <Button variant="tertiary" onClick={onSkip}>Saltar</Button>}
      </div>
      <div className="rl-onb__body">
        <h1 className="rl-onb__title">{title}</h1>
        {description && <p className="rl-onb__desc">{description}</p>}
        {children}
      </div>
      <div className="rl-onb__foot rl-actions">
        {step > 0 && onBack && <Button variant="secondary" onClick={onBack}>Atrás</Button>}
        <Button onClick={onNext}>{label}</Button>
      </div>
    </main>
  );
}

/**
 * The launch screen: the mark over the "Relevo" wordmark, centred on the
 * page colour. Its accessible name is "Relevo". The intro (tile pops, arcs
 * draw, heads land, the mark turns, the word rises) only runs when
 * `animated` is true and the user has not asked for reduced motion.
 */
export function Splash({ animated = true, className }) {
  return (
    <div className={cx('rl-splash', animated && 'rl-splash--animated', className)}>
      <div className="rl-splash__in" role="img" aria-label="Relevo">
        <Mark className="rl-splash__mark" />
        <span className="rl-splash__word" aria-hidden="true">Relevo</span>
      </div>
    </div>
  );
}
