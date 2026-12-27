"use client";

import { useState } from "react";
import { ProgressStepper } from "@/components/ui/progress-stepper";

export function ValidatedSteps() {
  const [name, setName] = useState("");
  const [step, setStep] = useState(0);
  return (
    <form className="space-y-4" onSubmit={event => {
      event.preventDefault();
      if (step === 2) {
        setName("");
        setStep(0);
      } else if (name.trim()) {
        setStep(step + 1);
      }
    }}>
      <ProgressStepper label="New project" steps={["Name", "Review"]} current={step} onRevisit={setStep} />
      {step === 0 ? (
        <label className="block text-sm">Project name
          <input required value={name} onChange={e => setName(e.target.value)}
            className="mt-2 block w-full rounded-lg border border-neutral-700 bg-neutral-900 p-3" />
        </label>
      ) : (
        <p role="status" className="wrap-anywhere">{step === 1 ? "Review " : "Confirmed "}{name.trim()}</p>
      )}
      <button disabled={!name.trim()} className="rounded-lg bg-white px-4 py-2 text-black disabled:opacity-40">
        {["Review", "Confirm", "Start again"][step]}
      </button>
    </form>
  );
}
