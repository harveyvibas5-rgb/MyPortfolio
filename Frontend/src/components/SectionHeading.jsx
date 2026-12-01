export default function SectionHeading({ label, title, description }) {
  return (
    <div className="mb-5">
      <div className="font-mono text-lg tracking-wide text-neutral-600 dark:text-neutral-400">
        // {label}
      </div>
      <h2 className="my-4 text-[clamp(32px,3.3vw,64px)] font-semibold leading-tight tracking-[-.045em]">
        {title}
        <span className="text-neutral-500">.</span>
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          {description}
        </p>
      )}
    </div>
  );
}
