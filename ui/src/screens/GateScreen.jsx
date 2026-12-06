import { AuthLayout } from '../components/organisms/Entry.jsx';
import { TextField } from '../components/atoms/TextField.jsx';
import { Button } from '../components/atoms/Button.jsx';
import { Stack } from '../components/organisms/Layout.jsx';
import { Divider } from '../components/atoms/Skeleton.jsx';

const noop = () => {};

/** The kinds the gate shows, in the order a person reaches them (app.js `showGate`). */
export const GATE_KINDS = ['welcome', 'login', 'signup', 'check', 'forgot', 'forgotSent', 'reset'];

/** Per kind: the h1, the lead and the primary action, with the label it shows while `loading` (i18n `gate.*`, `gate2.*`). */
const COPY = {
  welcome: { title: 'Relevo', lead: 'Organiza el cuidado de tus hijos: vacaciones, días sin cole y quién se queda con ellos.', action: 'Crear cuenta con email', busy: 'Creando cuenta…' },
  login: { title: 'Entra en Relevo', action: 'Entrar', busy: 'Entrando…' },
  signup: { title: 'Crea tu cuenta', lead: 'Con tu email y una contraseña. Después crearás tu familia o te unirás a la de tu pareja.', action: 'Crear cuenta', busy: 'Creando cuenta…' },
  check: { title: 'Revisa tu correo', action: 'Ya lo he confirmado', busy: 'Entrando…' },
  forgot: { title: 'Recupera tu contraseña', lead: 'Escribe tu email y te enviaremos un enlace para elegir una contraseña nueva.', action: 'Enviar enlace', busy: 'Enviando…' },
  forgotSent: { title: 'Revisa tu correo', action: 'Volver a entrar', busy: 'Entrando…' },
  reset: { title: 'Elige una contraseña nueva', lead: 'La usarás a partir de ahora para entrar en Relevo.', action: 'Guardar y entrar', busy: 'Guardando…' },
};

const SPAM = '¿No lo ves? Mira en spam o en promociones; puede tardar un par de minutos.';
const PW_HINT = 'Al menos 6 caracteres.';

/** The email field. `fieldErrors.email` turns it invalid and shows the message under it. */
const EmailField = ({ value, fieldErrors }) => (
  <TextField label="Email" type="email" name="email" autoComplete="email" inputMode="email" defaultValue={value} error={Boolean(fieldErrors.email)} help={fieldErrors.email} />
);

/** The password field; `isNew` is for choosing one (signup, reset), which hints the minimum length. */
const PasswordField = ({ fieldErrors, isNew }) => (
  <TextField
    label="Contraseña"
    type="password"
    name="password"
    autoComplete={isNew ? 'new-password' : 'current-password'}
    error={Boolean(fieldErrors.password)}
    help={fieldErrors.password ?? (isNew ? PW_HINT : undefined)}
  />
);

/**
 * The sign-in screens (app.js `showGate`): welcome, login, signup, "revisa tu correo", forgot,
 * forgot sent and reset, each an AuthLayout with no navigation. `error` is the alert above the form,
 * `fieldErrors` ({ email, password }) mark single inputs invalid with their message, `loading` puts
 * the primary button in its busy state with the app's progress label. `email` is the address the
 * confirmation screens mention.
 */
export function GateScreen({ kind = 'welcome', error, loading = false, fieldErrors = {}, email = 'nombre@gmail.com', onNavigate = noop, onSubmit = noop }) {
  const c = COPY[kind] ?? COPY.welcome;
  const primary = (type = 'button', onClick) => (
    <Button type={type} fullWidth loading={loading} onClick={onClick}>{loading ? c.busy : c.action}</Button>
  );
  const google = (
    <>
      <Button variant="secondary" fullWidth onClick={noop}>Continuar con Google</Button>
      <Divider>{kind === 'welcome' ? 'o' : 'o con tu email'}</Divider>
    </>
  );
  const submit = (e) => { e.preventDefault(); onSubmit(kind); };

  let lead = c.lead;
  let body;
  let footer;
  if (kind === 'welcome') {
    body = (
      <>
        {google}
        {primary('button', () => onNavigate('signup'))}
        <Button variant="tertiary" fullWidth onClick={() => onNavigate('login')}>Ya tengo cuenta</Button>
      </>
    );
  } else if (kind === 'login') {
    body = (
      <>
        {google}
        <form noValidate onSubmit={submit}>
          <Stack gap={2}>
            <EmailField fieldErrors={fieldErrors} />
            <PasswordField fieldErrors={fieldErrors} />
            <Button variant="tertiary" onClick={() => onNavigate('forgot')}>¿Has olvidado la contraseña?</Button>
            {primary('submit')}
          </Stack>
        </form>
      </>
    );
    footer = (
      <>
        ¿No tienes cuenta?
        <Button variant="tertiary" size="sm" onClick={() => onNavigate('signup')}>Crear una</Button>
      </>
    );
  } else if (kind === 'signup') {
    body = (
      <>
        {google}
        <form noValidate onSubmit={submit}>
          <Stack gap={2}>
            <EmailField fieldErrors={fieldErrors} />
            <PasswordField fieldErrors={fieldErrors} isNew />
            {primary('submit')}
          </Stack>
        </form>
      </>
    );
    footer = (
      <>
        ¿Ya tienes cuenta?
        <Button variant="tertiary" size="sm" onClick={() => onNavigate('login')}>Entrar</Button>
      </>
    );
  } else if (kind === 'check') {
    lead = <>Hemos enviado un enlace a <b>{email}</b>. Ábrelo para activar tu cuenta y vuelve aquí.</>;
    body = (
      <>
        <p>{SPAM}</p>
        {primary('button', () => onNavigate('login'))}
        <Button variant="secondary" fullWidth disabled={loading}>Reenviar el correo</Button>
      </>
    );
    footer = <Button variant="tertiary" size="sm" onClick={() => onNavigate('signup')}>Usar otro email</Button>;
  } else if (kind === 'forgot') {
    body = (
      <form noValidate onSubmit={submit}>
        <Stack gap={2}>
          <EmailField fieldErrors={fieldErrors} />
          {primary('submit')}
        </Stack>
      </form>
    );
  } else if (kind === 'forgotSent') {
    lead = <>Si hay una cuenta con <b>{email}</b>, te llegará un enlace para elegir una contraseña nueva.</>;
    body = (
      <>
        <p>{SPAM}</p>
        {primary('button', () => onNavigate('login'))}
      </>
    );
  } else {
    body = (
      <form noValidate onSubmit={submit}>
        <Stack gap={2}>
          <PasswordField fieldErrors={fieldErrors} isNew />
          {primary('submit')}
        </Stack>
      </form>
    );
  }

  return <AuthLayout title={c.title} description={lead} error={error} footer={footer}>{body}</AuthLayout>;
}
