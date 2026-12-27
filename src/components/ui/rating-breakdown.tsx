"use client";

export function RatingBreakdown({ counts }: { counts: readonly [number, number, number, number, number] }) {
  const total = counts.reduce((sum, count) => sum + count, 0);
  return (
    <figure className="mx-auto max-w-sm space-y-3">
      <figcaption className="font-semibold">{total.toLocaleString("en-US")} reviews</figcaption>
      {[5, 4, 3, 2, 1].map(stars => {
        const count = counts[stars - 1];
        const percent = total ? Math.round(count / total * 100) : 0;
        return (
          <div key={stars} className="flex items-center gap-3 text-sm tabular-nums">
            <span className="w-14">{stars} {stars === 1 ? "star" : "stars"}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-800">
              <div className="h-full rounded-full bg-orange-300" style={{ width: percent + "%" }} />
            </div>
            <span className="text-neutral-300">{count} ({percent}%)</span>
          </div>
        );
      })}
    </figure>
  );
}
