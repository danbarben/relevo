import { cx } from '../../utils.js';

/**
 * A placeholder shown while content loads. Match the shape of what is coming:
 * `text` lines, a `circle` avatar or a `rect` card. Hidden from screen readers;
 * mark the loading region with aria-busy instead.
 */
export function Skeleton({ variant = 'text', width, height, className, style }) {
  const h = height ?? (variant === 'text' ? undefined : 48);
  const w = width ?? (variant === 'circle' ? h : '100%');
  return <span className={cx('rl-skeleton', `rl-skeleton--${variant}`, className)} style={{ width: w, height: h, ...style }} aria-hidden="true" />;
}

/** A 1px hairline: horizontal, vertical, inset, or with a word in the middle. */
export function Divider({ orientation = 'horizontal', inset = false, children, className }) {
  if (children) return <div className={cx('rl-divider', 'rl-divider--text', className)} role="separator">{children}</div>;
  if (orientation === 'vertical') return <span className={cx('rl-divider', 'rl-divider--vertical', className)} role="separator" aria-orientation="vertical" />;
  return <hr className={cx('rl-divider', inset && 'rl-divider--inset', className)} />;
}
