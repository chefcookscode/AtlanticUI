"use client";

import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";

export function PaginationDemo() {
  const [page, setPage] = useState(5);
  return (
    <div className="space-y-4 text-center">
      <Pagination page={page} pages={18} onChange={setPage} />
      <output className="text-sm text-neutral-400">Page {page} of 18</output>
    </div>
  );
}
