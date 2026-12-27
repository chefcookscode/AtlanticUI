"use client";

import { useState } from "react";
import { TagInput } from "@/components/ui/tag-input";

const projects = [
  { name: "Atlas", topics: ["react", "css"] },
  { name: "Compass", topics: ["react", "design"] },
  { name: "Ink", topics: ["css", "design"] },
];

export function TopicFilter() {
  const [tags, setTags] = useState(["React"]);
  const results = projects.filter(project =>
    tags.every(tag => project.topics.includes(tag.trim().toLowerCase())));
  return (
    <div className="space-y-4">
      <TagInput label="Filter by topic" value={tags} onChange={setTags} />
      <p role="status" className="text-sm">{results.length} matching projects</p>
      <ul className="divide-y divide-neutral-800">
        {results.map(project => (
          <li key={project.name} className="flex flex-wrap justify-between gap-2 py-2">
            {project.name}
            <span className="text-sm text-neutral-400">{project.topics.join(" · ")}</span>
          </li>
        ))}
      </ul>
      <button type="button" className="text-sm underline" onClick={() => setTags([])}>Clear filters</button>
    </div>
  );
}
