"use client";

import { useRef } from "react";

export function SearchField({ label, value, onChange }: {
  label: string; value: string; onChange: (query: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center rounded-xl border border-neutral-700 bg-neutral-900 px-3 focus-within:ring-2 focus-within:ring-orange-400">
      <input ref={input} aria-label={label} placeholder={label} value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Escape" && value && !e.nativeEvent.isComposing) {
            e.stopPropagation();
            onChange("");
          }
        }} className="min-w-0 flex-1 py-3 outline-none" />
      {value && <button type="button" aria-label="Clear search" className="p-2 text-sm"
        onClick={() => { onChange(""); input.current?.focus(); }}>Clear</button>}
    </div>
  );
}
