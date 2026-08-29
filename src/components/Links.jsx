import { links } from "../data/links";
import { ICONS, ArrowRightIcon } from "./icons";
import { useReveal } from "../hooks/useReveal";
import { useSpotlight } from "../hooks/useSpotlight";
import SectionTag from "./SectionTag";
import NetworkHub from "./NetworkHub";

function LinkCard({ link }) {
  const spot = useSpotlight();
  const Icon = ICONS[link.icon];
  return (
    <a
      ref={spot.ref}
      href={link.url}
      target="_blank"
      rel="noreferrer"
      onPointerMove={spot.onPointerMove}
      onPointerEnter={spot.onPointerEnter}
      onPointerLeave={spot.onPointerLeave}
      className="card spotlight links-card"
    >
      <span className="links-card__icon">{Icon && <Icon width={22} height={22} />}</span>
      <span className="links-card__text">
        <span className="links-card__label">{link.label}</span>
        <span className="links-card__handle">{link.handle}</span>
        {link.blurb && <span className="links-card__blurb">{link.blurb}</span>}
      </span>
      <ArrowRightIcon width={16} height={16} className="links-card__arrow" />
    </a>
  );
}

export default function Links() {
  const [ref, visible] = useReveal();

  return (
    <section id="links" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
          <SectionTag index="07" label="Network.Hub" />
          <h2 className="section-heading">Find me elsewhere</h2>

          <NetworkHub />

          <div className="links-grid">
            {links.map((link) => (
              <LinkCard key={link.label} link={link} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
