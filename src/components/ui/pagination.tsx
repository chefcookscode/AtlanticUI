"use client";

import { Fragment } from "react";

export function Pagination({ page, pages, onChange, label = "Pagination" }: {
  page: number; pages: number; onChange: (page: number) => void; label?: string;
}) {
  if (pages < 2) return null;
  const numbers = [...new Set([1, page - 1, page, page + 1, pages])].filter(n => n > 0 && n <= pages);
  const style = "min-h-10 min-w-10 rounded-lg border border-neutral-700 px-2 hover:bg-neutral-800 disabled:opacity-40 aria-[current=page]:bg-white aria-[current=page]:text-black";
  return (
    <nav aria-label={label} className="flex flex-wrap items-center justify-center gap-1">
      <button type="button" className={style} aria-label="Previous page" disabled={page <= 1} onClick={() => onChange(page - 1)}>←</button>
      {numbers.map((n, i) => (
        <Fragment key={n}>
          {n - numbers[i - 1] > 1 && <span aria-hidden="true">…</span>}
          <button type="button" className={style} aria-current={page === n ? "page" : undefined}
            aria-label={"Page " + n} onClick={() => onChange(n)}>{n}</button>
        </Fragment>
      ))}
      <button type="button" className={style} aria-label="Next page" disabled={page >= pages} onClick={() => onChange(page + 1)}>→</button>
    </nav>
  );
}
