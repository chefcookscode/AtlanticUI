import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative isolate grid min-h-[calc(100dvh-4rem)] place-items-center overflow-hidden border-b border-neutral-800 bg-neutral-950">
      <div
        aria-hidden="true"
        className="atlantic-aurora pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      />
      <div className="mx-auto max-w-5xl px-6 py-16 text-center">
        <div>
          <h1 className="mx-auto max-w-4xl text-6xl leading-[0.98] font-black tracking-tight text-white sm:text-8xl">
            Interfaces with <span className="block bg-gradient-to-r from-orange-300 via-rose-300 to-violet-300 bg-clip-text font-serif font-normal italic text-transparent">a pulse.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-neutral-300 sm:text-lg">
            Try animated React components, copy their source, and shape them to fit your next project.
          </p>
          <div className="mt-8 flex items-stretch justify-center gap-2 sm:gap-4">
            <a href="#components" className="hero-action bg-orange-300 text-neutral-950">
              Browse library <ArrowDown aria-hidden="true" className="size-4 shrink-0" />
            </a>
            <Link href="/docs/spotlight" className="hero-action border border-white/30 bg-neutral-900 text-white">
              Try Spotlight <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
