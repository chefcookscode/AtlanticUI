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
    </article>
  );
}
