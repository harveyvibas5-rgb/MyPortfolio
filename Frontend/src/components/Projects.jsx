import { projects } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";
export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          label="01 — SELECTED WORK"
          title="Featured projects"
          description="Turning ideas into real-world solutions."
        />
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
