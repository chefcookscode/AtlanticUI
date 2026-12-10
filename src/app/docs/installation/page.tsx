import Link from "next/link";

export const metadata = { title: "Installation | AtlanticUI" };

export default function InstallationPage() {
  return (
    <article className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Installation</h1>
      <p className="leading-relaxed text-neutral-300">
        Start with a React project configured for TypeScript and Tailwind CSS.
        Install the dependencies listed on the page for the component you choose.
      </p>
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
