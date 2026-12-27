import { RatingBreakdownDemo } from "@/components/demos/rating-breakdown-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { ratingBreakdownCode } from "@/lib/code-snippets";

export const metadata = { title: "Rating Breakdown | AtlanticUI" };

export default function RatingBreakdownPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Rating Breakdown</h1>
      <p className="mt-3 text-neutral-400">Compare counts across five rating levels. Each bar includes the exact count and a percentage.</p>
      <ComponentPreview code={ratingBreakdownCode}>
        <RatingBreakdownDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>rating-breakdown.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { RatingBreakdown } from \"./rating-breakdown\";\n\nexport function RatingBreakdownDemo() {\n  // Counts run from one star through five stars.\n  return <RatingBreakdown counts={[2, 4, 8, 24, 62]} />;\n}\n"}</code></pre>
    </article>
  );
}
