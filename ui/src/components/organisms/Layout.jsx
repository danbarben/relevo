import { cx, useId } from '../../utils.js';

/**
 * The screen column: 16px side padding, the top safe area above, and enough
 * room below to clear the floating BottomNav (72px bar + 16px offset + the
 * bottom safe area). Screens put their Sections in it.
 */
export function Page({ children, className }) {
  return <div className={cx('rl-page', className)}>{children}</div>;
}

/**
 * A titled block of a screen: a heading row (title and an optional `action`,
 * such as a tertiary Button) over the body. 8px between heading and body,
 * 24px between consecutive Sections. `headingLevel` sets the heading tag
 * (h2 by default) without changing its look.
 */
export function Section({ title, action, headingLevel = 2, children, className }) {
  const id = useId(undefined, 'rl-section');
  const Heading = `h${Math.min(Math.max(headingLevel, 1), 6)}`;
  return (
    <section className={cx('rl-section', className)} aria-labelledby={title ? id : undefined}>
      {(title || action) && (
        <div className="rl-section__head">
          {title && <Heading id={id} className="rl-section__title">{title}</Heading>}
          {action}
        </div>
      )}
      <div className="rl-section__body">{children}</div>
    </section>
  );
}

/**
 * Lays children out in a column (or `direction="row"`) with a gap in 8px
 * steps: `gap={1}` is 8px, `gap={3}` is 24px. `gap` is rounded and clamped
 * to 0-6 (0 to 48px); anything else (9, -1, NaN) falls back into range. `align` sets
 * align-items (`start`, `center`, `end`, `stretch`, `baseline`). `as` picks
 * the element (a `ul` for lists, for example).
 */
export function Stack({ gap = 2, direction = 'column', align, as: Tag = 'div', children, className }) {
  const step = Math.min(6, Math.max(0, Math.round(Number(gap)) || 0));
  return (
    <Tag className={cx('rl-stack', `rl-stack--g${step}`, direction === 'row' && 'rl-stack--row', align && `rl-stack--${align}`, className)}>
      {children}
    </Tag>
  );
}
