import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-neutral-800 bg-neutral-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#431407_0%,transparent_55%)]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:py-28">
        <div>
          <h1 className="max-w-xl text-5xl leading-[0.98] font-black tracking-tight text-white sm:text-7xl">
            React components <span className="text-orange-400">in motion.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-300 sm:text-lg">
            Try animated layouts, galleries, and navigation. Copy the React source and make it yours.
          </p>
          <a
            href="#components"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-orange-400 px-5 py-3 text-sm font-bold text-neutral-950 transition-colors hover:bg-orange-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300"
          >
            Browse components <ArrowDown aria-hidden="true" className="size-4" />
          </a>
        </div>

        <figure className="min-w-0 rounded-3xl border border-orange-300/20 bg-neutral-950/80 p-2 shadow-2xl shadow-orange-950/40">
          <Spotlight
            fill="rgba(251, 146, 60, 0.48)"
            className="min-h-56 rounded-[1.25rem] border-orange-300/15 bg-[radial-gradient(ellipse_at_bottom,#431407,transparent_70%)] text-center sm:min-h-72"
          >
            <Sparkles aria-hidden="true" className="mx-auto size-12 text-orange-300 sm:size-16" />
            <p className="mt-5 text-sm text-neutral-300 [@media(hover:none)]:hidden">
              Move your pointer over the card
            </p>
          </Spotlight>
          <figcaption className="flex items-center justify-between gap-4 px-4 py-3">
            <span className="text-sm font-semibold text-white">Spotlight Card</span>
            <Link
              href="/docs/spotlight"
              className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-orange-300 hover:text-orange-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300"
            >
              View source <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
