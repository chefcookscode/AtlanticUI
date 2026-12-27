"use client";

import { RatingBreakdown } from "@/components/ui/rating-breakdown";

export function RatingBreakdownDemo() {
  // Counts run from one star through five stars.
  return <RatingBreakdown counts={[2, 4, 8, 24, 62]} />;
}
