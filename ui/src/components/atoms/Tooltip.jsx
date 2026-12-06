import { cloneElement, isValidElement } from 'react';
import { cx, useId } from '../../utils.js';

/**
 * A short label on hover or focus that names an icon or adds one fact. Never
 * put actions or essential information in it. `open` forces it visible (docs).
 * The tooltip describes its child (aria-describedby), so the child must be focusable.
 */
export function Tooltip({ title, placement = 'top', open = false, children, className }) {
  const tipId = useId(undefined, 'tip');
  const trigger = isValidElement(children) ? cloneElement(children, { 'aria-describedby': tipId }) : children;
  return (
    <span className={cx('rl-tooltip', placement === 'bottom' && 'rl-tooltip--bottom', open && 'is-open', className)}>
      {trigger}
      <span className="rl-tooltip__bubble" role="tooltip" id={tipId}><span className="rl-cap">{title}</span></span>
    </span>
  );
}
