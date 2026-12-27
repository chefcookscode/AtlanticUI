"use client";

export function QuantityStepper({ label, value, onChange, min = 0, max = 99, name }: {
  label: string; value: number; onChange: (next: number) => void;
  min?: number; max?: number; name?: string;
}) {
  const control = "size-11 rounded-lg bg-neutral-800 text-xl disabled:opacity-35";
  return (
    <div role="group" aria-label={label} className="mx-auto w-fit space-y-2 text-center">
      <p className="text-sm text-neutral-300">{label}</p>
      <div className="flex items-center gap-3 rounded-xl border border-neutral-700 p-1">
        <button type="button" className={control} aria-label={"Decrease " + label}
          disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <output className="min-w-12 text-lg tabular-nums">{value}</output>
        <button type="button" className={control} aria-label={"Increase " + label}
          disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
      {name && <input type="hidden" name={name} value={value} />}
    </div>
  );
}
