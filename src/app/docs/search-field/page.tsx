import { SearchFieldDemo } from "@/components/demos/search-field-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { searchFieldCode } from "@/lib/code-snippets";

export const metadata = { title: "Search Field | AtlanticUI" };

export default function SearchFieldPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Search Field</h1>
      <p className="mt-3 text-neutral-400">Filter a list as you type. Escape clears the query and the clear button returns focus to the field.</p>
      <ComponentPreview code={searchFieldCode}>
        <SearchFieldDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>search-field.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { useState } from \"react\";\nimport { SearchField } from \"./search-field\";\n\nexport function SearchFieldDemo() {\n  const [query, setQuery] = useState(\"\");\n  const matches = [\"Overview\", \"Projects\", \"Settings\"].filter(item =>\n    item.toLowerCase().includes(query.trim().toLowerCase()));\n  return (\n    <div className=\"mx-auto max-w-sm space-y-3\">\n      <SearchField label=\"Find a page\" value={query} onChange={setQuery} />\n      <p role=\"status\" className=\"text-sm text-neutral-300\">{matches.join(\" · \") || \"No pages found\"}</p>\n    </div>\n  );\n}\n"}</code></pre>
    </article>
  );
}
