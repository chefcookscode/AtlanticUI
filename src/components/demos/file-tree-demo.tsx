"use client";

import { useState } from "react";
import { FileTree } from "@/components/ui/file-tree";

const project = [
  {
    id: "src", name: "src", defaultOpen: true,
    children: [
      { id: "src/app.tsx", name: "app.tsx" },
      {
        id: "src/styles", name: "styles",
        children: [{ id: "src/styles/base.css", name: "base.css" }],
      },
    ],
  },
  { id: "public", name: "public", children: [] },
  { id: "README.md", name: "README.md" },
];

const contents: Record<string, string> = {
  "src/app.tsx": "export default function App() {\n  return <h1>Hello, Atlantic!</h1>\n}",
  "src/styles/base.css": "body {\n  margin: 0;\n  font-family: system-ui;\n}",
  "README.md": "# Atlantic starter\n\nRun npm run dev to start the site.",
};

export function FileTreeDemo() {
  const [path, setPath] = useState("src/app.tsx");

  return (
    <div className="@container mx-auto w-full min-w-0 max-w-2xl">
      <div className="grid gap-3 @min-[29rem]:grid-cols-[2fr_3fr]">
        <FileTree label="Project files" nodes={project} selectedId={path} onSelect={setPath} />
        <div className="min-w-0 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
          <p role="status" className="border-b border-neutral-800 px-3 py-2 font-mono text-xs text-orange-300 [overflow-wrap:anywhere]">{path}</p>
          <a className="inline-block rounded-md px-3 py-2 text-xs underline underline-offset-4"
            download={path.split("/").pop()} href={"data:text/plain;charset=utf-8," + encodeURIComponent(contents[path])}>
            Download {path.split("/").pop()}
          </a>
          <pre className="p-3 text-xs leading-6 whitespace-pre-wrap text-neutral-200 [overflow-wrap:anywhere]"><code>{contents[path]}</code></pre>
        </div>
      </div>
    </div>
  );
}
