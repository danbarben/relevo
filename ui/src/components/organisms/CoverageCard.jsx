import { Label } from '../atoms/Label.jsx';
import { Button } from '../atoms/Button.jsx';
import { AvatarGroup } from '../molecules/Groups.jsx';
import { cx } from '../../utils.js';

/** Default status label, tone and icon for each status. */
export const COVERAGE_STATUS = {
  covered: { label: 'Cubierto', tone: 'success', icon: 'success' },
  uncovered: { label: 'Sin cubrir', tone: 'danger', icon: 'warning' },
  asking: { label: 'Esperando respuesta', tone: 'warning', icon: 'bell' },
  asked: { label: 'Te lo piden', tone: 'accent', icon: 'info' },
};

/**
 * Who looks after the children on one or more days, in one of four states:
 * - `covered`: someone looks after them;
 * - `uncovered`: nobody does yet;
 * - `asking`: you asked someone and are waiting for the answer;
 * - `asked`: someone asks you to cover the days.
 *
 * Every state keeps the same order, so the cards scan the same way in a list:
 * the status label in the top-right corner, the title, the dates, the people,
 * then the actions. 16px padding on every side and 8px between items.
 * The label says the status in words (and an icon), so colour is never the
 * only cue. `people` is a list of `{ name, person }`; `actions` a list of
 * Button props (`{ label, variant, tone, onClick }`).
 */
export function CoverageCard({ status = 'covered', title, dates, people = [], note, actions = [], label, as: Tag = 'article', className }) {
  const s = COVERAGE_STATUS[status] ?? COVERAGE_STATUS.covered;
  return (
    <Tag className={cx('rl-cover', `rl-cover--${status}`, className)}>
      <div className="rl-cover__head">
        <h3 className="rl-cover__title">{title}</h3>
        <Label tone={s.tone} icon={s.icon} className="rl-cover__status">{label ?? s.label}</Label>
      </div>
      {dates && <p className="rl-cover__dates">{dates}</p>}
      {(people.length > 0 || note) && (
        <div className="rl-cover__who">
          {people.length > 0 && <AvatarGroup people={people} size={32} label="Personas" />}
          {note && <span className="rl-cover__note rl-cap">{note}</span>}
        </div>
      )}
      {actions.length > 0 && (
        <div className="rl-cover__actions">
          {actions.map(({ label: text, ...a }) => <Button key={text} size="sm" variant="secondary" {...a}>{text}</Button>)}
        </div>
      )}
    </Tag>
  );
}
