"use client";

import { useState } from "react";
import { FileTree, type FileNode } from "@/components/ui/file-tree";

function toTree(paths: string) {
  type Branch = Omit<FileNode, "children"> & { children?: Branch[] };
  const root: Branch[] = [];
  for (const path of paths.split("\n")) {
    const parts = path.trim().split("/").filter(Boolean);
    let level = root;
    for (const [index, name] of parts.entries()) {
      const id = parts.slice(0, index + 1).join("/");
      let node = level.find(item => item.id === id);
      if (!node) {
        node = index === parts.length - 1
          ? { id, name }
          : { id, name, children: [], defaultOpen: true };
        level.push(node);
      }
      if (!node.children) break;
      level = node.children;
    }
  }
  return root;
}

export function PathExplorer() {
  const [paths, setPaths] = useState("src/ui/button.tsx\nsrc/index.ts\nREADME.md");
  const [file, setFile] = useState("");
  return (
    <div className="space-y-3">
      <label className="block text-sm">File paths
        <textarea value={paths} rows={4} className="mt-2 block w-full rounded-lg bg-neutral-900 p-3"
          onChange={event => { setPaths(event.target.value); setFile(""); }} />
      </label>
      <FileTree label="Generated files" nodes={toTree(paths)} selectedId={file} onSelect={setFile} />
      <output className="block wrap-anywhere text-sm">{file}</output>
    </div>
  );
}
