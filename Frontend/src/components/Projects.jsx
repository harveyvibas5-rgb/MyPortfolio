import { projects } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";
export default function Projects() {
  return (
    <section
      className="scroll-mt-24 border-t border-neutral-200 py-14 lg:py-[clamp(65px,6vw,120px)] dark:border-neutral-800"
      id="projects"
    >
      <div className="mx-auto w-[90%] max-w-[1664px] lg:w-[84%]">
        <SectionHeading
          label="01 — SELECTED WORK"
          title="Featured Projects"
          description="Turning ideas into real-world solutions."
        />
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
