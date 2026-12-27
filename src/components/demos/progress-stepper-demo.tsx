"use client";

import { useState } from "react";
import { ProgressStepper } from "@/components/ui/progress-stepper";

const steps = ["Template", "Theme", "Review"];
const options = [["Portfolio", "Docs"], ["Light", "Dark"]];
const titles = ["Pick a template", "Choose a theme", "Review choices", "Setup complete"];

export function ProgressStepperDemo() {
  const [current, setCurrent] = useState(0);
  const [choices, setChoices] = useState(["Portfolio", "Dark"]);
  const finished = current === steps.length;

  return (
    <div className="mx-auto w-full min-w-0 max-w-lg space-y-5">
      <ProgressStepper label="Project setup" steps={steps} current={current} onRevisit={setCurrent} />
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
        <p role="status" className="text-sm font-medium text-white">{titles[current]}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {current < options.length ? options[current].map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={choices[current] === option}
              onClick={() => setChoices(choices.map((choice, i) => i === current ? option : choice))}
              className="rounded-lg border border-neutral-700 px-3 py-2 text-sm text-neutral-300 aria-pressed:border-orange-400 aria-pressed:text-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400"
            >
              {option}
            </button>
          )) : !finished ? (
            <dl className="w-full divide-y divide-neutral-800">
              {choices.map((choice, index) => (
                <div key={steps[index]} className="flex flex-wrap items-center gap-3 py-2 text-sm">
                  <dt className="text-neutral-400">{steps[index]}</dt>
                  <dd className="flex flex-1 items-center justify-between gap-2">
                    {choice}
                    <button type="button" aria-label={"Edit " + steps[index]} onClick={() => setCurrent(index)}
                      className="rounded-md border border-neutral-700 px-3 py-2">Edit</button>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-neutral-300">{choices.join(" · ")} theme</p>
          )}
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-2">
        <button
          type="button"
          disabled={current === 0}
          onClick={() => setCurrent(current - 1)}
          className="rounded-lg border border-neutral-700 px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-orange-400 disabled:opacity-40"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => {
            if (finished) setChoices(["Portfolio", "Dark"]);
            setCurrent(finished ? 0 : current + 1);
          }}
          className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
        >
          {finished ? "Start over" : current === steps.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
