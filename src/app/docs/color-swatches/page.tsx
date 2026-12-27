import { ColorSwatchesDemo } from "@/components/demos/color-swatches-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { colorSwatchesCode } from "@/lib/code-snippets";

export const metadata = { title: "Color Swatches | AtlanticUI" };

export default function ColorSwatchesPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Color Swatches</h1>
      <p className="mt-3 text-neutral-400">Choose a color using native radio buttons. A checkmark identifies the selection without relying on color.</p>
      <ComponentPreview code={colorSwatchesCode}>
        <ColorSwatchesDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>color-swatches.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { useState } from \"react\";\nimport { ColorSwatches } from \"./color-swatches\";\n\nexport function ColorSwatchesDemo() {\n  const [color, setColor] = useState(\"#fb923c\");\n  return (\n    <div className=\"space-y-4 text-center\">\n      <ColorSwatches label=\"Accent\" value={color} onChange={setColor} colors={[\n        { name: \"Peach\", hex: \"#fb923c\" }, { name: \"Mint\", hex: \"#6ee7b7\" },\n        { name: \"Sky\", hex: \"#7dd3fc\" }, { name: \"Lilac\", hex: \"#c4b5fd\" },\n      ]} />\n      <output>{color}</output>\n    </div>\n  );\n}\n"}</code></pre>
    </article>
  );
}
