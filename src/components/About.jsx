import { about } from "../data/profile";
import { useReveal } from "../hooks/useReveal";
import SectionTag from "./SectionTag";

const BADGES = [
  { text: "B.Tech CSE · SRMIST", tone: "default" },
  { text: "DSA · Full Stack · AI/ML", tone: "default" },
  { text: "IEEE CONIT 2026 Research", tone: "accent" },
  { text: "Open to opportunities", tone: "live" },
];

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section id="about" className="section about">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
          <SectionTag index="02" label="System.Profile" />
          <h2 className="section-heading">A CS student who ships, not just studies.</h2>
          <p className="section-lede">{about.summary}</p>

          <div className="badge-cluster">
            {BADGES.map((b) => (
              <span key={b.text} className={`badge-cluster__item badge-cluster__item--${b.tone}`}>
                {b.tone === "live" && <span className="hero__status-dot" />}
                {b.text}
              </span>
            ))}
          </div>

          {about.currentlyExploring?.length > 0 && (
            <div className="exploring">
              <h3 className="exploring__title">Currently Exploring</h3>
              <ul className="exploring__list">
                {about.currentlyExploring.map((item) => (
                  <li key={item} className="exploring__item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
