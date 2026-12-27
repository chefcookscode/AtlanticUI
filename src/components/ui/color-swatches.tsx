"use client";

import { useId } from "react";

export function ColorSwatches({ label, colors, value, onChange }: {
  label: string; colors: readonly { name: string; hex: string }[];
  value: string; onChange: (hex: string) => void;
}) {
  const group = useId();
  return (
    <fieldset className="mx-auto w-fit max-w-full">
      <legend className="mb-3 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-3">
        {colors.map(({ name, hex }) => (
          <label key={hex} className="cursor-pointer">
            <input type="radio" name={group} value={hex} aria-label={name} checked={value === hex}
              className="peer sr-only" onChange={() => onChange(hex)} />
            <span style={{ backgroundColor: hex }} aria-hidden="true"
              className="grid size-11 place-items-center rounded-full border border-neutral-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4">
              {value === hex && <span className="grid size-6 place-items-center rounded-full bg-black text-white">✓</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
