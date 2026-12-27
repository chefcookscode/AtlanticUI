import { PaginationDemo } from "@/components/demos/pagination-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { paginationCode } from "@/lib/code-snippets";

export const metadata = { title: "Pagination | AtlanticUI" };

export default function PaginationPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Pagination</h1>
      <p className="mt-3 text-neutral-400">Move through a long collection using a compact window of page numbers and boundary shortcuts.</p>
      <ComponentPreview code={paginationCode}>
        <PaginationDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>pagination.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { useState } from \"react\";\nimport { Pagination } from \"./pagination\";\n\nexport function PaginationDemo() {\n  const [page, setPage] = useState(5);\n  return (\n    <div className=\"space-y-4 text-center\">\n      <Pagination page={page} pages={18} onChange={setPage} />\n      <output className=\"text-sm text-neutral-400\">Page {page} of 18</output>\n    </div>\n  );\n}\n"}</code></pre>
    </article>
  );
}
