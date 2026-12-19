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
    </article>
  );
}
