export default function OrbitalGraphic() {
  return (
    <svg className="mx-auto w-full max-w-[280px] text-neutral-500 md:max-w-[650px] dark:text-neutral-400" viewBox="0 0 500 500" aria-hidden="true">
      <defs>
        <radialGradient id="glow">
          <stop stopColor="currentColor" stopOpacity=".15" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path
            d="M28 0H0V28"
            stroke="currentColor"
            strokeOpacity=".07"
            fill="none"
          />
        </pattern>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="currentColor" stopOpacity=".8" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <circle cx="250" cy="250" r="250" fill="url(#glow)" />
      <rect width="500" height="500" fill="url(#grid)" />
      <g fill="none" stroke="currentColor" opacity=".15">
        <circle cx="250" cy="250" r="218" />
        <circle cx="250" cy="250" r="185" strokeDasharray="3 8" />
        <circle cx="250" cy="250" r="150" />
      </g>
      <g className="[transform-box:view-box] origin-center motion-safe:animate-[spin_40s_linear_infinite]" fill="none" stroke="currentColor">
        <ellipse
          cx="250"
          cy="250"
          rx="205"
          ry="95"
          transform="rotate(-35 250 250)"
          opacity=".6"
        />
        <ellipse
          cx="250"
          cy="250"
          rx="205"
          ry="95"
          transform="rotate(35 250 250)"
          opacity=".3"
        />
        <circle cx="415" cy="132" r="5" fill="currentColor" />
        <circle cx="85" cy="368" r="3" fill="currentColor" />
      </g>
      <rect
        x="145"
        y="145"
        width="210"
        height="210"
        rx="36"
        className="fill-neutral-200 dark:fill-neutral-900"
        stroke="url(#metal)"
        strokeWidth="2"
      />
      <rect
        x="153"
        y="153"
        width="194"
        height="194"
        rx="30"
        fill="none"
        stroke="currentColor"
        opacity=".08"
      />
      <path
        d="M218 214L178 250L218 286M282 214L322 250L282 286M268 200L232 300"
        fill="none"
        stroke="url(#metal)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="currentColor" opacity=".5" fontFamily="monospace" fontSize="12">
        <text x="15" y="25">
          01 / CREATE
        </text>
        <text x="365" y="485">
          02 / INNOVATE
        </text>
      </g>
    </svg>
  );
}
