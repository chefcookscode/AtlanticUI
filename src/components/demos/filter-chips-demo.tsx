"use client";

import { useState } from "react";
import { FilterChips } from "@/components/ui/filter-chips";

export function FilterChipsDemo() {
  const [filters, setFilters] = useState(["Design"]);
  return (
    <div className="space-y-3 text-center">
      <FilterChips label="Topics" options={["Design", "React", "CSS"]} value={filters} onChange={setFilters} />
      <output className="text-sm text-neutral-300">{filters.join(" + ") || "All topics"}</output>
    </div>
  );
}
