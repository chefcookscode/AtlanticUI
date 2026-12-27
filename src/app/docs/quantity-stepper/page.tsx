import { QuantityStepperDemo } from "@/components/demos/quantity-stepper-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { quantityStepperCode } from "@/lib/code-snippets";

export const metadata = { title: "Quantity Stepper | AtlanticUI" };

export default function QuantityStepperPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Quantity Stepper</h1>
      <p className="mt-3 text-neutral-400">Adjust a whole number within inclusive limits. The optional name submits the value with a form.</p>
      <ComponentPreview code={quantityStepperCode}>
        <QuantityStepperDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>quantity-stepper.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { useState } from \"react\";\nimport { QuantityStepper } from \"./quantity-stepper\";\n\nexport function QuantityStepperDemo() {\n  const [seats, setSeats] = useState(3);\n  return <QuantityStepper label=\"Team seats\" min={1} max={8} name=\"seats\" value={seats} onChange={setSeats} />;\n}\n"}</code></pre>
    </article>
  );
}
