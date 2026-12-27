import { ProjectSorter } from "@/components/demos/project-sorter";
import { CodeTabs } from "@/components/ui/code-tabs";
import { SegmentedControlDemo } from "@/components/demos/segmented-control-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { segmentedControlCode } from "@/lib/code-snippets";

export const metadata = { title: "Segmented Control | AtlanticUI" };

const example = `"use client";

import { useState } from "react";
import { SegmentedControl } from "./segmented-control";

export function ViewPicker() {
  const [view, setView] = useState("list");

  return (
    <SegmentedControl
      label="View"
      name="view"
      options={[
        { label: "List", value: "list" },
        { label: "Grid", value: "grid" },
        { label: "Map", value: "map", disabled: true },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`;

export default function SegmentedControlPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Segmented Control</h1>
      <p className="mt-3 text-neutral-400">
        Choose one of a few related options. Try switching the reporting period below,
        or Tab to the selected option and use the arrow keys.
      </p>
      <ComponentPreview code={segmentedControlCode}>
        <SegmentedControlDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="mt-2 text-neutral-300">
        Save the source as <code>segmented-control.tsx</code> alongside your React component.
        It uses Tailwind CSS and native radio buttons. Give each option a unique string value
        and keep the selection in the parent.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-200">
        <code>{example}</code>
      </pre>
      <p className="mt-4 text-neutral-300">
        The <code>label</code> names the group for screen readers. Supply a unique <code>name</code> to
        submit the selected value with a form. Otherwise each control gets its own generated name.
        Set <code>disabled</code> on one option or the whole control.
      </p>
      <section className="mt-10 min-w-0 space-y-4 border-t border-neutral-800 pt-6">
        <h2 className="text-xl font-semibold">A sortable project list</h2>
        <p className="text-sm leading-relaxed text-neutral-300">Switch between alphabetical, recent and priority order. Sorting a copy keeps the original array intact.</p>
        <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
          <ProjectSorter />
        </div>
        <details>
          <summary className="mb-3 cursor-pointer text-sm font-medium">View and copy this example</summary>
          <CodeTabs label="A sortable project list source" tabs={[{
            label: "project-sorter.tsx",
            code: "\"use client\";\n\nimport { useState } from \"react\";\nimport { SegmentedControl } from \"./segmented-control\";\n\nconst projects = [\n  { name: \"Harbor\", priority: 1, days: 5 },\n  { name: \"Atlas\", priority: 3, days: 2 },\n  { name: \"Orbit\", priority: 2, days: 1 },\n];\n\nexport function ProjectSorter() {\n  const [sort, setSort] = useState(\"name\");\n  const sorted = [...projects].sort((a, b) => {\n    if (sort === \"recent\") return a.days - b.days;\n    if (sort === \"priority\") return a.priority - b.priority;\n    return a.name.localeCompare(b.name, \"en\");\n  });\n  return (\n    <div className=\"space-y-3\">\n      <SegmentedControl label=\"Sort projects\" value={sort} onValueChange={setSort}\n        options={[{ label: \"Name\", value: \"name\" }, { label: \"Recent\", value: \"recent\" },\n          { label: \"Priority\", value: \"priority\" }]} />\n      <ol aria-live=\"polite\" className=\"divide-y divide-neutral-800\">\n        {sorted.map(item => (\n          <li key={item.name} className=\"flex flex-wrap justify-between gap-2 py-3\">\n            {item.name}\n            <span className=\"text-sm text-neutral-400\">P{item.priority} · {item.days}d ago</span>\n          </li>\n        ))}\n      </ol>\n    </div>\n  );\n}\n",
          }]} />
        </details>
      </section>
    </article>
  );
}
