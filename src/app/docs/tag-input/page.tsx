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
    </article>
  );
}
