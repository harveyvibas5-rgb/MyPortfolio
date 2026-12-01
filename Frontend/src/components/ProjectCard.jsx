import { ArrowDown, ArrowUpRight, Globe, Sprout } from "lucide-react";
import ProjectGallery from "./ProjectGallery.jsx";

function ProjectPreview({ project }) {
  if (project.images?.length) {
    return <ProjectGallery images={project.images} domain={project.domain} />;
  }

  if (project.image) {
    return (
      <div className="mx-auto w-full max-w-[860px] overflow-hidden rounded-2xl border border-line bg-surface-hover dark:border-white/10 dark:bg-neutral-950">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="block h-auto w-full object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[860px] overflow-hidden rounded-2xl border border-line bg-surface dark:border-white/10 dark:bg-neutral-950">
      <div className="relative flex h-9 items-center gap-1.5 border-b border-line bg-surface-hover px-4 dark:border-white/10 dark:bg-neutral-900">
        {[1, 2, 3].map((dot) => (
          <span key={dot} className="size-2 rounded-full bg-neutral-500" />
        ))}

        <span className="absolute left-1/2 -translate-x-1/2 text-[10px] text-secondary">
          {project.preview === "cropee"
            ? "cropee.garden"
            : "analytics / overview"}
        </span>
      </div>

      {project.preview === "cropee" ? (
        <div className="space-y-4 bg-page p-5 text-green-900 dark:bg-[#e4e4e4]">
          <b className="text-xl font-bold tracking-tight">cropee.</b>

          <div className="flex items-center justify-between rounded-xl bg-green-100 p-5">
            <div>
              <strong className="text-2xl font-bold leading-tight">
                Fresh from
                <br />
                the farm.
              </strong>

              <small className="mt-2 block text-sm">
                Support local. Shop fresh.
              </small>
            </div>

            <Sprout size={42} />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            {["Carrots", "Tomatoes", "Leafy greens"].map((item) => (
              <span key={item} className="rounded-md bg-green-100 p-2">
                {item}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4 p-5 text-primary">
          <b className="text-sm font-semibold">Analytics overview</b>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-line bg-surface-hover p-3 dark:border-neutral-800 dark:bg-neutral-900">
              <span className="text-xs text-secondary">Revenue</span>

              <strong className="mt-1 block text-xl">$24,580</strong>
            </div>

            <div className="rounded-lg border border-line bg-surface-hover p-3 dark:border-neutral-800 dark:bg-neutral-900">
              <span className="text-xs text-secondary">Growth</span>

              <strong className="mt-1 block text-xl">+18.2%</strong>
            </div>
          </div>

          <svg
            viewBox="0 0 300 75"
            className="w-full text-neutral-500"
            aria-hidden="true"
          >
            <path
              d="M0 15H300M0 35H300M0 55H300"
              stroke="currentColor"
              opacity=".15"
            />

            <path
              d="M0 65L30 44L60 51L90 35L120 40L150 20L180 30L210 13L240 20L270 7L300 3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

export default function ProjectCard({ project }) {
  return (
    <article
      className={`
        rounded-[28px] border border-line
        bg-surface p-4 text-primary
        transition-colors duration-300
        dark:border-white/10
        dark:bg-[#0d0d0d]
        sm:p-5
        ${project.featured ? "col-span-full mx-auto w-full max-w-4xl" : ""}
      `}
    >
      {/* Featured project heading */}
      {project.featured && (
        <div className="mb-4 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.2em] text-secondary">
          <span>Featured Project / 2026</span>

          <button
            type="button"
            onClick={(event) => {
              event.currentTarget
                .closest("article")
                ?.querySelector("[data-project-details]")
                ?.scrollIntoView({
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? "instant"
                    : "smooth",
                  block: "start",
                });
            }}
            className="
              inline-flex h-10 w-10 cursor-pointer
              items-center justify-center
              rounded-full border border-line
              bg-surface-hover text-secondary
              transition-colors duration-300
              hover:bg-neutral-300
              dark:border-white/10
              dark:bg-[#111111]
              dark:text-neutral-300
              dark:hover:bg-neutral-800
            "
            aria-label="Scroll to project details"
          >
            <ArrowDown size={18} />
          </button>
        </div>
      )}

      {/* Project image gallery */}
      <ProjectPreview project={project} />

      {/* Project information */}
      <div
        data-project-details
        className="mt-6 scroll-mt-28 border-t border-line pt-6 dark:border-white/10"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-3xl font-semibold tracking-tight text-primary">
              {project.title}
            </h3>

            <span className="mt-2 block text-sm uppercase tracking-wider text-secondary">
              {project.type.toUpperCase()} · FULL-STACK DEVELOPMENT
            </span>
            <span className="mt-2 block text-sm uppercase tracking-wider text-secondary">
              <b>ROLE: FULL-STACK DEVELOPER</b>
            </span>
          </div>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title}`}
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-full border border-line
                bg-surface-hover text-primary
                transition-colors duration-300
                hover:bg-neutral-900
                hover:text-neutral-100
                dark:border-white/15
                dark:bg-transparent
                dark:text-neutral-300
                dark:hover:bg-neutral-200
                dark:hover:text-black
              "
            >
              <ArrowUpRight size={20} />
            </a>
          )}
        </div>

        {/* Description */}
        <p className="mt-4 max-w-3xl text-sm leading-7 text-secondary">
          {project.description}
        </p>

        {/* Technologies used */}
        <div className="mt-6">
          <h4 className="mb-3 text-xs font-medium uppercase tracking-wider text-secondary">
            Technologies Used
          </h4>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-lg border border-line
                  bg-surface-hover px-3 py-2
                  text-xs font-medium text-secondary
                  transition-colors duration-200
                  hover:border-neutral-400
                  hover:bg-neutral-300
                  dark:border-neutral-700
                  dark:bg-[#171717]
                  dark:text-neutral-300
                  dark:hover:border-neutral-500
                  dark:hover:bg-neutral-800
                "
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Live website link */}
        {project.featured && project.url && (
          <div className="mt-6">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2
                rounded-full border border-line
                bg-surface-hover px-5 py-3
                text-sm text-primary
                transition-colors duration-300
                hover:bg-neutral-900
                hover:text-neutral-100
                dark:border-white/15
                dark:bg-transparent
                dark:text-neutral-200
                dark:hover:bg-neutral-200
                dark:hover:text-black
              "
            >
              <Globe size={16} />
              Visit live website
              <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
