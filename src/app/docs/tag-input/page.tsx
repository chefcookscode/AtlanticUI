import { TopicFilter } from "@/components/demos/topic-filter";
import { CodeTabs } from "@/components/ui/code-tabs";
import { TagInputDemo } from "@/components/demos/tag-input-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { tagInputCode } from "@/lib/code-snippets";

export const metadata = { title: "Tag Input | AtlanticUI" };

const example = `"use client";

import { useState } from "react";
import { TagInput } from "./tag-input";

export function Topics() {
  const [tags, setTags] = useState(["React"]);
  return (
    <TagInput label="Topics" name="topic" maxTags={5} value={tags} onChange={setTags} />
  );
}`;

export default function TagInputPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Tag Input</h1>
      <p className="mt-3 text-neutral-400">
        Type a topic and press Enter or comma. Try pasting several comma-separated topics at once, or use Backspace in the empty field to remove the last one.
      </p>
      <ComponentPreview code={tagInputCode}>
        <TagInputDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="mt-2 text-neutral-300">
        Save the source as <code>tag-input.tsx</code> alongside your React component.
        It uses React and Tailwind CSS. Keep the tags in the parent and pass a unique list of trimmed strings. Optionally set maxTags and provide a name to submit each tag as a repeated form field.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-200">
        <code>{example}</code>
      </pre>
      <p className="mt-4 text-neutral-300">
        Whitespace and case are ignored when checking for duplicates. Use the Add button on touchscreens. The field keeps unadded text when the limit is reached so you can remove a tag and try again.
      </p>
      <section className="mt-10 min-w-0 space-y-4 border-t border-neutral-800 pt-6">
        <h2 className="text-xl font-semibold">A tag-driven project filter</h2>
        <p className="text-sm leading-relaxed text-neutral-300">Add React, CSS or Design to narrow the project list. Results must match every tag. Remove a tag to broaden the search.</p>
        <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
          <TopicFilter />
        </div>
        <details>
          <summary className="mb-3 cursor-pointer text-sm font-medium">View and copy this example</summary>
          <CodeTabs label="A tag-driven project filter source" tabs={[{
            label: "topic-filter.tsx",
            code: "\"use client\";\n\nimport { useState } from \"react\";\nimport { TagInput } from \"./tag-input\";\n\nconst projects = [\n  { name: \"Atlas\", topics: [\"react\", \"css\"] },\n  { name: \"Compass\", topics: [\"react\", \"design\"] },\n  { name: \"Ink\", topics: [\"css\", \"design\"] },\n];\n\nexport function TopicFilter() {\n  const [tags, setTags] = useState([\"React\"]);\n  const results = projects.filter(project =>\n    tags.every(tag => project.topics.includes(tag.trim().toLowerCase())));\n  return (\n    <div className=\"space-y-4\">\n      <TagInput label=\"Filter by topic\" value={tags} onChange={setTags} />\n      <p role=\"status\" className=\"text-sm\">{results.length} matching projects</p>\n      <ul className=\"divide-y divide-neutral-800\">\n        {results.map(project => (\n          <li key={project.name} className=\"flex flex-wrap justify-between gap-2 py-2\">\n            {project.name}\n            <span className=\"text-sm text-neutral-400\">{project.topics.join(\" · \")}</span>\n          </li>\n        ))}\n      </ul>\n      <button type=\"button\" className=\"text-sm underline\" onClick={() => setTags([])}>Clear filters</button>\n    </div>\n  );\n}\n",
          }]} />
        </details>
      </section>
    </article>
  );
}
