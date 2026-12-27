"use client";

import { useState } from "react";
import { ColorSwatches } from "@/components/ui/color-swatches";

export function ColorSwatchesDemo() {
  const [color, setColor] = useState("#fb923c");
  return (
    <div className="space-y-4 text-center">
      <ColorSwatches label="Accent" value={color} onChange={setColor} colors={[
        { name: "Peach", hex: "#fb923c" }, { name: "Mint", hex: "#6ee7b7" },
        { name: "Sky", hex: "#7dd3fc" }, { name: "Lilac", hex: "#c4b5fd" },
      ]} />
      <output>{color}</output>
    </div>
  );
}
