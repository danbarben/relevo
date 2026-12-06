import { Section, Stack } from '../components/organisms/Layout.jsx';
import { EmptyState } from '../components/organisms/Surfaces.jsx';
import { KidCard } from '../components/molecules/Lists.jsx';
import { Accordion } from '../components/molecules/Disclosure.jsx';
import { TextField } from '../components/atoms/TextField.jsx';
import { Button } from '../components/atoms/Button.jsx';
import { ScreenShell } from './ScreenShell.jsx';

const noop = () => {};

/** The "Añadir hijo" form: the kid's name and school (i18n `kids.childName`, `kids.childSchool`, `kids.save`). */
function AddKidForm({ onSave }) {
  return (
    <Stack gap={2}>
      <TextField label="Nombre" maxLength={30} autoComplete="off" />
      <TextField label="Escuela" maxLength={80} autoComplete="off" />
      <Button onClick={onSave}>Guardar</Button>
    </Stack>
  );
}

/**
 * The Niños tab for a scenario `s`, in a ScreenShell:
 * - Section "Hijos" (i18n `kids.children`) with a KidCard per kid (its school, or "Sin calendario
 *   escolar"); `onKid(kid)` opens a kid's page;
 * - parents get an Accordion "Añadir hijo" (`v28.addKid`) below the cards, with Nombre,
 *   Escuela and Guardar (`onSave`); `adding` opens it;
 * - no kids: an EmptyState "Añade a tus hijos" whose action ("Añadir hijo",
 *   parents only, `onAdd`) leads to the form. The form shows on its own only
 *   while `adding`, so the empty screen has one way in, not two.
 * Carers see the cards only. Every other prop goes to the ScreenShell.
 */
export function KidsScreen({ s, adding = false, onKid = noop, onAdd = noop, onSave = noop, ...shell }) {
  const parent = s.me.role !== 'carer';
  const hasKids = s.kids.length > 0;
  return (
    <ScreenShell s={s} tab="kids" title="Niños" {...shell}>
      <Section title="Hijos">
        {hasKids ? (
          <Stack gap={2}>
            {s.kids.map((kid) => (
              <KidCard key={kid.id} name={kid.name} school={kid.school} photo={kid.photo} onClick={() => onKid(kid)} />
            ))}
          </Stack>
        ) : (
          <EmptyState
            icon="child"
            title="Añade a tus hijos"
            description="Con su escuela, Relevo te muestra los días sin cole."
            action={parent ? { label: 'Añadir hijo', icon: 'plus', onClick: onAdd } : undefined}
          />
        )}
      </Section>
      {parent && (hasKids || adding) && (
        <Accordion
          key={adding ? 'open' : 'closed'}
          defaultOpen={adding ? ['add'] : []}
          items={[{ id: 'add', title: 'Añadir hijo', content: <AddKidForm onSave={onSave} /> }]}
        />
      )}
    </ScreenShell>
  );
}
