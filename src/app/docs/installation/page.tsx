import Link from "next/link";

export const metadata = { title: "Installation | AtlanticUI" };

export default function InstallationPage() {
  return (
    <article className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Installation</h1>
      <p className="leading-relaxed text-neutral-300">
        Start with a React project configured for TypeScript and Tailwind CSS.
        Choose the setup below for the component you want to copy.
      </p>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Install packages</h2>
        <p className="text-neutral-300">
          <Link href="/docs/faq-accordion" className="underline underline-offset-4">FAQ Accordion</Link> uses
          native HTML and needs no additional packages.
        </p>
        <p>For Spotlight Card, run</p>
        <pre className="overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-sm">
          <code>npm install clsx tailwind-merge</code>
        </pre>
        <p>For Bento Grid, Stacked Card Gallery, Expandable Navbar, or Morphing Dropdown, run</p>
        <pre className="overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-sm">
          <code>npm install clsx tailwind-merge framer-motion</code>
        </pre>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Set up the class name helper</h2>
        <p className="leading-relaxed text-neutral-300">
          If the snippet imports <code>cn</code> from <code>@/lib/utils</code>, reuse your existing
          helper or add this function to <code>src/lib/utils.ts</code> when <code>@</code> points
          to <code>src</code>. Adjust the import if your project uses another path.
        </p>
        <pre className="overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-sm">
          <code>{`import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`}</code>
        </pre>
      </section>
      <h2 className="text-xl font-semibold">Add the component</h2>
      <ol className="list-decimal space-y-3 pl-5 leading-relaxed text-neutral-300">
        <li>Copy the component source into your project.</li>
        <li>Check the imports and adjust any path aliases to match your project.</li>
        <li>Import the component where you need it and customize its props and styles.</li>
      </ol>
      <Link className="inline-block underline underline-offset-4 hover:text-white" href="/docs/spotlight">
        Start with the Spotlight Card
      </Link>
    </article>
  );
}
