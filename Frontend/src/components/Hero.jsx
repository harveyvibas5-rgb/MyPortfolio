import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolio.js";
import OrbitalGraphic from "./OrbitalGraphic.jsx";
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          {profile.available && (
            <span className="status">
              <i />
              Available for opportunities
            </span>
          )}
          <p className="mono intro">Hello, world. I'm {profile.name}.</p>
          <h1>
            Design. Develop.
            <br />
            <span className="gradient-text">Make it work.</span>
          </h1>
          <p className="hero-description">
            {profile.role} crafting thoughtful digital experiences through clean
            code and purposeful design.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">
              Explore my work <ArrowUpRight size={18} />
            </a>
            <a className="button secondary" href="#contact">
              Get in touch
            </a>
          </div>
          <div className="socials">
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
      <div className="container hero-bottom mono">
        <span>BASED IN {profile.location.toUpperCase()}</span>
        <a href="#projects">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
        <span>PORTFOLIO / {new Date().getFullYear()}</span>
      </div>
    </section>
  );
}
