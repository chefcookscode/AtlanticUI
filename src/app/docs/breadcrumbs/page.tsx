import { BreadcrumbsDemo } from "@/components/demos/breadcrumbs-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { breadcrumbsCode } from "@/lib/code-snippets";

export const metadata = { title: "Breadcrumbs | AtlanticUI" };

export default function BreadcrumbsPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Breadcrumbs</h1>
      <p className="mt-3 text-neutral-400">Navigate a page hierarchy. The final item marks the current page and long labels wrap on small screens.</p>
      <ComponentPreview code={breadcrumbsCode}>
        <BreadcrumbsDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>breadcrumbs.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { Breadcrumbs } from \"./breadcrumbs\";\n\nexport function BreadcrumbsDemo() {\n  return <Breadcrumbs items={[\n    { label: \"Home\", href: \"/\" },\n    { label: \"Components\", href: \"/docs/components\" },\n    { label: \"Breadcrumbs\", href: \"/docs/breadcrumbs\" },\n  ]} />;\n}\n"}</code></pre>
    </article>
  );
}
