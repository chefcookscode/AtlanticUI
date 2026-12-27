import { FeedbackMatrix } from "@/components/demos/feedback-matrix";
import { CodeTabs } from "@/components/ui/code-tabs";
import { StarRatingDemo } from "@/components/demos/star-rating-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { starRatingCode } from "@/lib/code-snippets";

export const metadata = { title: "Star Rating | AtlanticUI" };

const example = `"use client";

import { useState } from "react";
import { StarRating, type Rating } from "./star-rating";

export function Feedback() {
  const [score, setScore] = useState<Rating | null>(null);
  return (
    <StarRating label="Rate this guide" name="rating" value={score} onChange={setScore} required />
  );
}`;

export default function StarRatingPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Star Rating</h1>
      <p className="mt-3 text-neutral-400">
        Preview a score by hovering over a star, then click or tap to save it. The feedback below updates only when you commit a rating.
      </p>
      <ComponentPreview code={starRatingCode}>
        <StarRatingDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="mt-2 text-neutral-300">
        Save the source as <code>star-rating.tsx</code> alongside your React component.
        It uses React, inline SVG and Tailwind CSS. Control the score with a number from 1 to 5 or null for an unanswered question. Pass a name to include the result in a form.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-200">
        <code>{example}</code>
      </pre>
      <p className="mt-4 text-neutral-300">
        Native radio inputs support Tab, arrow keys and Space. Supply a unique name for each group in the same form, or omit name to generate one. Set required to require an answer or disabled to lock the group.
      </p>
      <section className="mt-10 min-w-0 space-y-4 border-t border-neutral-800 pt-6">
        <h2 className="text-xl font-semibold">A multi-question feedback form</h2>
        <p className="text-sm leading-relaxed text-neutral-300">Rate each topic separately. The summary averages answered questions only and a reset clears every score.</p>
        <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
          <FeedbackMatrix />
        </div>
        <details>
          <summary className="mb-3 cursor-pointer text-sm font-medium">View and copy this example</summary>
          <CodeTabs label="A multi-question feedback form source" tabs={[{
            label: "feedback-matrix.tsx",
            code: "\"use client\";\n\nimport { useState } from \"react\";\nimport { StarRating, type Rating } from \"./star-rating\";\n\nconst questions = [\"Clarity\", \"Examples\", \"Navigation\"];\n\nexport function FeedbackMatrix() {\n  const [answers, setAnswers] = useState<Record<string, Rating>>({});\n  const scores = Object.values(answers);\n  const average = scores.reduce<number>((sum, n) => sum + n, 0) / scores.length;\n  return (\n    <div className=\"space-y-4\">\n      {questions.map(question => (\n        <StarRating key={question} label={question} value={answers[question] ?? null}\n          onChange={score => setAnswers({ ...answers, [question]: score })} />\n      ))}\n      <div className=\"flex flex-wrap items-center justify-between gap-3 text-sm\">\n        <output>{scores.length ? average.toFixed(1) + \" / 5 · \" + scores.length + \" answered\" : \"No ratings yet\"}</output>\n        <button type=\"button\" className=\"rounded-lg border border-neutral-700 px-3 py-2\"\n          onClick={() => setAnswers({})}>Reset ratings</button>\n      </div>\n    </div>\n  );\n}\n",
          }]} />
        </details>
      </section>
    </article>
  );
}
