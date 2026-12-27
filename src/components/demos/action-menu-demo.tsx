"use client";

import { useState } from "react";
import { ActionMenu } from "@/components/ui/action-menu";

export function ActionMenuDemo() {
  const [view, setView] = useState("List");
  return (
    <div className="space-y-3 text-center">
      <ActionMenu label="Choose view" actions={["List", "Grid", "Timeline"].map(label => ({
        label, disabled: label === view, run: () => setView(label),
      }))} />
      <output>Current view · {view}</output>
    </div>
  );
}
