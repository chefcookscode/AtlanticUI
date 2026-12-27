"use client";

import { useState } from "react";
import { CommandPalette } from "@/components/ui/command-palette";

const views = [
  { name: "Grid", layout: "grid-cols-2", keywords: ["tiles"] },
  { name: "List", layout: "grid-cols-1", keywords: ["rows"] },
  { name: "Board", layout: "grid-cols-4", keywords: ["columns", "kanban"] },
];

export function CommandPaletteDemo() {
  const [view, setView] = useState(views[0]);

  const [history, setHistory] = useState<typeof views>([]);
  function select(item: typeof view) {
    if (item === view) return;
    setHistory(previous => [...previous.slice(-9), view]);
    setView(item);
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-sm rounded-2xl border border-neutral-800 bg-neutral-950 p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm font-medium text-neutral-300">{view.name} view</p>
        <CommandPalette
          label="Change view"
          actions={views.map((item) => ({
            id: item.name,
            label: "Switch to " + item.name.toLowerCase() + " view",
            keywords: item.keywords,
            onSelect: () => select(item),
          }))}
        />
      </div>
      <button type="button" disabled={!history.length}
        className="mb-3 rounded-lg border border-neutral-700 px-3 py-2 text-sm disabled:opacity-40"
        onClick={() => {
          setView(history[history.length - 1]);
          setHistory(history.slice(0, -1));
        }}>
        {history.length ? "Undo · restore " + history[history.length - 1].name : "Undo view change"}
      </button>
      <div aria-hidden="true" className={"grid h-32 gap-2 " + view.layout}>
        {[80, 45, 65, 30].map((width) => (
          <div key={width} className="flex items-center rounded-lg border border-neutral-800 bg-neutral-900 px-2">
            <span className="h-1.5 rounded-full bg-orange-400" style={{ width: width + "%" }} />
          </div>
        ))}
      </div>
    </div>
  );
}
