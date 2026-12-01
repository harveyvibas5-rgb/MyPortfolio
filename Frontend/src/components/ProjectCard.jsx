import { ArrowUpRight, Sprout } from "lucide-react";
function ProjectPreview({ project }) {
  if (project.image)
    return (
      <img
        className="project-image"
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
      />
    );
  return (
    <div className="project-preview">
      <div
        className={`mock-browser ${project.preview}`}
        aria-label="Illustrative project mockup"
      >
        <div className="browser-bar">
          <i />
          <i />
          <i />
          <span>
            {project.preview === "cropee"
              ? "cropee.garden"
              : "analytics / overview"}
          </span>
        </div>
        {project.preview === "cropee" ? (
          <div className="mock-body">
            <b className="cropee-logo">cropee.</b>
            <div className="farm-banner">
              <div>
                <strong>
                  Fresh from
                  <br />
                  the farm.
                </strong>
                <small>Support local. Shop fresh.</small>
              </div>
              <Sprout size={58} />
            </div>
            <div className="produce">
              <span>Carrots</span>
              <span>Tomatoes</span>
              <span>Leafy greens</span>
            </div>
          </div>
        ) : (
          <div className="mock-body">
            <b>Analytics overview</b>
            <div className="mock-stats">
              <div>
                Revenue<strong>$24,580</strong>
              </div>
              <div>
                Growth<strong>+18.2%</strong>
              </div>
            </div>
            <svg viewBox="0 0 300 75" aria-hidden="true">
              <path
                d="M0 15H300M0 35H300M0 55H300"
                stroke="currentColor"
                opacity=".12"
              />
              <path
                d="M0 65L30 44L60 51L90 35L120 40L150 20L180 30L210 13L240 20L270 7L300 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectPreview project={project} />
      <div className="project-title">
        <h3>{project.title}</h3>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${project.title}`}
          >
            <ArrowUpRight size={22} />
          </a>
        )}
      </div>
      <span className="mono project-type">{project.type.toUpperCase()}</span>
      <p>{project.description}</p>
      <div className="tags">
        {project.tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </article>
  );
}
