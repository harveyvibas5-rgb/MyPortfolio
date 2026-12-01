import {
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Download,
} from "lucide-react";

import { profile } from "../data/portfolio.js";

export default function Contact() {
  const secondaryButton = `
    inline-flex items-center justify-center gap-2.5
    rounded-xl border border-line
    bg-surface-hover px-6 py-4
    text-sm font-semibold text-primary
    transition-all duration-300
    hover:-translate-y-1
    hover:border-neutral-400
    hover:bg-neutral-300
    dark:border-neutral-700
    dark:bg-[#191919]
    dark:text-neutral-200
    dark:hover:border-neutral-500
    dark:hover:bg-neutral-800
    motion-reduce:transform-none
  `;

  return (
    <section
      id="contact"
      className="
        scroll-mt-24 border-t border-line
        py-14 lg:py-[clamp(65px,6vw,120px)]
        dark:border-neutral-800
      "
    >
      <div className="mx-auto w-[90%] max-w-[1664px] lg:w-[84%]">
        <div
          className="
            rounded-2xl border border-line
            bg-surface
            bg-[radial-gradient(ellipse_at_50%_110%,#0000000e,transparent_75%)]
            px-5 py-[clamp(40px,5vw,90px)]
            text-center
            transition-colors duration-300
            dark:border-neutral-800
            dark:bg-[#171717]
            dark:bg-[radial-gradient(ellipse_at_50%_110%,#ffffff16,transparent_75%)]
          "
        >
          {/* Section label */}
          <div className="font-mono text-xs tracking-widest text-secondary">
            // 03 — GET IN TOUCH
          </div>

          {/* Availability badge */}
          {profile.available && (
            <div className="mt-7 flex justify-center">
              <span
                className="
                  inline-flex items-center gap-2
                  rounded-full border border-line
                  bg-surface-hover px-4 py-2
                  text-xs text-secondary
                  dark:border-neutral-700
                  dark:bg-neutral-900
                  dark:text-neutral-300
                "
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-neutral-400 opacity-60 motion-reduce:animate-none" />

                  <span className="relative inline-flex size-2 rounded-full bg-neutral-500 shadow-[0_0_10px_#aaa] dark:bg-neutral-200" />
                </span>
                Open to opportunities
              </span>
            </div>
          )}

          {/* Main heading */}
          <h2
            className="
              mb-6 mt-7
              text-[clamp(32px,4vw,64px)]
              font-semibold leading-tight
              tracking-[-0.045em]
              text-primary
            "
          >
            Let's build something
            <br />
            <span
              className="
                bg-linear-to-r
                from-neutral-900
                via-neutral-600
                to-neutral-500
                bg-clip-text text-transparent
                dark:from-neutral-100
                dark:via-neutral-400
                dark:to-neutral-500
              "
            >
              great together.
            </span>
          </h2>

          {/* Contact description */}
          <p
            className="
              mx-auto max-w-[650px]
              text-base leading-relaxed
              text-secondary
            "
          >
            I'm open to internship and entry-level opportunities, exciting
            projects, and meaningful collaborations. Let's connect and create
            something impactful.
          </p>

          {/* Contact buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            {/* Email */}
            {profile.email && (
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center justify-center gap-3
                  rounded-xl border border-line
                  bg-linear-to-br
                  from-neutral-900 to-neutral-600
                  px-6 py-4
                  text-sm font-semibold text-white
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-lg
                  dark:border-neutral-600
                  dark:from-neutral-100
                  dark:to-neutral-400
                  dark:text-neutral-950
                  dark:hover:shadow-white/10
                  motion-reduce:transform-none
                "
              >
                <Mail size={18} />
                Send me an email
                <ArrowUpRight size={16} />
              </a>
            )}

            {/* LinkedIn */}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                <Linkedin size={18} />
                LinkedIn
                <ArrowUpRight size={16} />
              </a>
            )}

            {/* GitHub */}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                <Github size={18} />
                GitHub
                <ArrowUpRight size={16} />
              </a>
            )}

            {/* Resume / CV */}
            {profile.resume && (
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                <Download size={18} />
                View CV
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>

          {/* Display email address */}
          {profile.email && (
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-6 inline-block text-sm
                text-secondary
                transition-colors
                hover:text-primary
              "
            >
              {profile.email}
            </a>
          )}

          {/* Fallback */}
          {!profile.email &&
            !profile.github &&
            !profile.linkedin &&
            !profile.resume && (
              <p className="mt-5 text-sm text-muted">
                Contact details coming soon.
              </p>
            )}

          {/* Bottom divider */}
          <div className="mx-auto mt-10 h-px max-w-[650px] bg-line dark:bg-neutral-700/60" />

          {/* Location */}
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-secondary">
            <MapPin size={16} />
            Based in the {profile.location}
          </div>
        </div>
      </div>
    </section>
  );
}
