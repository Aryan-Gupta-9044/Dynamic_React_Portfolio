import { profile } from "../data/profile";
import { links } from "../data/links";
import { ICONS, MailIcon } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <span className="footer__name">{profile.name}</span>
          <span className="footer__tagline">{profile.shortHeadline}</span>
        </div>

        <div className="footer__links">
          {links.map((link) => {
            const Icon = ICONS[link.icon];
            return (
              <a key={link.label} href={link.url} target="_blank" rel="noreferrer" aria-label={link.label}>
                {Icon && <Icon width={18} height={18} />}
              </a>
            );
          })}
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <MailIcon width={18} height={18} />
          </a>
        </div>

        <button className="footer__top" onClick={scrollTop} aria-label="Back to top">
          ↑ Top
        </button>
      </div>
      <div className="container footer__copyright">© {year} {profile.name}. All rights reserved.</div>
    </footer>
  );
}
