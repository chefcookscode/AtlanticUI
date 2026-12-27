import { ProgressRingDemo } from "@/components/demos/progress-ring-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { progressRingCode } from "@/lib/code-snippets";

export const metadata = { title: "Progress Ring | AtlanticUI" };

export default function ProgressRingPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Progress Ring</h1>
      <p className="mt-3 text-neutral-400">Show progress toward a numeric target. Values outside the range are clamped and reduced motion is respected.</p>
      <ComponentPreview code={progressRingCode}>
        <ProgressRingDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>progress-ring.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { useState } from \"react\";\nimport { ProgressRing } from \"./progress-ring\";\n\nexport function ProgressRingDemo() {\n  const [value, setValue] = useState(68);\n  return (\n    <div className=\"space-y-4 text-center\">\n      <ProgressRing label=\"Storage used\" value={value} />\n      <input aria-label=\"Adjust usage\" type=\"range\" value={value} onChange={e => setValue(e.target.valueAsNumber)} />\n    </div>\n  );\n}\n"}</code></pre>
    </article>
  );
}
