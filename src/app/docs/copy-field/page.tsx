import { CopyFieldDemo } from "@/components/demos/copy-field-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { copyFieldCode } from "@/lib/code-snippets";

export const metadata = { title: "Copy Field | AtlanticUI" };

export default function CopyFieldPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Copy Field</h1>
      <p className="mt-3 text-neutral-400">Copy a read-only value or select it manually when clipboard access is unavailable.</p>
      <ComponentPreview code={copyFieldCode}>
        <CopyFieldDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>copy-field.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { CopyField } from \"./copy-field\";\n\nexport function CopyFieldDemo() {\n  return <CopyField label=\"Documentation link\" value=\"https://atlanticui.in/docs/components\" />;\n}\n"}</code></pre>
    </article>
  );
}
