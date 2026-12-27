"use client";

import { type ReactNode } from "react";

export function Disclosure({ title, children, defaultOpen = false }: {
  title: string; children: ReactNode; defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} className="group mx-auto max-w-lg rounded-xl border border-neutral-700 bg-neutral-900">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-4 font-medium">
        {title}
        <span aria-hidden="true" className="text-xl text-orange-300 motion-safe:transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="border-t border-neutral-800 p-4 text-sm leading-relaxed text-neutral-300">{children}</div>
    </details>
  );
}
