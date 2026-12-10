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
            React components <span className="text-orange-400">in motion.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-neutral-300 sm:text-lg">
            Try animated layouts, galleries, and navigation. Copy the React source and make it yours.
          </p>
          <a
            href="#components"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-orange-400 px-5 py-3 text-sm font-bold text-neutral-950 transition-colors hover:bg-orange-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300"
          >
            Browse components <ArrowDown aria-hidden="true" className="size-4" />
          </a>
        </div>

        <Link href="/docs/spotlight" className="mt-5 inline-flex items-center gap-1 text-sm text-neutral-300 underline-offset-4 hover:underline">
          Explore Spotlight Card <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
