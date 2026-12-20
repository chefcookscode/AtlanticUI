"use client";

interface ProgressStepperProps {
  label: string;
  steps: readonly string[];
  current: number;
  onRevisit?: (index: number) => void;
}

export function ProgressStepper({ label, steps, current, onRevisit }: ProgressStepperProps) {
  if (!steps.length) return null;

  return (
    <div className="@container w-full">
      <ol aria-label={label} className="flex flex-col gap-1 @min-[22rem]:flex-row @min-[22rem]:gap-0">
        {steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          const content = (
            <>
              <span
                aria-hidden="true"
                className={
                  "relative grid size-8 shrink-0 place-items-center rounded-full border text-sm font-medium " +
                  (done
                    ? "border-orange-400 bg-orange-400 text-neutral-950"
                    : active
                      ? "border-orange-400 bg-neutral-950 text-orange-300 ring-4 ring-orange-400/10"
                      : "border-neutral-700 bg-neutral-950 text-neutral-400")
                }
              >
                {done ? (
                  <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m4 10 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : index + 1}
              </span>
              <span className="min-w-0 [overflow-wrap:anywhere]">
                {done && <span className="sr-only">Completed step </span>}
                {step}
              </span>
            </>
          );
          const layout = "relative flex w-full items-center gap-3 rounded-lg p-1 text-left text-sm @min-[22rem]:flex-col @min-[22rem]:gap-2 @min-[22rem]:text-center";

          return (
            <li
              key={step}
              aria-current={active ? "step" : undefined}
              className={"relative min-w-0 @min-[22rem]:flex-1 " + (active ? "font-semibold text-white" : "text-neutral-300")}
            >
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={
                    "absolute top-5 left-5 h-[calc(100%+0.25rem)] w-px @min-[22rem]:left-1/2 @min-[22rem]:h-px @min-[22rem]:w-full " +
                    (done ? "bg-orange-400" : "bg-neutral-700")
                  }
                />
              )}
              {done && onRevisit ? (
                <button
                  type="button"
                  onClick={() => onRevisit(index)}
                  className={layout + " hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400"}
                >
                  {content}
                </button>
              ) : (
                <span className={layout}>{content}</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
