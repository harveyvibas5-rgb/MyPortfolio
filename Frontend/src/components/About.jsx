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
    <section className="section" id="about">
      <div className="container">
        <SectionHeading label="02 — ABOUT ME" title="Behind the screen" />
        <p className="bio">{profile.bio}</p>
        <div className="mono stack-heading">MY TECH STACK</div>
        <div className="skills">
          {skills.map((skill, i) => {
            const Icon = icons[i] || Code2;
            return (
              <div className="skill" key={skill}>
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
