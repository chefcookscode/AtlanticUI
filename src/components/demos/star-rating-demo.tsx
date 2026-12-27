"use client";

import { useState } from "react";
import { StarRating, type Rating } from "@/components/ui/star-rating";

const feedback = ["Needs work", "Fair", "Good", "Great", "Excellent"];

export function StarRatingDemo() {
  const [score, setScore] = useState<Rating | null>(4);

  const [result, setResult] = useState("");
  function change(value: Rating | null) {
    setScore(value);
    setResult("");
  }

  return (
    <form onSubmit={event => {
      event.preventDefault();
      setResult("Form value · rating=" + new FormData(event.currentTarget).get("rating"));
    }} className="mx-auto w-full min-w-0 max-w-sm rounded-2xl border border-neutral-800 bg-neutral-900/50 px-3 py-6 text-center">
      <StarRating label="How was the tutorial?" value={score} required name="rating" onChange={change} />
      <p role="status" className="mt-3 text-sm text-neutral-300">
        {score ? feedback[score - 1] + " · " + score + " of 5" : "Choose a rating"}
      </p>
      <button
        type="button"
        disabled={score === null}
        onClick={() => change(null)}
        className="mt-3 rounded-md px-3 py-2 text-xs text-neutral-400 underline underline-offset-4 enabled:hover:text-white focus-visible:outline-2 focus-visible:outline-orange-400 disabled:opacity-50"
      >
        Clear rating
      </button>
      <button type="submit" className="ml-2 rounded-lg bg-white px-3 py-2 text-sm text-black">
        Test submission
      </button>
      <p role="status" className="mt-2 text-sm text-neutral-300">{result}</p>
    </form>
  );
}
