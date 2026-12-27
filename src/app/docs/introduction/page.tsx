import Link from "next/link";

export const metadata = { title: "Introduction | AtlanticUI" };

export default function IntroductionPage() {
  return (
    <article className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Introduction</h1>
      <p className="leading-relaxed text-neutral-300">
        AtlanticUI is a collection of React components for websites and applications.
        Preview a component, copy its source into your project, and adapt it to your design.
      </p>
      <section className="grid gap-3 sm:grid-cols-2" aria-label="Try an example">
        {[
          ["Build a form", "Collect and validate multiple topics", "tag-input"],
          ["Navigate a workspace", "Find actions with a keyboard", "command-palette"],
          ["Publish help content", "Edit and reorder questions", "faq-accordion"],
          ["Compare designs", "Slide between two local screenshots", "comparison-slider"],
        ].map(([title, task, slug]) => (
          <Link key={slug} href={`/docs/components#preview-${slug}`}
            className="rounded-xl border border-neutral-800 p-4 hover:border-orange-300 focus-visible:outline-orange-400">
            <span className="font-semibold">{title} ↗</span>
            <span className="mt-1 block text-sm text-neutral-400">{task}</span>
          </Link>
        ))}
      </section>
      <h2 className="text-xl font-semibold">Explore the library</h2>
      <ul className="space-y-3 text-neutral-300">
        <li><Link className="underline underline-offset-4 hover:text-white" href="/docs/installation">Set up your project</Link></li>
        <li><Link className="underline underline-offset-4 hover:text-white" href="/docs/spotlight">Preview the Spotlight Card</Link></li>
      </ul>
    </article>
  );
}
