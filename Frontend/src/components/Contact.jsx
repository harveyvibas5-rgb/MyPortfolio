import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio.js";
export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-card">
          <div className="mono">// 03 — WHAT'S NEXT?</div>
          <h2>
            Let's build something
            <br />
            <span className="gradient-text">great together.</span>
          </h2>
          <p>Have a project in mind? I'd love to hear from you.</p>
          {profile.email ? (
            <a className="button primary" href={`mailto:${profile.email}`}>
              Get in touch <ArrowUpRight size={18} />
            </a>
          ) : (
            <p className="placeholder-note">Contact details coming soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}
