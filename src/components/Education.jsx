import { education, experience, research, profile } from "../data/profile";
import { useReveal } from "../hooks/useReveal";
import CgpaRing from "./CgpaRing";
import SectionTag from "./SectionTag";
import TimelineNode from "./TimelineNode";

export default function Education() {
  const [ref, visible] = useReveal();
  const primary = education[0];

  return (
    <section id="education" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
          <SectionTag index="03" label="Neural.Timeline" />
          <h2 className="section-heading">Academic timeline</h2>

          <div className="edu-hero card">
            <CgpaRing value={profile.cgpa} scale={profile.cgpaScale} label={profile.cgpaLabel} />
            <div className="edu-hero__text">
              <h3>{primary.degree}</h3>
              <p>{primary.institution}</p>
              <span className="edu-hero__duration">{primary.duration}</span>
            </div>
          </div>

          <ol className="timeline">
            <li className="timeline__origin">START</li>
            {education.map((e) => (
              <li key={e.institution + e.duration} className="timeline__item">
                <TimelineNode />
                <div className="card timeline__card">
                  <span className="timeline__duration">{e.duration}</span>
                  <h3 className="timeline__degree">{e.degree}</h3>
                  <p className="timeline__institution">{e.institution}</p>
                  {e.detail && <p className="timeline__detail">{e.detail}</p>}
                </div>
              </li>
            ))}
            <li className="timeline__origin timeline__origin--future">FUTURE → SDE</li>
          </ol>

          {research && (
            <a
              href={research.link}
              target={research.link ? "_blank" : undefined}
              rel={research.link ? "noreferrer" : undefined}
              className="research-card card"
            >
              <span className="research-card__eyebrow">Research Publication</span>
              <h3>{research.title}</h3>
              <p>{research.venue}</p>
              {research.link && <span className="research-card__link">View on IEEE Xplore →</span>}
            </a>
          )}

          {experience?.length > 0 && (
            <div className="experience">
              <h3 className="experience__title">Professional Membership</h3>
              <ul className="experience__list">
                {experience.map((x) => (
                  <li key={x.title} className="card experience__card">
                    <span className="experience__role">{x.title}</span>
                    <span className="experience__org">{x.org}</span>
                    {x.detail && <span className="experience__detail">{x.detail}</span>}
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
