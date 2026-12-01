import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  ["Home", "home"],
  ["Projects", "projects"],
  ["About Me", "about"],
  ["Contact", "contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const handleNavigation = (event, id) => {
    event.preventDefault();

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", window.location.pathname);

    setOpen(false);
  };

  return (
    <header
      className="
        sticky top-0 z-30
        border-b border-line
        bg-navbar/95 backdrop-blur-xl
        transition-colors duration-300
      "
    >
      <nav
        className="
          relative mx-auto flex min-h-[70px]
          w-[90%] max-w-[1664px]
          items-center justify-between gap-4
          md:min-h-[82px]
          lg:w-[84%]
          min-[1600px]:min-h-[108px]
        "
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          className="
            text-[27px] font-bold
            tracking-[-.065em] text-primary
            [&_span]:text-neutral-500
          "
          href="#home"
          aria-label="Home"
          onClick={(event) => handleNavigation(event, "home")}
        >
          <span>&lt;</span>Harvey.dev<span>/&gt;</span>
        </a>

        {/* Navigation links */}
        <div
          id="nav-links"
          className={`
            ${open ? "flex" : "hidden"}
            absolute inset-x-0 top-full
            flex-col gap-2 rounded-b-xl
            border border-line
            bg-navbar p-4
            text-sm text-secondary
            transition-colors duration-300
            md:static md:flex md:flex-row
            md:gap-6 md:border-0
            md:bg-transparent md:p-0
            dark:border-neutral-800
            dark:bg-neutral-900
            md:dark:bg-transparent
            [&_a]:rounded
            [&_a]:p-2
            [&_a]:transition-colors
            [&_a:hover]:text-primary
          `}
        >
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(event) => handleNavigation(event, id)}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Navbar controls */}
        <div className="flex items-center gap-3">
          {/* Light / Dark mode */}
          <ThemeToggle />

          {/* Let's talk button */}
          <a
            href="#contact"
            onClick={(event) => handleNavigation(event, "contact")}
            className="
              hidden items-center justify-center gap-3
              rounded-lg border border-line
              bg-surface-hover
              px-5 py-3.5
              text-sm font-semibold text-primary
              transition-all duration-300
              hover:-translate-y-0.5
              hover:border-neutral-400
              hover:bg-neutral-300
              motion-reduce:transform-none
              dark:border-neutral-700
              dark:bg-neutral-900
              dark:text-neutral-100
              dark:hover:bg-neutral-800
              lg:inline-flex
            "
          >
            Let's talk <ArrowUpRight size={16} />
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            className="
              grid size-10 cursor-pointer
              place-items-center rounded-lg
              border border-line
              bg-surface-hover text-primary
              transition-colors duration-300
              hover:bg-neutral-300
              dark:border-neutral-700
              dark:bg-neutral-900
              dark:text-neutral-200
              dark:hover:bg-neutral-800
              md:hidden
            "
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
