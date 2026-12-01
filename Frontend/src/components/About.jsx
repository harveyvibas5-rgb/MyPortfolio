import {
  Code2,
  Database,
  Cloud,
  GitBranch,
  Github,
  Layers,
  Atom,
  Braces,
} from "lucide-react";
import { profile, skills } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";
const icons = [Braces, Atom, Code2, Layers, GitBranch, Github, Database, Cloud];
export default function About() {
  return (
    <section className="scroll-mt-24 border-t border-neutral-200 py-14 lg:py-[clamp(65px,6vw,120px)] dark:border-neutral-800" id="about">
      <div className="mx-auto w-[90%] max-w-[1664px] lg:w-[84%]">
        <SectionHeading label="02 — ABOUT ME" title="Behind the screen" />
        <p className="max-w-[850px] text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">{profile.bio}</p>
        <div className="font-mono text-xs tracking-wide text-neutral-600 dark:text-neutral-400 mt-9">MY TECH STACK</div>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {skills.map((skill, i) => {
            const Icon = icons[i] || Code2;
            return (
              <div className="flex items-center gap-3 rounded-lg border border-neutral-200 bg-white p-3 text-sm transition hover:border-neutral-500 sm:p-5 dark:border-neutral-800 dark:bg-neutral-900 [&_svg]:shrink-0 [&_svg]:text-neutral-500" key={skill}>
                <Icon size={22} />
                {skill}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
