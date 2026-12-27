"use client";

import { ComparisonSlider } from "@/components/ui/comparison-slider";

function Card({ compact }: { compact: boolean }) {
  return (
    <div className={"flex size-full flex-col justify-center " +
      (compact ? "gap-1 bg-neutral-900 p-4" : "gap-4 bg-neutral-800 p-8")}>
      <p className="text-xs uppercase tracking-wider text-neutral-300">Activity</p>
      <p className={compact ? "text-xl" : "text-3xl font-bold"}>284 visits</p>
      <div className="h-2 w-2/3 rounded-full bg-orange-300" />
    </div>
  );
}

export function LayoutComparison() {
  return (
    <ComparisonSlider label="Compare card spacing" beforeLabel="Compact" afterLabel="Spacious"
      before={<Card compact />} after={<Card compact={false} />} />
  );
}
