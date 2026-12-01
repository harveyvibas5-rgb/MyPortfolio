export default function SkillCard({
  icon: Icon,
  title,
  description,
  technologies = [],
}) {
  return (
    <article
      className="
        group flex h-full flex-col
        rounded-2xl border border-line
        bg-linear-to-br from-surface to-page
        p-5 sm:p-6
        transition-all duration-300
        hover:-translate-y-1
        hover:border-neutral-400
        hover:shadow-lg
        dark:border-neutral-800
        dark:from-[#171717]
        dark:to-[#111111]
        dark:hover:border-neutral-600
        dark:hover:shadow-white/5
        motion-reduce:transform-none
        motion-reduce:transition-none
      "
    >
      {/* Category icon */}
      <div
        className="
          mb-5 flex size-12 items-center
          justify-center rounded-xl
          border border-line
          bg-surface-hover
          text-secondary
          transition-colors duration-300
          group-hover:bg-neutral-300
          dark:border-neutral-700
          dark:bg-neutral-800
          dark:text-neutral-300
          dark:group-hover:bg-neutral-700
        "
      >
        {Icon && <Icon size={23} strokeWidth={1.6} />}
      </div>

      {/* Category title */}
      <h3 className="text-lg font-semibold tracking-tight text-primary">
        {title}
      </h3>

      {/* Category description */}
      {description && (
        <p className="mt-2 text-sm leading-relaxed text-secondary">
          {description}
        </p>
      )}

      {/* Technology tags */}
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {technologies.map((technology) => (
          <span
            key={technology}
            className="
              rounded-lg border border-line
              bg-surface-hover px-3 py-1.5
              text-xs font-medium text-secondary
              transition-colors duration-200
              hover:border-neutral-400
              hover:bg-neutral-300
              dark:border-neutral-700
              dark:bg-[#1c1c1c]
              dark:text-neutral-300
              dark:hover:border-neutral-500
              dark:hover:bg-neutral-800
            "
          >
            {technology}
          </span>
        ))}
      </div>
    </article>
  );
}
