import { ArrowDown, ArrowUpRight, Globe, Sprout } from "lucide-react";
import ProjectGallery from "./ProjectGallery.jsx";

function ProjectPreview({ project }) {
  if (project.images?.length) {
    return <ProjectGallery images={project.images} domain={project.domain} />;
  }

  if (project.image) {
    return (
      <div className="mx-auto w-full max-w-[860px] overflow-hidden rounded-2xl border border-white/10 bg-neutral-950">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="aspect-video w-full object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[860px] overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
      <div className="relative flex h-9 items-center gap-1.5 border-b border-white/10 bg-neutral-900 px-4">
        {[1, 2, 3].map((dot) => (
          <span key={dot} className="size-2 rounded-full bg-neutral-500" />
        ))}

        <span className="absolute left-1/2 -translate-x-1/2 text-[10px] text-neutral-400">
          {project.preview === "cropee"
            ? "cropee.garden"
            : "analytics / overview"}
        </span>
      </div>

      {project.preview === "cropee" ? (
        <div className="space-y-4 bg-white p-5 text-green-900">
          <b className="text-xl font-bold tracking-tight">cropee.</b>

          <div className="flex items-center justify-between rounded-xl bg-green-50 p-5">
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
              <span key={item} className="rounded-md bg-green-50 p-2">
                {item}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4 p-5 text-neutral-900 dark:text-neutral-100">
          <b className="text-sm font-semibold">Analytics overview</b>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900">
              <span className="text-xs text-neutral-500">Revenue</span>
              <strong className="mt-1 block text-xl">$24,580</strong>
            </div>

            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900">
              <span className="text-xs text-neutral-500">Growth</span>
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
      className={`rounded-[28px] border border-white/10 bg-[#0d0d0d] p-4 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.02)] sm:p-5 ${
        project.featured ? "col-span-full mx-auto w-full max-w-4xl" : ""
      }`}
    >
      {project.featured && (
        <div className="mb-4 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
          <span>Featured Project / 2026</span>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-neutral-300 transition hover:bg-neutral-800"
            aria-label="Project controls"
          >
            <ArrowDown size={18} />
          </button>
        </div>
      )}

      <ProjectPreview project={project} />

      <div className="mt-6 border-t border-white/10 pt-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-3xl font-semibold tracking-tight text-white">
              {project.title}
            </h3>

            <span className="mt-2 block text-sm uppercase tracking-wider text-neutral-300">
              {project.type.toUpperCase()} · FULL-STACK DEVELOPMENT
            </span>
          </div>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition hover:bg-white hover:text-black"
            >
              <ArrowUpRight size={20} />
            </a>
          )}
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-neutral-400">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-[#111111] px-3 py-1.5 text-xs text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.featured && project.url && (
          <div className="mt-6">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-neutral-200 transition hover:bg-white hover:text-black"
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
