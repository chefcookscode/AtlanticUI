"use client";

import { useState } from "react";
import { TagInput } from "@/components/ui/tag-input";

const topics = ["Design", "React", "Motion", "TypeScript", "CSS", "Icons"];

export function TagInputDemo() {
  const [tags, setTags] = useState(["React", "Design"]);
  const suggestions = topics.filter((topic) => !tags.some((tag) => tag.toLowerCase() === topic.toLowerCase()));

  const params = new URLSearchParams();
  tags.forEach(tag => params.append("topic", tag));

  return (
    <div className="mx-auto w-full min-w-0 max-w-md">
      <TagInput name="topic" label="Project topics" value={tags} onChange={setTags} maxTags={5} />
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((topic) => (
          <button
            key={topic}
            type="button"
            disabled={tags.length >= 5}
            onClick={() => setTags([...tags, topic])}
            className="rounded-full border border-dashed border-neutral-700 px-3 py-2 text-xs text-neutral-300 enabled:hover:border-orange-400 focus-visible:outline-2 focus-visible:outline-orange-400 disabled:opacity-50"
          >
            + {topic}
          </button>
        ))}
      </div>
      <details className="mt-4 rounded-xl border border-neutral-700 p-3 text-sm">
        <summary className="cursor-pointer">Preview URL parameters</summary>
        <code className="mt-2 block wrap-anywhere text-neutral-300">
          {tags.length ? "?" + params.toString() : "No parameters"}
        </code>
      </details>
    </div>
  );
}
