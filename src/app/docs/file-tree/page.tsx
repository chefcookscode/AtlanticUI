import { PathExplorer } from "@/components/demos/path-explorer";
import { CodeTabs } from "@/components/ui/code-tabs";
import { FileTreeDemo } from "@/components/demos/file-tree-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { fileTreeCode } from "@/lib/code-snippets";

export const metadata = { title: "File Tree | AtlanticUI" };

const example = `"use client";

import { useState } from "react";
import { FileTree } from "./file-tree";

export function Explorer() {
  const [file, setFile] = useState("index");
  return (
    <FileTree
      label="Project files"
      selectedId={file}
      onSelect={setFile}
      nodes={[
        { id: "src", name: "src", defaultOpen: true, children: [
          { id: "index", name: "index.tsx" },
          { id: "styles", name: "style.css" },
        ] },
        { id: "docs", name: "README.md" },
      ]}
    />
  );
}`;

export default function FileTreePage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">File Tree</h1>
      <p className="mt-3 text-neutral-400">
        Expand a folder and select a file to read its contents. Each folder keeps its own open state while you move between files.
      </p>
      <ComponentPreview code={fileTreeCode}>
        <FileTreeDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="mt-2 text-neutral-300">
        Save the source as <code>file-tree.tsx</code> alongside your React component.
        It uses Tailwind CSS and lucide-react. Supply an array of nodes with unique ids. A node with children is a folder, even if the array is empty.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-200">
        <code>{example}</code>
      </pre>
      <p className="mt-4 text-neutral-300">
        Set defaultOpen on folders to expand them initially. The parent controls selectedId. Tab reaches each visible item, and Enter or Space opens a folder or selects a file.
      </p>
      <section className="mt-10 min-w-0 space-y-4 border-t border-neutral-800 pt-6">
        <h2 className="text-xl font-semibold">A path list converter</h2>
        <p className="text-sm leading-relaxed text-neutral-300">Turn slash-separated file paths into nested folders. Add a path on a new line to preview it. Use distinct file and folder names within each directory.</p>
        <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
          <PathExplorer />
        </div>
        <details>
          <summary className="mb-3 cursor-pointer text-sm font-medium">View and copy this example</summary>
          <CodeTabs label="A path list converter source" tabs={[{
            label: "path-explorer.tsx",
            code: "\"use client\";\n\nimport { useState } from \"react\";\nimport { FileTree, type FileNode } from \"./file-tree\";\n\nfunction toTree(paths: string) {\n  type Branch = Omit<FileNode, \"children\"> & { children?: Branch[] };\n  const root: Branch[] = [];\n  for (const path of paths.split(\"\\n\")) {\n    const parts = path.trim().split(\"/\").filter(Boolean);\n    let level = root;\n    for (const [index, name] of parts.entries()) {\n      const id = parts.slice(0, index + 1).join(\"/\");\n      let node = level.find(item => item.id === id);\n      if (!node) {\n        node = index === parts.length - 1\n          ? { id, name }\n          : { id, name, children: [], defaultOpen: true };\n        level.push(node);\n      }\n      if (!node.children) break;\n      level = node.children;\n    }\n  }\n  return root;\n}\n\nexport function PathExplorer() {\n  const [paths, setPaths] = useState(\"src/ui/button.tsx\\nsrc/index.ts\\nREADME.md\");\n  const [file, setFile] = useState(\"\");\n  return (\n    <div className=\"space-y-3\">\n      <label className=\"block text-sm\">File paths\n        <textarea value={paths} rows={4} className=\"mt-2 block w-full rounded-lg bg-neutral-900 p-3\"\n          onChange={event => { setPaths(event.target.value); setFile(\"\"); }} />\n      </label>\n      <FileTree label=\"Generated files\" nodes={toTree(paths)} selectedId={file} onSelect={setFile} />\n      <output className=\"block wrap-anywhere text-sm\">{file}</output>\n    </div>\n  );\n}\n",
          }]} />
        </details>
      </section>
    </article>
  );
}
