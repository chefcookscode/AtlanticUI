import { CommandPaletteDemo } from "@/components/demos/command-palette-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { commandPaletteCode } from "@/lib/code-snippets";

export const metadata = { title: "Command Palette | AtlanticUI" };

const example = `"use client";

import { useState } from "react";
import { CommandPalette } from "./command-palette";

export function Inbox() {
  const [view, setView] = useState("All mail");
  return (
    <>
      <CommandPalette actions={[
        { id: "all", label: "All mail", onSelect: () => setView("All mail") },
        { id: "new", label: "Unread", keywords: ["new"], onSelect: () => setView("Unread") },
      ]} />
      <h2>{view}</h2>
    </>
  );
}`;

export default function CommandPalettePage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Command Palette</h1>
      <p className="mt-3 text-neutral-400">
        Open the command menu to change the layout of a miniature workspace. Search for a view or use the arrow keys to explore the available actions.
      </p>
      <ComponentPreview code={commandPaletteCode}>
        <CommandPaletteDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="mt-2 text-neutral-300">
        Save the source as <code>command-palette.tsx</code> alongside your React component.
        It uses Tailwind CSS and lucide-react. Give each action a unique id, a label and a callback. Optional keywords make alternate search terms work too.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-200">
        <code>{example}</code>
      </pre>
      <p className="mt-4 text-neutral-300">
        The native dialog keeps keyboard focus inside the palette and returns it to the trigger on close. Use Up and Down to move, Enter to run an action or Escape to cancel.
      </p>
    </article>
  );
}
