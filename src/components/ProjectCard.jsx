import { GithubIcon, ArrowRightIcon, ExternalLinkIcon } from "./icons";
import { useSpotlight } from "../hooks/useSpotlight";

export default function ProjectCard({ project, dimmed, index }) {
  const spot = useSpotlight();
  const tag = `PROJECT_${String(index + 1).padStart(2, "0")}`;

  return (
    <article
      ref={spot.ref}
      onPointerMove={spot.onPointerMove}
      onPointerEnter={spot.onPointerEnter}
      onPointerLeave={spot.onPointerLeave}
      className={`card spotlight project-card ${dimmed ? "is-dimmed" : ""}`}
    >
      <div className="project-card__bar">
        <span className="project-card__dots">
          <i /> <i /> <i />
        </span>
        <span className="project-card__tag">{tag}</span>
      </div>

      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__desc">{project.description}</p>

      {project.technologies?.length > 0 && (
        <div className="project-card__tech">
          {project.technologies.map((t) => (
            <span key={t} className="project-card__tech-chip">
              {t}
            </span>
          ))}
        </div>
      )}

      {project.note && <p className="project-card__note">{project.note}</p>}

      <div className="project-card__actions">
        {project.github ? (
          <a href={project.github} target="_blank" rel="noreferrer" className="project-card__link">
            <GithubIcon width={16} height={16} /> GitHub <ArrowRightIcon width={14} height={14} />
          </a>
        ) : (
          <span className="project-card__link project-card__link--disabled">Repo link coming soon</span>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="project-card__link project-card__link--demo"
          >
            <ExternalLinkIcon width={16} height={16} /> Live Demo
          </a>
        )}
      </div>
    </article>
  );
}
