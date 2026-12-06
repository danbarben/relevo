import { Phone } from '../../../.storybook/PhoneFrame.jsx';
import { AREAS, byArea } from './registry.jsx';

/** Every screen entry at once, grouped by area. Pick areas and themes in the controls. */
export function Board({ areas = AREAS, bothThemes = false }) {
  const themes = bothThemes ? ['light', 'dark'] : [undefined];
  return (
    <div className="sb-board">
      {AREAS.filter((a) => areas.includes(a)).map((area) => (
        <section key={area}>
          <h2 className="sb-board__area">{area}</h2>
          <div className="sb-board__grid">
            {byArea(area).flatMap((e) => themes.map((theme) => (
              <figure key={`${e.id}-${theme}`} className="sb-board__frame" data-testid="board-frame" data-theme={theme}>
                <Phone>{e.render()}</Phone>
                <figcaption className="sb-board__name">{e.name}</figcaption>
              </figure>
            )))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default {
  title: 'Screens/Board',
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    // Every screen sits on one page, so main/banner/nav landmarks repeat by design.
    a11y: {
      config: {
        rules: [
          { id: 'landmark-no-duplicate-main', enabled: false },
          { id: 'landmark-no-duplicate-banner', enabled: false },
          { id: 'landmark-no-duplicate-contentinfo', enabled: false },
          { id: 'landmark-main-is-top-level', enabled: false },
          { id: 'landmark-unique', enabled: false },
          { id: 'region', enabled: false },
        ],
      },
    },
  },
  argTypes: {
    areas: { control: 'multi-select', options: AREAS },
    bothThemes: { control: 'boolean', description: 'Render each screen in a light and a dark wrapper' },
  },
  args: { areas: AREAS, bothThemes: false },
};

export const AllScreens = { render: (args) => <Board {...args} /> };
