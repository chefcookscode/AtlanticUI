import { ValidatedSteps } from "@/components/demos/validated-steps";
import { CodeTabs } from "@/components/ui/code-tabs";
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
      <section className="mt-10 min-w-0 space-y-4 border-t border-neutral-800 pt-6">
        <h2 className="text-xl font-semibold">A validated project wizard</h2>
        <p className="text-sm leading-relaxed text-neutral-300">Require a nonblank project name before review. Revisit the first step to edit the name, then confirm locally.</p>
        <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
          <ValidatedSteps />
        </div>
        <details>
          <summary className="mb-3 cursor-pointer text-sm font-medium">View and copy this example</summary>
          <CodeTabs label="A validated project wizard source" tabs={[{
            label: "validated-steps.tsx",
            code: "\"use client\";\n\nimport { useState } from \"react\";\nimport { ProgressStepper } from \"./progress-stepper\";\n\nexport function ValidatedSteps() {\n  const [name, setName] = useState(\"\");\n  const [step, setStep] = useState(0);\n  return (\n    <form className=\"space-y-4\" onSubmit={event => {\n      event.preventDefault();\n      if (step === 2) {\n        setName(\"\");\n        setStep(0);\n      } else if (name.trim()) {\n        setStep(step + 1);\n      }\n    }}>\n      <ProgressStepper label=\"New project\" steps={[\"Name\", \"Review\"]} current={step} onRevisit={setStep} />\n      {step === 0 ? (\n        <label className=\"block text-sm\">Project name\n          <input required value={name} onChange={e => setName(e.target.value)}\n            className=\"mt-2 block w-full rounded-lg border border-neutral-700 bg-neutral-900 p-3\" />\n        </label>\n      ) : (\n        <p role=\"status\" className=\"wrap-anywhere\">{step === 1 ? \"Review \" : \"Confirmed \"}{name.trim()}</p>\n      )}\n      <button disabled={!name.trim()} className=\"rounded-lg bg-white px-4 py-2 text-black disabled:opacity-40\">\n        {[\"Review\", \"Confirm\", \"Start again\"][step]}\n      </button>\n    </form>\n  );\n}\n",
          }]} />
        </details>
      </section>
    </article>
  );
}
