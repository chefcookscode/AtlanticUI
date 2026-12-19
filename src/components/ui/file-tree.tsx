"use client";

import { ChevronRight, FileText, Folder } from "lucide-react";

export interface FileNode {
  id: string;
  name: string;
  children?: readonly FileNode[];
  defaultOpen?: boolean;
}

interface FileTreeProps {
  label: string;
  nodes: readonly FileNode[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

const row = "flex w-full cursor-pointer items-center gap-1.5 rounded-lg px-2 py-2 text-left text-sm text-neutral-300 hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-orange-400";

function Entries({ nodes, selectedId, onSelect }: Omit<FileTreeProps, "label">) {
  return (
    <ul className="space-y-1">
      {nodes.map((node) => (
        <li key={node.id}>
          {node.children ? (
            <details open={node.defaultOpen} className="[&[open]>summary>svg:first-child]:rotate-90">
              <summary className={row + " list-none [&::-webkit-details-marker]:hidden"}>
                <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-neutral-400 motion-safe:transition-transform" />
                <Folder aria-hidden="true" className="size-4 shrink-0 text-orange-400" />
                <span className="min-w-0 [overflow-wrap:anywhere]">{node.name}</span>
              </summary>
              <div className="ml-3 border-l border-neutral-800 pl-1">
                {node.children.length ? (
                  <Entries nodes={node.children} selectedId={selectedId} onSelect={onSelect} />
                ) : (
                  <p className="px-3 py-2 text-xs text-neutral-400">Empty folder</p>
                )}
              </div>
            </details>
          ) : (
            <button
              type="button"
              aria-current={node.id === selectedId ? "true" : undefined}
              onClick={() => onSelect(node.id)}
              className={row + " aria-[current=true]:bg-neutral-800 aria-[current=true]:text-white"}
            >
              <FileText aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 [overflow-wrap:anywhere]">{node.name}</span>
              {node.id === selectedId && <span aria-hidden="true" className="ml-auto size-1.5 shrink-0 rounded-full bg-orange-400" />}
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export function FileTree({ label, ...props }: FileTreeProps) {
  return (
    <div role="group" aria-label={label} className="min-w-0 rounded-xl border border-neutral-800 bg-neutral-950 p-2">
      <Entries {...props} />
    </div>
  );
}
