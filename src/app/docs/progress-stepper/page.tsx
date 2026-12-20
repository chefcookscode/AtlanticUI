import { ProgressStepperDemo } from "@/components/demos/progress-stepper-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { progressStepperCode } from "@/lib/code-snippets";

export const metadata = { title: "Progress Stepper | AtlanticUI" };

const example = `"use client";

import { useState } from "react";
import { ProgressStepper } from "./progress-stepper";

const steps = ["Write", "Preview", "Publish"];

export function EditorProgress() {
  const [step, setStep] = useState(0);
  return (
    <>
      <ProgressStepper label="Article" steps={steps} current={step} onRevisit={setStep} />
      <p role="status">{steps[step] ?? "Complete"}</p>
      <button type="button" disabled={step === steps.length} onClick={() => setStep(step + 1)}>
        Next
      </button>
    </>
  );
}`;

export default function ProgressStepperPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Progress Stepper</h1>
      <p className="mt-3 text-neutral-400">
        Configure a sample project in three steps. Go back to a completed step to change an option, then review the result. The preview stores your choices locally while it is open.
      </p>
      <ComponentPreview code={progressStepperCode}>
        <ProgressStepperDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="mt-2 text-neutral-300">
        Save the source as <code>progress-stepper.tsx</code> alongside your React component.
        It uses React and Tailwind CSS. Pass unique step labels and the zero-based index of the current step. Set current to the number of steps to mark them all complete.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-200">
        <code>{example}</code>
      </pre>
      <p className="mt-4 text-neutral-300">
        The active item uses aria-current. Completed items become buttons when you supply onRevisit. Omit it for a read-only indicator. The parent owns the content, validation and forward navigation.
      </p>
    </article>
  );
}
