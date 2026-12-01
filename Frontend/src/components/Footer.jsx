import { ArrowUp } from "lucide-react";
export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 text-xs text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
      <div className="mx-auto w-[90%] max-w-[1664px] lg:w-[84%] flex flex-wrap items-center justify-between gap-4 py-6">
        <span>
          © {new Date().getFullYear()} — Designed & built with passion.
        </span>
        <a href="#home" className="inline-flex items-center gap-2 hover:underline">
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
