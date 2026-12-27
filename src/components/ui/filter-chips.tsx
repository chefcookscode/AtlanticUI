"use client";

export function FilterChips({ label, options, value, onChange }: {
  label: string; options: readonly string[]; value: readonly string[]; onChange: (next: string[]) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center justify-center gap-2">
      {options.map(option => {
        const active = value.includes(option);
        return (
          <button type="button" key={option} aria-pressed={active}
            onClick={() => onChange(active ? value.filter(item => item !== option) : [...value, option])}
            className="rounded-full border border-neutral-700 px-4 py-2 text-sm aria-pressed:bg-white aria-pressed:text-black">
            {active && <span aria-hidden="true">✓ </span>}{option}
          </button>
        );
      })}
      <button type="button" disabled={!value.length} onClick={() => onChange([])}
        className="p-2 text-sm underline disabled:opacity-40">Clear all</button>
    </div>
  );
}
