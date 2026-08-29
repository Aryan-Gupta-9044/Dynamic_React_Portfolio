import { useState } from "react";
import { profile } from "../data/profile";
import { links } from "../data/links";
import { MailIcon, PhoneIcon, LocationIcon, ICONS, ArrowRightIcon } from "./icons";
import { useReveal } from "../hooks/useReveal";
import { useSpotlight } from "../hooks/useSpotlight";
import SectionTag from "./SectionTag";

const OPEN_TO = [
  "Software Engineering opportunities",
  "Full-stack development roles",
  "AI/ML projects & internships",
  "Technical collaborations",
];

const CODING_ICONS = ["leetcode", "codeforces", "codechef", "hackerrank"];
const SOCIAL_ICONS = ["github", "linkedin", "instagram"];

// mailto: links silently do nothing on devices/browsers with no default
// mail client configured (common on test devices, some mobile webviews).
// Copying the address is a fallback that always works, so the click never
// feels broken even when the OS can't hand off to a mail app.
function CopyableCard({ icon: Icon, label, value, href }) {
  const spot = useSpotlight();
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — the mailto/tel href still fires normally.
    }
  };

  return (
    <a
      ref={spot.ref}
      href={href}
      onPointerMove={spot.onPointerMove}
      onPointerEnter={spot.onPointerEnter}
      onPointerLeave={spot.onPointerLeave}
      onClick={handleClick}
      className="card spotlight contact-card"
    >
      <Icon width={20} height={20} />
      <div>
        <span className="contact-card__label">{label}</span>
        <span className="contact-card__value">{value}</span>
      </div>
      <span className={`contact-card__copied ${copied ? "is-shown" : ""}`}>Copied ✓</span>
      <ArrowRightIcon width={16} height={16} className="contact-card__arrow" />
    </a>
  );
}

function SocialCard({ link }) {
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
      className="card spotlight contact-card"
    >
      {Icon && <Icon width={20} height={20} />}
      <div>
        <span className="contact-card__label">{link.label}</span>
        <span className="contact-card__value">{link.handle}</span>
      </div>
      <ArrowRightIcon width={16} height={16} className="contact-card__arrow" />
    </a>
  );
}

export default function Contact() {
  const [ref, visible] = useReveal();
  const codingLinks = links.filter((l) => CODING_ICONS.includes(l.icon));
  const socialLinks = links.filter((l) => SOCIAL_ICONS.includes(l.icon));

  return (
    <section id="contact" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
          <SectionTag index="08" label="Connection.Terminal" />
          <h2 className="section-heading">Let's build something.</h2>

          <div className="contact-intro card">
            <div className="contact-intro__statusline">
              <span className="contact-intro__status">
                <span className="hero__status-dot" /> STATUS: READY TO CONNECT
              </span>
            </div>
            <ul className="contact-intro__list">
              {OPEN_TO.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a href={`mailto:${profile.email}?subject=Portfolio%20Contact`} className="btn btn-primary">
              Let's Talk <MailIcon width={16} height={16} />
            </a>
          </div>

          <h3 className="contact-group__title">Direct</h3>
          <div className="contact-grid">
            <CopyableCard icon={MailIcon} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <CopyableCard
              icon={MailIcon}
              label="Alternate Email"
              value={profile.altEmail}
              href={`mailto:${profile.altEmail}`}
            />
            <CopyableCard
              icon={MailIcon}
              label="College Email"
              value={profile.collegeEmail}
              href={`mailto:${profile.collegeEmail}`}
            />
            <CopyableCard icon={PhoneIcon} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
            <div className="card contact-card contact-card--static">
              <LocationIcon width={20} height={20} />
              <div>
                <span className="contact-card__label">Location</span>
                <span className="contact-card__value">{profile.location}</span>
              </div>
            </div>
          </div>

          {codingLinks.length > 0 && (
            <>
              <h3 className="contact-group__title">Coding Profiles</h3>
              <div className="contact-grid">
                {codingLinks.map((link) => (
                  <SocialCard key={link.label} link={link} />
                ))}
              </div>
            </>
          )}

          {socialLinks.length > 0 && (
            <>
              <h3 className="contact-group__title">Social</h3>
              <div className="contact-grid">
                {socialLinks.map((link) => (
                  <SocialCard key={link.label} link={link} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
