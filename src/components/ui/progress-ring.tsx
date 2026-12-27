"use client";

export function ProgressRing({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  const percent = max > 0 && Number.isFinite(value) ? Math.round(Math.min(1, Math.max(0, value / max)) * 100) : 0;
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={percent} className="mx-auto w-fit text-center">
      <div className="relative grid size-32 place-items-center">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" fill="none" strokeWidth="7" aria-hidden="true">
          <circle cx="50" cy="50" r="44" stroke="currentColor" className="text-neutral-800" />
          <circle cx="50" cy="50" r="44" stroke="currentColor" pathLength="100"
            strokeDasharray="100" strokeDashoffset={100 - percent} strokeLinecap={percent ? "round" : "butt"}
            className="text-orange-300 motion-safe:transition-[stroke-dashoffset] motion-safe:duration-500" />
        </svg>
        <span className="text-2xl font-semibold tabular-nums">{percent}%</span>
      </div>
      <p className="mt-2 text-sm text-neutral-300">{label}</p>
    </div>
  );
}
