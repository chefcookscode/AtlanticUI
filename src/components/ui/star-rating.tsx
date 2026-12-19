"use client";

import { useId, useState } from "react";

export type Rating = 1 | 2 | 3 | 4 | 5;

interface StarRatingProps {
  label: string;
  value: Rating | null;
  onChange: (value: Rating) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
}

const scores = [1, 2, 3, 4, 5] as const;

export function StarRating({ label, value, onChange, name, required, disabled }: StarRatingProps) {
  const id = useId();
  const [hover, setHover] = useState<Rating | null>(null);
  const shown = (disabled ? value : hover ?? value) ?? 0;

  return (
    <fieldset disabled={disabled} className="min-w-0 text-center disabled:opacity-60">
      <legend className="mx-auto text-base font-medium text-white">{label}</legend>
      <div
        className="mx-auto mt-3 flex w-full max-w-60"
        onPointerLeave={() => setHover(null)}
        onPointerCancel={() => setHover(null)}
        onKeyDown={() => setHover(null)}
      >
        {scores.map((score) => (
          <label
            key={score}
            className="relative flex min-w-0 flex-1 cursor-pointer items-center justify-center rounded-md py-2 has-disabled:cursor-default"
            onPointerEnter={(event) => {
              if (!disabled && event.pointerType === "mouse") setHover(score);
            }}
          >
            <input
              type="radio"
              name={name ?? id}
              value={score}
              aria-label={score === 1 ? "1 star" : score + " stars"}
              checked={value === score}
              onChange={() => onChange(score)}
              required={required}
              className="peer sr-only"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
              fill={score <= shown ? "currentColor" : "none"}
              className={
                "w-full max-w-10 rounded-md p-0.5 peer-focus-visible:outline-2 peer-focus-visible:outline-orange-400 motion-safe:transition motion-safe:hover:-translate-y-0.5 " +
                (score <= shown ? "text-orange-400" : "text-neutral-500")
              }
            >
              <path d="m12 2 3 6.4 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1Z" />
            </svg>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
