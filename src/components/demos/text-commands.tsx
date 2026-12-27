"use client";

import { useState } from "react";
import { CommandPalette } from "@/components/ui/command-palette";

export function TextCommands() {
  const [text, setText] = useState("An example    heading");
  return (
    <div className="space-y-3">
      <label className="block text-sm">Heading
        <input className="mt-2 block w-full rounded-lg border border-neutral-700 bg-neutral-900 p-3"
          value={text} onChange={event => setText(event.target.value)} />
      </label>
      <CommandPalette label="Format heading" actions={[
        { id: "upper", label: "Uppercase", keywords: ["caps"], onSelect: () => setText(text.toUpperCase()) },
        { id: "lower", label: "Lowercase", onSelect: () => setText(text.toLowerCase()) },
        { id: "trim", label: "Normalize whitespace", keywords: ["spaces"],
          onSelect: () => setText(text.trim().replace(/\s+/g, " ")) },
      ]} />
      <p role="status" className="whitespace-pre-wrap wrap-anywhere text-lg font-medium">{text}</p>
    </div>
  );
}
