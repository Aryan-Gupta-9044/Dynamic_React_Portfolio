import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { links } from "../data/links";
import { ROLES } from "../data/roles";
import { useRole } from "../hooks/useRole";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { ICONS, ArrowRightIcon, DownloadIcon } from "./icons";
import NetworkCanvas from "./NetworkCanvas";

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const { activeRole, toggleRole } = useRole();
  const reducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, [reducedMotion]);

  const handleRoleSelect = (id) => {
    toggleRole(id);
    setTimeout(() => scrollTo("projects"), 150);
  };

  return (
    <section id="home" className="hero">
      <NetworkCanvas />
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__hud" aria-hidden="true">
        <span className="hero__hud-chip">
          <span className="hero__status-dot" /> SYSTEM ONLINE
        </span>
        <span className="hero__hud-chip">STACK / Full Stack</span>
        <span className="hero__hud-chip">FOCUS / AI-ML</span>
        <span className="hero__hud-chip">ROLE / SDE</span>
      </div>

      <div className="container hero__inner">
        <p className="eyebrow">
          <span className="hero__status-dot" /> Open to SDE roles &amp; internships
        </p>
        <h1 className="hero__name">Hi, I&apos;m {profile.name}</h1>
        <p className="hero__headline">Final Year B.Tech CSE @ SRMIST</p>

        <div className="hero__role-rotator" aria-live="polite">
          <span className="hero__role-rotator-prefix">I work as a</span>
          <span className="hero__role-rotator-word" key={reducedMotion ? "static" : roleIndex}>
            {reducedMotion ? profile.roles[0] : profile.roles[roleIndex]}
          </span>
        </div>

        <div className="hero__actions">
          <button className="btn btn-primary" onClick={() => scrollTo("projects")}>
            View Projects <ArrowRightIcon width={16} height={16} />
          </button>
          <a className="btn btn-ghost" href={profile.resumeUrl} download>
            Download Resume <DownloadIcon width={16} height={16} />
          </a>
          <button className="btn btn-ghost" onClick={() => scrollTo("contact")}>
            Contact Me
          </button>
        </div>

        <div className="hero__role-select">
          <span className="hero__role-select-label">What are you looking for?</span>
          <div className="hero__role-pills">
            {ROLES.map((r) => (
              <button
                key={r.id}
                className={`hero__role-pill ${activeRole === r.id ? "is-active" : ""}`}
                onClick={() => handleRoleSelect(r.id)}
                aria-pressed={activeRole === r.id}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="hero__socials">
          {links.map((link) => {
            const Icon = ICONS[link.icon];
            return (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="hero__social-link"
                aria-label={link.label}
              >
                {Icon && <Icon width={18} height={18} />}
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>

      <button className="hero__scroll-cue" onClick={() => scrollTo("about")} aria-label="Scroll to About section">
        <span />
      </button>
    </section>
  );
}
