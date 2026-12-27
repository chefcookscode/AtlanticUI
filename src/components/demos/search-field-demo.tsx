"use client";

import { useState } from "react";
import { SearchField } from "@/components/ui/search-field";

export function SearchFieldDemo() {
  const [query, setQuery] = useState("");
  const matches = ["Overview", "Projects", "Settings"].filter(item =>
    item.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="mx-auto max-w-sm space-y-3">
      <SearchField label="Find a page" value={query} onChange={setQuery} />
      <p role="status" className="text-sm text-neutral-300">{matches.join(" · ") || "No pages found"}</p>
    </div>
  );
}
