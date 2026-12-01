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
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-neutral-50/95 backdrop-blur-xl dark:border-neutral-800 dark:bg-[#090909]/95">
      <nav className="mx-auto w-[90%] max-w-[1664px] lg:w-[84%] relative flex min-h-[70px] items-center justify-between gap-4 md:min-h-[82px] min-[1600px]:min-h-[108px]" aria-label="Main navigation">
        <a className="text-[27px] font-bold tracking-[-.065em] [&_span]:text-neutral-500" href="#home" aria-label="Home">
          <span>&lt;</span>dev<span>/&gt;</span>
        </a>
        <div id="nav-links" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-2 rounded-b-xl border border-neutral-200 bg-white p-4 text-sm text-neutral-600 md:static md:flex md:flex-row md:gap-6 md:border-0 md:bg-transparent md:p-0 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 md:dark:bg-transparent [&_a]:rounded [&_a]:p-2 [&_a:hover]:text-neutral-950 dark:[&_a:hover]:text-white`}>
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a className="inline-flex items-center justify-center gap-3 rounded-lg border border-neutral-300 px-5 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 motion-reduce:transform-none dark:border-neutral-700 bg-white text-neutral-900 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800 hidden lg:inline-flex" href="#contact">
            Let's talk <ArrowUpRight size={16} />
          </a>
          <button
          type="button"
            className="grid size-10 cursor-pointer place-items-center rounded-lg border border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 md:hidden"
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
