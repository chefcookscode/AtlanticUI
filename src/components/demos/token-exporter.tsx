"use client";

import { useState } from "react";
import { CodeTabs } from "@/components/ui/code-tabs";

export function TokenExporter() {
  const [color, setColor] = useState("#fa843d");
  return (
    <div className="space-y-4">
      <label className="flex flex-wrap items-center gap-3">
        Brand color
        <input type="color" value={color} onChange={event => setColor(event.target.value)} />
        <output className="font-mono">{color}</output>
      </label>
      <CodeTabs label="Token format" tabs={[
        { label: "CSS", code: ":root {\n  --brand: " + color + ";\n}" },
        { label: "JSON", code: JSON.stringify({ brand: { value: color, type: "color" } }, null, 2) },
      ]} />
    </div>
  );
}
