"use client";

import { useId } from "react";

export function CharacterCounter({ label, value, onChange, limit, name }: {
  label: string; value: string; onChange: (value: string) => void; limit: number; name?: string;
}) {
  const id = useId();
  const remaining = limit - value.length;
  return (
    <div className="mx-auto max-w-md space-y-2">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <textarea id={id} name={name} value={value} rows={3} maxLength={limit}
        aria-describedby={id + "-count"} onChange={e => onChange(e.target.value)}
        className="block w-full resize-y rounded-xl border border-neutral-700 bg-neutral-900 p-3 focus:outline-orange-400" />
      <p id={id + "-count"} className={"text-right text-sm tabular-nums " + (remaining <= 10 ? "text-orange-300" : "text-neutral-400")}>
        {remaining} remaining
      </p>
    </div>
  );
}
