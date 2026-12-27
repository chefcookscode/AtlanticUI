import { DisclosureDemo } from "@/components/demos/disclosure-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { disclosureCode } from "@/lib/code-snippets";

export const metadata = { title: "Disclosure | AtlanticUI" };

export default function DisclosurePage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Disclosure</h1>
      <p className="mt-3 text-neutral-400">Reveal supporting information with a native disclosure. Set defaultOpen to show the content initially.</p>
      <ComponentPreview code={disclosureCode}>
        <DisclosureDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>disclosure.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { Disclosure } from \"./disclosure\";\n\nexport function DisclosureDemo() {\n  return (\n    <Disclosure title=\"Build details\">\n      <dl className=\"grid grid-cols-2 gap-2\">\n        <dt>Runtime</dt><dd>Node.js 24</dd>\n        <dt>Duration</dt><dd>42 seconds</dd>\n      </dl>\n    </Disclosure>\n  );\n}\n"}</code></pre>
    </article>
  );
}
