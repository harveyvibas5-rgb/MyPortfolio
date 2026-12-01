import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolio.js";
import OrbitalGraphic from "./OrbitalGraphic.jsx";
export default function Hero() {
  return (
    <section id="home" className="flex min-h-[calc(100svh-70px)] scroll-mt-24 flex-col bg-[radial-gradient(ellipse_at_77%_43%,#0000000e,transparent_44%)] md:min-h-[calc(100svh-82px)] min-[1600px]:min-h-[calc(100svh-108px)] dark:bg-[radial-gradient(ellipse_at_77%_43%,#ffffff16,transparent_44%)]">
      <div className="mx-auto w-[90%] max-w-[1664px] lg:w-[84%] grid flex-1 items-center gap-5 py-12 md:grid-cols-[1.2fr_1fr] md:gap-[4%] md:py-[70px]">
        <div className="min-w-0">
          {profile.available && (
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-3.5 py-2 text-xs text-neutral-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400">
              <i className="size-2 rounded-full bg-neutral-500 shadow-[0_0_10px_#aaa] dark:bg-neutral-300" />
              Available for opportunities
            </span>
          )}
          <p className="font-mono text-xs tracking-wide text-neutral-600 dark:text-neutral-400 mb-5 mt-8">Hello, world. I'm {profile.name}.</p>
          <h1 className="mb-6 text-[clamp(42px,9vw,65px)] font-semibold leading-[1.08] tracking-[-.065em] md:text-[clamp(42px,5.6vw,112px)]">
            Design. Develop.
            <br />
            <span className="bg-linear-to-r from-neutral-900 via-neutral-600 to-neutral-500 bg-clip-text text-transparent dark:from-neutral-100 dark:via-neutral-400 dark:to-neutral-500">Make it work.</span>
          </h1>
          <p className="mb-8 max-w-[610px] text-[clamp(16px,1.25vw,23px)] leading-relaxed text-neutral-600 dark:text-neutral-400">
            {profile.role} crafting thoughtful digital experiences through clean
            code and purposeful design.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a className="inline-flex items-center justify-center gap-3 rounded-lg border border-neutral-300 px-5 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 motion-reduce:transform-none dark:border-neutral-700 bg-linear-to-br from-neutral-900 to-neutral-600 text-white dark:from-neutral-100 dark:to-neutral-400 dark:text-neutral-950" href="#projects">
              Explore my work <ArrowUpRight size={18} />
            </a>
            <a className="inline-flex items-center justify-center gap-3 rounded-lg border border-neutral-300 px-5 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 motion-reduce:transform-none dark:border-neutral-700 bg-white text-neutral-900 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800" href="#contact">
              Get in touch
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-neutral-500 empty:hidden [&_a]:inline-flex [&_a]:items-center [&_a]:gap-2 [&_a:hover]:text-neutral-900 dark:[&_a:hover]:text-white">
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub
              </a>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn
              </a>
            )}
            {profile.email && (
              <a href={`mailto:${profile.email}`}>
                <Mail size={17} /> Email
              </a>
            )}
          </div>
        </div>
        <OrbitalGraphic />
      </div>
      <div className="mx-auto w-[90%] max-w-[1664px] lg:w-[84%] font-mono text-xs tracking-wide text-neutral-600 dark:text-neutral-400 flex min-h-[55px] flex-wrap items-center justify-between gap-3 border-t border-neutral-200 py-3 text-[10px] md:min-h-[70px] md:text-xs dark:border-neutral-800 [&_a]:inline-flex [&_a]:items-center [&_a]:gap-2">
        <span>BASED IN {profile.location.toUpperCase()}</span>
        <a href="#projects">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
        <span className="hidden sm:inline">PORTFOLIO / {new Date().getFullYear()}</span>
      </div>
    </section>
  );
}
