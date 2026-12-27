"use client";

import { useState } from "react";
import { ProgressRing } from "@/components/ui/progress-ring";

export function ProgressRingDemo() {
  const [value, setValue] = useState(68);
  return (
    <div className="space-y-4 text-center">
      <ProgressRing label="Storage used" value={value} />
      <input aria-label="Adjust usage" type="range" value={value} onChange={e => setValue(e.target.valueAsNumber)} />
    </div>
  );
}
