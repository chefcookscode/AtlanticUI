"use client";

import { useState } from "react";
import { StarRating, type Rating } from "@/components/ui/star-rating";

const questions = ["Clarity", "Examples", "Navigation"];

export function FeedbackMatrix() {
  const [answers, setAnswers] = useState<Record<string, Rating>>({});
  const scores = Object.values(answers);
  const average = scores.reduce<number>((sum, n) => sum + n, 0) / scores.length;
  return (
    <div className="space-y-4">
      {questions.map(question => (
        <StarRating key={question} label={question} value={answers[question] ?? null}
          onChange={score => setAnswers({ ...answers, [question]: score })} />
      ))}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <output>{scores.length ? average.toFixed(1) + " / 5 · " + scores.length + " answered" : "No ratings yet"}</output>
        <button type="button" className="rounded-lg border border-neutral-700 px-3 py-2"
          onClick={() => setAnswers({})}>Reset ratings</button>
      </div>
    </div>
  );
}
