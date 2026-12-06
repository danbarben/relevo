import { Page, Section, Stack, Card, Button, Label, Avatar, BottomNav, CoverageCard } from '../../index.js';
import { PhoneFrame } from '../../../.storybook/PhoneFrame.jsx';
import { APP_NAV, scenario } from '../screens/fixtures.js';

/**
 * The layout primitives every screen is built from. `Page` is the screen
 * column (16px sides, clears the BottomNav and safe areas), `Section` a titled
 * block (8px under its heading, 24px between Sections) and `Stack` a column or
 * row with a gap in 8px steps. Screens use no `style=`: spacing comes from here.
 */
export default {
  title: 'Organisms/Layout',
  component: Page,
  subcomponents: { Section, Stack },
};

const family = scenario('family');

export const StackPlayground = {
  args: { gap: 2, direction: 'column', align: undefined, as: 'div' },
  argTypes: {
    gap: { control: { type: 'range', min: 0, max: 6, step: 1 }, description: '8px steps: 1 = 8px, 3 = 24px' },
    direction: { control: 'inline-radio', options: ['column', 'row'] },
    align: { control: 'select', options: [undefined, 'start', 'center', 'end', 'stretch', 'baseline'] },
  },
  render: (args) => (
    <Stack {...args}>
      {family.kids.concat(family.contacts.slice(0, 2)).map((p) => (
        <Avatar key={p.id} name={p.name} />
      ))}
    </Stack>
  ),
};

export const Sections = {
  render: () => (
    <Page>
      <Section title="Esta semana" action={<Button variant="tertiary">Ver el mes</Button>}>
        <Card variant="outlined" title="31 de diciembre" subtitle="Sin cole">
          <Label tone="danger" icon="warning">Sin cubrir</Label>
        </Card>
      </Section>
      <Section title="Los niños">
        <Stack gap={1}>
          {family.kids.map((k) => <Card key={k.id} variant="outlined" title={k.name} subtitle={k.school} />)}
        </Stack>
      </Section>
    </Page>
  ),
};

/** Heading levels change the tag (for the outline), never the look. */
export const NestedHeadings = {
  render: () => (
    <Page>
      <Section title="Agenda de los niños">
        <Section title="Lía" headingLevel={3}>Inglés, martes y jueves de 16:30 a 17:30.</Section>
        <Section title="Teo" headingLevel={3}>Natación, lunes y miércoles de 17:00 a 18:00.</Section>
      </Section>
    </Page>
  ),
};

/**
 * A Page inside the Storybook phone frame (390x844): the status bar and home
 * indicator set the safe areas, and the bottom padding lets the last Section
 * scroll clear of the floating BottomNav.
 */
export const InPhoneFrame = {
  parameters: { layout: 'centered' },
  decorators: [PhoneFrame],
  render: () => (
    <>
      <Page>
        <Section title="Peticiones">
          <Stack gap={2}>
            {family.requests.map((r) => (
              <CoverageCard key={r.id} status={r.status} title={r.title} dates={r.dates} people={r.people.map((n) => ({ name: n }))} />
            ))}
          </Stack>
        </Section>
        <Section title="Tu equipo">
          <Stack gap={1}>
            {family.contacts.map((c) => <Card key={c.id} variant="outlined" title={c.name} subtitle={c.relation} media={<Avatar name={c.name} person={c.person} />} />)}
          </Stack>
        </Section>
      </Page>
      <BottomNav items={APP_NAV} defaultValue="team" />
    </>
  ),
};
