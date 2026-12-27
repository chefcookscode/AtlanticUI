import { TextCommands } from "@/components/demos/text-commands";
import { CodeTabs } from "@/components/ui/code-tabs";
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
      <section className="mt-10 min-w-0 space-y-4 border-t border-neutral-800 pt-6">
        <h2 className="text-xl font-semibold">An editor command palette</h2>
        <p className="text-sm leading-relaxed text-neutral-300">Apply a command to the text below. Search by an alias such as caps or spaces. All edits stay in memory.</p>
        <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
          <TextCommands />
        </div>
        <details>
          <summary className="mb-3 cursor-pointer text-sm font-medium">View and copy this example</summary>
          <CodeTabs label="An editor command palette source" tabs={[{
            label: "text-commands.tsx",
            code: "\"use client\";\n\nimport { useState } from \"react\";\nimport { CommandPalette } from \"./command-palette\";\n\nexport function TextCommands() {\n  const [text, setText] = useState(\"An example    heading\");\n  return (\n    <div className=\"space-y-3\">\n      <label className=\"block text-sm\">Heading\n        <input className=\"mt-2 block w-full rounded-lg border border-neutral-700 bg-neutral-900 p-3\"\n          value={text} onChange={event => setText(event.target.value)} />\n      </label>\n      <CommandPalette label=\"Format heading\" actions={[\n        { id: \"upper\", label: \"Uppercase\", keywords: [\"caps\"], onSelect: () => setText(text.toUpperCase()) },\n        { id: \"lower\", label: \"Lowercase\", onSelect: () => setText(text.toLowerCase()) },\n        { id: \"trim\", label: \"Normalize whitespace\", keywords: [\"spaces\"],\n          onSelect: () => setText(text.trim().replace(/\\s+/g, \" \")) },\n      ]} />\n      <p role=\"status\" className=\"whitespace-pre-wrap wrap-anywhere text-lg font-medium\">{text}</p>\n    </div>\n  );\n}\n",
          }]} />
        </details>
      </section>
    </article>
  );
}
