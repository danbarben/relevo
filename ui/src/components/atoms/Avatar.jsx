import { cx } from '../../utils.js';

export const initialsOf = (name = '') =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

/**
 * A person: photo or initials on their person colour. Each person keeps one
 * colour everywhere: `me` coral, `partner` crimson, `person3` yellow,
 * `person4` mint, `kid` for the children, `neutral` for someone without an account.
 * A single avatar has no border. `ring` adds the 2px surface ring that keeps
 * overlapping avatars apart; AvatarGroup sets it when it shows more than one.
 */
export function Avatar({ name, initials, src, person = 'kid', size = 40, shape = 'circle', ring = false, className, style, ...rest }) {
  return (
    <span
      className={cx('rl-avatar', person !== 'kid' && `rl-avatar--${person}`, shape === 'rounded' && 'rl-avatar--rounded', ring && 'rl-avatar--ring', className)}
      style={{ '--s': `${size}px`, ...style }}
      role="img"
      aria-label={name}
      {...rest}
    >
      {src ? <img src={src} alt="" /> : <span className="rl-cap">{initials ?? initialsOf(name)}</span>}
    </span>
  );
}
