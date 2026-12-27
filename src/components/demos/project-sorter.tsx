"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";

const projects = [
  { name: "Harbor", priority: 1, days: 5 },
  { name: "Atlas", priority: 3, days: 2 },
  { name: "Orbit", priority: 2, days: 1 },
];

export function ProjectSorter() {
  const [sort, setSort] = useState("name");
  const sorted = [...projects].sort((a, b) => {
    if (sort === "recent") return a.days - b.days;
    if (sort === "priority") return a.priority - b.priority;
    return a.name.localeCompare(b.name, "en");
  });
  return (
    <div className="space-y-3">
      <SegmentedControl label="Sort projects" value={sort} onValueChange={setSort}
        options={[{ label: "Name", value: "name" }, { label: "Recent", value: "recent" },
          { label: "Priority", value: "priority" }]} />
      <ol aria-live="polite" className="divide-y divide-neutral-800">
        {sorted.map(item => (
          <li key={item.name} className="flex flex-wrap justify-between gap-2 py-3">
            {item.name}
            <span className="text-sm text-neutral-400">P{item.priority} · {item.days}d ago</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
