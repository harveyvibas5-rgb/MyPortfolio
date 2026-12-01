import {
  Monitor,
  Server,
  Database,
  Cloud,
  Workflow,
  Terminal,
} from "lucide-react";

import { profile, skillCategories } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";
import SkillCard from "./SkillCard.jsx";

const categoryIcons = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  cloud: Cloud,
  integration: Workflow,
  tools: Terminal,
};

export default function About() {
  return (
    <section
      id="about"
      className="
        scroll-mt-24
        border-t border-neutral-200
        py-20 lg:py-28
        dark:border-neutral-800
      "
    >
      <div className="mx-auto w-full max-w-[1680px] px-6 sm:px-10 lg:px-16">
        {/* Section heading */}
        <SectionHeading label="02 — ABOUT ME" title="Behind the screen" />

        {/* Personal introduction */}
        <p
          className="
            mt-6 max-w-3xl
            text-base leading-8
            text-neutral-600
            dark:text-neutral-400
          "
        >
          {profile.bio}
        </p>

        {/* Technical skills header */}
        <div className="mb-6 mt-12">
          <span className="font-mono text-xs tracking-widest text-neutral-500 dark:text-neutral-400">
            TECHNICAL SKILLS
          </span>

          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            My technology stack
          </h3>

          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            Technologies and tools I use to build web applications.
          </p>
        </div>

        {/* Categorized technical skills */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category) => (
            <SkillCard
              key={category.id}
              icon={categoryIcons[category.id] || Terminal}
              title={category.title}
              description={category.description}
              technologies={category.technologies}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
