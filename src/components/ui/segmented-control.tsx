"use client";

import { useId } from "react";

export interface SegmentedControlProps<T extends string> {
  label: string;
  name?: string;
  options: readonly { label: string; value: T; disabled?: boolean }[];
  value: T;
  onValueChange: (value: T) => void;
  disabled?: boolean;
}

export function SegmentedControl<T extends string>({
  label,
  name,
  options,
  value,
  onValueChange,
  disabled,
}: SegmentedControlProps<T>) {
  const groupId = useId();
  const selected = options.findIndex((option) => option.value === value);
  if (!options.length) return null;

  return (
    <fieldset disabled={disabled} className="min-w-0 rounded-xl border border-neutral-800 bg-neutral-950 p-1">
      <legend className="sr-only">{label}</legend>
      <div className="relative grid auto-cols-fr grid-flow-col">
        {selected >= 0 && (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 rounded-lg bg-neutral-800 shadow-sm motion-safe:transition-[inset-inline-start] motion-safe:duration-200"
            style={{
              width: `${100 / options.length}%`,
              insetInlineStart: `${(selected * 100) / options.length}%`,
            }}
          />
        )}
        {options.map((option) => (
          <label key={option.value} className="@container relative min-w-0">
            <input
              type="radio"
              name={name ?? groupId}
              value={option.value}
              checked={option.value === value}
              disabled={option.disabled}
              onChange={() => onValueChange(option.value)}
              className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
            <span className="flex h-full min-h-9 items-center justify-center rounded-lg px-0.5 py-1 text-center text-xs font-medium wrap-anywhere @min-[4rem]:px-2 @min-[4rem]:text-sm text-neutral-400 peer-checked:text-white peer-hover:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-orange-400 peer-disabled:opacity-50 forced-colors:peer-checked:underline">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
