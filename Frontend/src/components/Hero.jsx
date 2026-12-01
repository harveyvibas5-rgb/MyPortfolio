import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  FileText,
} from "lucide-react";

import { profile } from "../data/portfolio.js";
import OrbitalGraphic from "./OrbitalGraphic.jsx";

export default function Hero() {
  const handleNameHover = (event) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    element.style.setProperty("--mouse-x", `${x}%`);
    element.style.setProperty("--mouse-y", `${y}%`);
  };
  return (
    <section
      id="home"
      className="
        flex min-h-[calc(100svh-70px)]
        scroll-mt-24 flex-col
        bg-[radial-gradient(ellipse_at_77%_43%,#0000000e,transparent_44%)]
        md:min-h-[calc(100svh-82px)]
        min-[1600px]:min-h-[calc(100svh-108px)]
        dark:bg-[radial-gradient(ellipse_at_77%_43%,#ffffff16,transparent_44%)]
      "
    >
      {/* Main hero content */}
      <div
        className="
          mx-auto grid w-[90%] max-w-[1664px]
          flex-1 items-center gap-8 py-12
          md:grid-cols-[1.3fr_1fr]
          md:gap-[4%] md:py-[70px]
          lg:w-[84%]
        "
      >
        {/* Left side */}
        <div className="min-w-0">
          {/* Availability badge */}
          {profile.available && (
            <span
              className="
                inline-flex items-center gap-2
                rounded-full border border-line
                bg-surface px-4 py-2.5
                text-sm text-secondary
                transition-colors duration-300
                dark:border-neutral-700
                dark:bg-neutral-900
                dark:text-neutral-300
              "
            >
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-neutral-400 opacity-50 motion-reduce:animate-none" />

                <span className="relative inline-flex size-2.5 rounded-full bg-neutral-500 shadow-[0_0_12px_#aaa] dark:bg-neutral-200" />
              </span>
              Available for opportunities
            </span>
          )}

          {/* Introduction */}
          <p
            className="
              mb-4 mt-9 font-mono
              text-sm uppercase tracking-[0.15em]
              text-secondary
            "
          >
            Hello, world. I'm
          </p>

          {/* Main name */}
          <h1
            onMouseMove={handleNameHover}
            className="
    interactive-name
    w-fit max-w-full cursor-default
    bg-clip-text text-transparent
    text-[clamp(48px,10vw,80px)]
    font-bold leading-[1.15]
    tracking-[-0.065em]
    pr-2 pb-2
    md:text-[clamp(48px,6.8vw,140px)]
  "
          >
            {profile.name}
          </h1>

          {/* Aspiring label */}
          <p
            className="
              mt-5 font-mono text-sm uppercase
              tracking-[0.15em] text-secondary
            "
          >
            4TH-YEAR BSIT STUDENT · ASPIRING
          </p>

          {/* Professional role */}
          <h2
            onMouseMove={handleNameHover}
            className="
    interactive-name
    mt-1 w-fit max-w-full cursor-default
    bg-clip-text text-transparent
    text-[clamp(23px,4.5vw,36px)]
    font-semibold leading-[1.2]
    tracking-[-0.045em]
    pr-2 pb-1
    md:text-[clamp(24px,3vw,58px)]
  "
          >
            Full-Stack Web Developer
          </h2>

          {/* Minimal accent line */}
          <div className="my-8 h-0.5 w-12 rounded-full bg-neutral-400 dark:bg-neutral-500" />

          {/* Short description */}
          <p
            className="
              mb-9 max-w-[680px]
              text-[clamp(16px,1.35vw,23px)]
              leading-relaxed text-secondary
            "
          >
            I develop modern, responsive, and user-friendly web applications
            that combine clean code, intuitive design, and seamless user
            experiences.
          </p>

          {/* Call-to-action buttons */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Explore my work */}
            <a
              href="#projects"
              className="
                inline-flex items-center justify-center gap-3
                rounded-xl border border-line
                bg-linear-to-br
                from-neutral-900 to-neutral-600
                px-7 py-4
                text-sm font-semibold text-neutral-100
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-lg
                motion-reduce:transform-none
                dark:border-neutral-600
                dark:from-neutral-100
                dark:to-neutral-400
                dark:text-neutral-950
                dark:hover:shadow-white/10
              "
            >
              Explore my work
              <ArrowUpRight size={19} />
            </a>

            {/* Get in touch */}
            <a
              href="#contact"
              className="
                inline-flex items-center justify-center
                rounded-xl border border-line
                bg-surface px-7 py-4
                text-sm font-semibold text-primary
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-surface-hover
                motion-reduce:transform-none
                dark:border-neutral-700
                dark:bg-neutral-900
                dark:text-neutral-100
                dark:hover:bg-neutral-800
              "
            >
              Get in touch
            </a>
          </div>

          {/* Social links */}
          <div
            className="
              mt-7 flex flex-wrap items-center gap-7
text-base font-medium text-secondary
              empty:hidden
              [&_a]:inline-flex
              [&_a]:items-center
              [&_a]:gap-2
              [&_a]:transition-colors
              [&_a]:duration-300
              [&_a:hover]:text-primary
            "
          >
            {/* GitHub */}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={17} />
                GitHub
              </a>
            )}

            {/* LinkedIn */}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={17} />
                LinkedIn
              </a>
            )}

            {/* Email */}
            {profile.email && (
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Mail size={17} />
                Email
              </a>
            )}

            {/* Resume */}
            {profile.resume && (
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={17} />
                Résumé
                <ArrowUpRight size={12} />
              </a>
            )}
          </div>
        </div>

        {/* Right side - orbital graphic */}
        <div className="mx-auto hidden w-full max-w-[720px] md:block">
          <OrbitalGraphic />
        </div>
      </div>

      {/* Bottom hero information */}
      <div
        className="
          mx-auto flex min-h-[55px]
          w-[90%] max-w-[1664px]
          flex-wrap items-center justify-between
          gap-3 border-t border-line
          py-4 font-mono text-[10px]
          tracking-wide text-secondary
          md:min-h-[70px] md:text-xs
          lg:w-[84%]
          dark:border-neutral-800
        "
      >
        {/* Location */}
        <span className="inline-flex items-center gap-2">
          <MapPin size={14} />
          BASED IN {profile.location.toUpperCase()}
        </span>

        {/* Scroll button */}
        <a
          href="#projects"
          className="
            inline-flex items-center gap-2
            transition-colors hover:text-primary
          "
        >
          <ArrowDown
            size={15}
            className="animate-bounce motion-reduce:animate-none"
          />
          SCROLL TO EXPLORE
        </a>

        {/* Portfolio year */}
        <span className="hidden sm:inline">
          PORTFOLIO / {new Date().getFullYear()}
        </span>
      </div>
    </section>
  );
}
