import Link from "next/link";
import { CodeTabs } from "@/components/ui/code-tabs";

export const metadata = { title: "Installation | AtlanticUI" };

function installCommands(packages: string) {
  return [
    { label: "npm", code: `npm install ${packages}` },
    { label: "pnpm", code: `pnpm add ${packages}` },
    { label: "Yarn", code: `yarn add ${packages}` },
    { label: "Bun", code: `bun add ${packages}` },
  ];
}

export default function InstallationPage() {
  return (
    <article className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Installation</h1>
      <p className="leading-relaxed text-neutral-300">
        Start with a React project configured for TypeScript and Tailwind CSS.
        Choose the setup below for the component you want to copy.
      </p>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">No extra packages</h2>
        <p className="text-neutral-300">Skip straight to the source for these components.</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            ["Code Tabs", "code-tabs"],
            ["Command Palette", "command-palette"],
            ["Comparison Slider", "comparison-slider"],
            ["FAQ Accordion", "faq-accordion"],
            ["File Tree", "file-tree"],
            ["Tag Input", "tag-input"],
            ["Progress Stepper", "progress-stepper"],
            ["Segmented Control", "segmented-control"],
            ["Star Rating", "star-rating"],
          ].map(([name, slug]) => (
            <li key={slug}>
              <Link className="underline underline-offset-4" href={`/docs/${slug}`}>{name}</Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Components that use the class name helper</h2>
        <p>Choose one command for your component, then add the helper below.</p>
        <h3 className="font-medium">
          <Link href="/docs/spotlight" className="underline underline-offset-4">Spotlight Card</Link>
        </h3>
        <CodeTabs label="Spotlight Card installation" tabs={installCommands("clsx tailwind-merge")} />
        <h3 className="font-medium">
          <Link href="/docs/bento-grid" className="underline underline-offset-4">Bento Grid</Link>,{" "}
          <Link href="/docs/stacked-gallery" className="underline underline-offset-4">Stacked Card Gallery</Link>,{" "}
          <Link href="/docs/expandable-navbar" className="underline underline-offset-4">Expandable Navbar</Link> and{" "}
          <Link href="/docs/morphing-dropdown" className="underline underline-offset-4">Morphing Dropdown</Link>
        </h3>
        <CodeTabs
          label="Motion component installation"
          tabs={installCommands("clsx tailwind-merge framer-motion")}
        />
        <h3 className="font-medium">Set up the class name helper</h3>
        <p className="leading-relaxed text-neutral-300">
          Reuse your existing <code>cn</code> helper or add this function to{" "}
          <code>src/lib/utils.ts</code> if <code>@</code> points to <code>src</code>.
          Adjust the import if your project uses another path.
        </p>
        <CodeTabs
          label="Class name helper"
          tabs={[{
            label: "src/lib/utils.ts",
            code: `import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`,
          }]}
        />
      </section>
      <h2 className="text-xl font-semibold">Add the component</h2>
      <ol className="list-decimal space-y-3 pl-5 leading-relaxed text-neutral-300">
        <li>Copy the component source into your project.</li>
        <li>Check the imports and adjust any path aliases to match your project.</li>
        <li>Import the component where you need it and customize its props and styles.</li>
      </ol>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Troubleshooting</h2>
        <details>
          <summary className="cursor-pointer font-medium">Cannot resolve @/lib/utils</summary>
          <p className="mt-2 text-neutral-300">Check where your TypeScript paths map @/*. If the helper sits beside your component, change the import to <code>./utils</code>.</p>
        </details>
        <details>
          <summary className="cursor-pointer font-medium">Event handlers cannot cross a server boundary</summary>
          <p className="mt-2 text-neutral-300">In the Next.js App Router, put state and callbacks together in a client wrapper. Keep <code>&quot;use client&quot;</code> above its imports and render that wrapper from your server page.</p>
        </details>
        <details>
          <summary className="cursor-pointer font-medium">Markup appears without styles</summary>
          <p className="mt-2 text-neutral-300">Check that the page loads your Tailwind stylesheet. Try a static class like <code>p-4</code> in the same file and make sure Tailwind scans the directory where you saved the source.</p>
        </details>
      </section>
      <Link className="inline-block underline underline-offset-4 hover:text-white" href="/docs/spotlight">
        Start with the Spotlight Card
      </Link>
    </article>
  );
}
