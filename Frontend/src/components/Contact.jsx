import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio.js";
export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-neutral-200 py-14 lg:py-[clamp(65px,6vw,120px)] dark:border-neutral-800">
      <div className="mx-auto w-[90%] max-w-[1664px] lg:w-[84%]">
        <div className="rounded-2xl border border-neutral-200 bg-white bg-[radial-gradient(ellipse_at_50%_110%,#0000000e,transparent_75%)] px-5 py-[clamp(40px,5vw,90px)] text-center dark:border-neutral-800 dark:bg-neutral-900 dark:bg-[radial-gradient(ellipse_at_50%_110%,#ffffff16,transparent_75%)]">
          <div className="font-mono text-xs tracking-wide text-neutral-600 dark:text-neutral-400">// 03 — WHAT'S NEXT?</div>
          <h2 className="my-5 text-[clamp(32px,4vw,64px)] font-semibold leading-tight tracking-[-.045em]">
            Let's build something
            <br />
            <span className="bg-linear-to-r from-neutral-900 via-neutral-600 to-neutral-500 bg-clip-text text-transparent dark:from-neutral-100 dark:via-neutral-400 dark:to-neutral-500">great together.</span>
          </h2>
          <p className="mx-auto my-5 max-w-[500px] text-neutral-600 dark:text-neutral-400">Have a project in mind? I'd love to hear from you.</p>
          {profile.email ? (
            <a className="inline-flex items-center justify-center gap-3 rounded-lg border border-neutral-300 px-5 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 motion-reduce:transform-none dark:border-neutral-700 bg-linear-to-br from-neutral-900 to-neutral-600 text-white dark:from-neutral-100 dark:to-neutral-400 dark:text-neutral-950" href={`mailto:${profile.email}`}>
              Get in touch <ArrowUpRight size={18} />
            </a>
          ) : (
            <p className="mt-5 text-sm text-neutral-500">Contact details coming soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}
