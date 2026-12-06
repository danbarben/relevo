/**
 * Storybook-only decorator: a 390x844 phone (iPhone 14/15 size) with a 47px
 * status bar and a 34px home indicator over a warm white (--rl-bg) screen. It sets
 * --safe-area-inset-top/bottom, which Page and BottomNav read before env(), and
 * it is the containing block for fixed children, so the BottomNav floats inside
 * the frame. Use with `parameters: { layout: 'centered' }, decorators: [PhoneFrame]`.
 */
export function Phone({ children, ...rest }) {
  return (
    <div className="sb-phone" {...rest}>
      <div className="sb-phone__screen">{children}</div>
      <div className="sb-phone__status" aria-hidden="true"><span>9:41</span></div>
      <div className="sb-phone__home" aria-hidden="true" />
    </div>
  );
}

export function PhoneFrame(Story) {
  return (
    <Phone>
      <Story />
    </Phone>
  );
}
