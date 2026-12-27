"use client";

import { useState } from "react";
import { CodeTabs } from "@/components/ui/code-tabs";

const stops = " #1e1542 4%, #994c90 42%, #f77755 72%, #ffdf96";

export function CodeTabsDemo() {
  const [angle, setAngle] = useState(115);
  const gradient = "linear-gradient(" + angle + "deg," + stops + ")";
  return (
    <div className="mx-auto w-full min-w-0 max-w-xl space-y-3">
      <div
        role="img"
        aria-label="A sunset gradient from violet to gold"
        style={{ backgroundImage: gradient }}
        className="h-28 rounded-xl"
      />
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <label className="flex min-w-0 flex-1 items-center gap-3">
          <span className="min-w-24 tabular-nums">Angle {angle}°</span>
          <input className="min-w-0 flex-1" type="range" min={0} max={360} value={angle}
            onChange={event => setAngle(event.target.valueAsNumber)} />
        </label>
        <button type="button" className="rounded-lg border border-neutral-700 px-3 py-2"
          onClick={() => setAngle(115)}>Reset angle</button>
      </div>
      <CodeTabs
        label="Sunset gradient syntax"
        tabs={[
          { label: "CSS", code: `.sunset {\n  height: 7rem;\n  border-radius: 0.75rem;\n  background-image: ${gradient};\n}` },
          { label: "React", code: `<div style={{\n  height: "7rem",\n  borderRadius: "0.75rem",\n  backgroundImage: "${gradient}"\n}} />` },
          { label: "Tailwind", code: `h-28 rounded-xl bg-[${gradient.replaceAll(" ", "_")}]` },
        ]}
      />
    </div>
  );
}
