"use client";

import { useState, type ReactNode } from "react";

export interface ComparisonSliderProps {
  before: ReactNode;
  after: ReactNode;
  label: string;
  beforeLabel?: string;
  afterLabel?: string;
  defaultPosition?: number;
  className?: string;
}

export function ComparisonSlider({
  before,
  after,
  label,
  beforeLabel = "Before",
  afterLabel = "After",
  defaultPosition = 50,
  className = "aspect-video",
}: ComparisonSliderProps) {
  const [position, setPosition] = useState(() =>
    Number.isFinite(defaultPosition) ? Math.max(0, Math.min(100, Math.round(defaultPosition))) : 50
  );
  const badge = "hidden max-w-[calc(100%-1rem)] truncate rounded-full bg-neutral-950/85 px-2 py-1 text-xs font-semibold text-white @min-[5rem]:block";

  return (
    <div className={`relative isolate w-full rounded-xl has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-orange-400 ${className}`}>
      <div inert className="absolute inset-0 overflow-hidden rounded-xl bg-neutral-900 select-none">
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
          {after}
          <div className="@container absolute right-0 bottom-2 flex justify-end" dir="ltr" style={{ width: `${100 - position}%` }}>
            <span className={`${badge} mr-2`} dir="auto">{afterLabel}</span>
          </div>
        </div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          {before}
          <div className="@container absolute bottom-2 left-0 flex" dir="ltr" style={{ width: `${position}%` }}>
            <span className={`${badge} ml-2`} dir="auto">{beforeLabel}</span>
          </div>
        </div>
      </div>
      <input
        type="range"
        dir="ltr"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
        aria-label={label}
        aria-valuetext={`${beforeLabel} ${position}%, ${afterLabel} ${100 - position}%`}
        className="absolute inset-0 m-0 size-full cursor-ew-resize touch-pan-y appearance-none opacity-0 [&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-px [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:w-px"
      />
      <div
        aria-hidden="true"
        style={{ left: `${position}%` }}
        className="pointer-events-none absolute inset-y-0 flex w-0.5 -translate-x-1/2 items-center justify-center bg-white shadow-[0_0_4px_#0008]"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-white bg-neutral-950 text-white shadow-lg">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m8 8-4 4 4 4m8-8 4 4-4 4" />
          </svg>
        </span>
      </div>
    </div>
  );
}
