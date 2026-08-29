import { useMemo, useState } from "react";
import { projects, dsaWork, daaWork } from "../data/projects";
import { links } from "../data/links";
import { ROLES } from "../data/roles";
import { useRole } from "../hooks/useRole";
import ProjectCard from "./ProjectCard";
import { useReveal } from "../hooks/useReveal";
import { ChevronRightIcon } from "./icons";
import SectionTag from "./SectionTag";

const github = links.find((l) => l.icon === "github");

export default function Projects() {
  const [ref, visible] = useReveal();
  const { activeRole, toggleRole } = useRole();
  const [showDsa, setShowDsa] = useState(false);
  const [showDaa, setShowDaa] = useState(false);

  const filtered = useMemo(() => {
    if (!activeRole) return projects;
    return projects.filter((p) => p.roles?.includes(activeRole));
  }, [activeRole]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
          <div className="section-head-row">
            <div>
              <SectionTag index="05" label="Project.Lab" />
              <h2 className="section-heading">Things I've built</h2>
            </div>
            {github && (
              <a href={github.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
                All repos on GitHub
              </a>
            )}
          </div>

          <div className="pill-tabs">
            <button
              className={`pill-tab pill-tab--ghost ${!activeRole ? "is-active" : ""}`}
              onClick={() => activeRole && toggleRole(activeRole)}
            >
              All
            </button>
            {ROLES.map((r) => (
              <button
                key={r.id}
                className={`pill-tab pill-tab--ghost ${activeRole === r.id ? "is-active" : ""}`}
                onClick={() => toggleRole(r.id)}
              >
                {r.label}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="project-grid">
              {filtered.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i} />
              ))}
            </div>
          ) : (
            <div className="empty-state card">
              <p>No projects tagged for this role yet — check back soon, or browse all projects above.</p>
            </div>
          )}

          <div className="lab-toggles">
            <button
              className="lab-toggle"
              onClick={() => setShowDsa((s) => !s)}
              aria-expanded={showDsa}
              aria-controls="dsa-lab"
            >
              <ChevronRightIcon
                width={14}
                height={14}
                style={{ transform: showDsa ? "rotate(90deg)" : "none", transition: "transform .25s" }}
              />
              Data Structures &amp; Algorithms ({dsaWork.length})
            </button>
            <button
              className="lab-toggle"
              onClick={() => setShowDaa((s) => !s)}
              aria-expanded={showDaa}
              aria-controls="daa-lab"
            >
              <ChevronRightIcon
                width={14}
                height={14}
                style={{ transform: showDaa ? "rotate(90deg)" : "none", transition: "transform .25s" }}
              />
              Design &amp; Analysis of Algorithms ({daaWork.length})
            </button>
          </div>

          {showDsa && (
            <div id="dsa-lab" className="lab-grid">
              {dsaWork.map((item) => (
                <div key={item.title} className="card lab-card">
                  <h4 className="lab-card__title">{item.title}</h4>
                  <p className="lab-card__desc">{item.description}</p>
                </div>
              ))}
            </div>
          )}

          {showDaa && (
            <div id="daa-lab" className="lab-grid">
              {daaWork.map((item) => (
                <div key={item.title} className="card lab-card">
                  <h4 className="lab-card__title">{item.title}</h4>
                  <p className="lab-card__desc">{item.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
