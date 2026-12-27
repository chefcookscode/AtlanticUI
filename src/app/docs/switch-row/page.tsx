import { SwitchRowDemo } from "@/components/demos/switch-row-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { switchRowCode } from "@/lib/code-snippets";

export const metadata = { title: "Switch Row | AtlanticUI" };

export default function SwitchRowPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Switch Row</h1>
      <p className="mt-3 text-neutral-400">Toggle a setting with a labeled switch. Its native checkbox supports keyboard use and form submission.</p>
      <ComponentPreview code={switchRowCode}>
        <SwitchRowDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>switch-row.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { useState } from \"react\";\nimport { SwitchRow } from \"./switch-row\";\n\nexport function SwitchRowDemo() {\n  const [enabled, setEnabled] = useState(true);\n  return <SwitchRow label=\"Weekly digest\" description=\"One summary every Friday.\"\n    checked={enabled} onChange={setEnabled} name=\"digest\" />;\n}\n"}</code></pre>
    </article>
  );
}
