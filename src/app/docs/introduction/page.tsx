import Link from "next/link";

export const metadata = { title: "Introduction | AtlanticUI" };

export default function IntroductionPage() {
  return (
    <article className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Introduction</h1>
      <p className="leading-relaxed text-neutral-300">
        AtlanticUI is a collection of animated React components for landing pages.
        Preview a component, copy its source into your project, and adapt it to your design.
      </p>
      <h2 className="text-xl font-semibold">Explore the library</h2>
      <ul className="space-y-3 text-neutral-300">
        <li><Link className="underline underline-offset-4 hover:text-white" href="/docs/installation">Set up your project</Link></li>
        <li><Link className="underline underline-offset-4 hover:text-white" href="/docs/spotlight">Preview the Spotlight Card</Link></li>
      </ul>
    </article>
  );
}
