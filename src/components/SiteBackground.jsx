// A single fixed layer stack sitting behind all content, giving every
// section — not just the hero — depth, an animated grid, ambient glow, and
// a cursor-reactive light field. Pure CSS animation (transform/opacity/
// background-position only), so it stays cheap even on long scrolls.
export default function SiteBackground() {
  return (
    <div className="site-bg" aria-hidden="true">
      <div className="site-bg__grid" />
      <div className="site-bg__glow site-bg__glow--a" />
      <div className="site-bg__glow site-bg__glow--b" />
      <div className="site-bg__cursor-glow" />
      <div className="site-bg__noise" />
    </div>
  );
}
