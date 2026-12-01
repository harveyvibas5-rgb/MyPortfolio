import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle.jsx";
const links = [
  ["Home", "home"],
  ["Projects", "projects"],
  ["About", "about"],
  ["Contact", "contact"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <nav className="container nav" aria-label="Main navigation">
        <a className="logo" href="#home" aria-label="Home">
          <span>&lt;</span>dev<span>/&gt;</span>
        </a>
        <div id="nav-links" className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="button secondary nav-contact" href="#contact">
            Let's talk <ArrowUpRight size={16} />
          </a>
          <button
            className="icon-button mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
