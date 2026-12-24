"use client";

import { useState } from "react";
import { TagInput } from "@/components/ui/tag-input";

const topics = ["Design", "React", "Motion", "TypeScript", "CSS", "Icons"];

export function TagInputDemo() {
  const [tags, setTags] = useState(["React", "Design"]);
  const suggestions = topics.filter((topic) => !tags.some((tag) => tag.toLowerCase() === topic.toLowerCase()));

  return (
    <div className="mx-auto w-full min-w-0 max-w-md">
      <TagInput label="Project topics" value={tags} onChange={setTags} maxTags={5} />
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
    </div>
  );
}
