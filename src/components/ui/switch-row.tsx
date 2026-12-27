"use client";

import { useId } from "react";

export function SwitchRow({ label, description, checked, onChange, name, disabled }: {
  label: string; description?: string; checked: boolean; onChange: (value: boolean) => void;
  name?: string; disabled?: boolean;
}) {
  const id = useId();
  return (
    <label className="mx-auto flex max-w-md cursor-pointer items-center justify-between gap-5 rounded-xl border border-neutral-700 p-4 has-disabled:opacity-50">
      <span>
        <span id={id} className="font-medium">{label}</span>
        {description && <span id={id + "-hint"} className="mt-1 block text-sm text-neutral-400">{description}</span>}
      </span>
      <input type="checkbox" role="switch" className="peer sr-only" aria-labelledby={id}
        aria-describedby={description ? id + "-hint" : undefined} disabled={disabled}
        checked={checked} name={name} onChange={e => onChange(e.target.checked)} />
      <span aria-hidden="true" className="flex h-7 w-12 shrink-0 items-center rounded-full bg-neutral-700 p-1 peer-checked:bg-orange-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4">
        <span className={"size-5 rounded-full motion-safe:transition-transform " + (checked ? "translate-x-5 bg-black" : "bg-white")} />
      </span>
    </label>
  );
}
