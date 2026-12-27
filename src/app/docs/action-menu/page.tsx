import { ActionMenuDemo } from "@/components/demos/action-menu-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { actionMenuCode } from "@/lib/code-snippets";

export const metadata = { title: "Action Menu | AtlanticUI" };

export default function ActionMenuPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Action Menu</h1>
      <p className="mt-3 text-neutral-400">Open a compact list of actions. Native popover behavior handles outside clicks and Escape.</p>
      <ComponentPreview code={actionMenuCode}>
        <ActionMenuDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>action-menu.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { useState } from \"react\";\nimport { ActionMenu } from \"./action-menu\";\n\nexport function ActionMenuDemo() {\n  const [view, setView] = useState(\"List\");\n  return (\n    <div className=\"space-y-3 text-center\">\n      <ActionMenu label=\"Choose view\" actions={[\"List\", \"Grid\", \"Timeline\"].map(label => ({\n        label, disabled: label === view, run: () => setView(label),\n      }))} />\n      <output>Current view · {view}</output>\n    </div>\n  );\n}\n"}</code></pre>
    </article>
  );
}
