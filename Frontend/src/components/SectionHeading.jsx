export default function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <div className="mono">// {label}</div>
      <h2>
        {title}
        <span>.</span>
      </h2>
      {description && <p>{description}</p>}
    </div>
  );
}
