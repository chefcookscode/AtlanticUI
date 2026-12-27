import { FilterChipsDemo } from "@/components/demos/filter-chips-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { filterChipsCode } from "@/lib/code-snippets";

export const metadata = { title: "Filter Chips | AtlanticUI" };

export default function FilterChipsPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Filter Chips</h1>
      <p className="mt-3 text-neutral-400">Toggle several filters independently. Clear all selections in one step to restore the complete list.</p>
      <ComponentPreview code={filterChipsCode}>
        <FilterChipsDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>filter-chips.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { useState } from \"react\";\nimport { FilterChips } from \"./filter-chips\";\n\nexport function FilterChipsDemo() {\n  const [filters, setFilters] = useState([\"Design\"]);\n  return (\n    <div className=\"space-y-3 text-center\">\n      <FilterChips label=\"Topics\" options={[\"Design\", \"React\", \"CSS\"]} value={filters} onChange={setFilters} />\n      <output className=\"text-sm text-neutral-300\">{filters.join(\" + \") || \"All topics\"}</output>\n    </div>\n  );\n}\n"}</code></pre>
    </article>
  );
}
