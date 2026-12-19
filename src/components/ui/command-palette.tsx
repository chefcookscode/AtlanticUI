"use client";

import { useId, useRef, useState } from "react";
import { Command, CornerDownLeft, Search, X } from "lucide-react";

export interface PaletteAction {
  id: string;
  label: string;
  keywords?: string[];
  onSelect: () => void;
}

export function CommandPalette({
  actions,
  label = "Run a command",
}: {
  actions: readonly PaletteAction[];
  label?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const matches = actions.filter(({ label, keywords = [] }) =>
    [label, ...keywords].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  const active = Math.min(index, matches.length - 1);

  function run(action: PaletteAction) {
    dialog.current?.close();
    action.onSelect();
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setQuery("");
          setIndex(0);
          dialog.current?.showModal();
          search.current?.focus();
        }}
        className="inline-flex max-w-full items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-white shadow-sm hover:border-orange-400 focus-visible:outline-2 focus-visible:outline-orange-400"
      >
        <Command aria-hidden="true" className="size-4 shrink-0 text-orange-400" />
        {label}
      </button>
      <dialog
        ref={dialog}
        aria-label={label}
        className="fixed inset-0 m-auto w-[min(28rem,92vw)] rounded-2xl border border-neutral-700 bg-neutral-950 text-white shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center gap-3 border-b border-neutral-800 px-4 py-3">
          <Search aria-hidden="true" className="size-4 shrink-0 text-neutral-400" />
          <input
            ref={search}
            role="combobox"
            aria-label="Search commands"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls={listId}
            aria-activedescendant={active >= 0 ? listId + "-" + active : undefined}
            placeholder="Search commands…"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-neutral-400"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing || !matches.length) return;
              if (event.key === "Enter") {
                event.preventDefault();
                run(matches[active]);
              } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const delta = event.key === "ArrowDown" ? 1 : -1;
                const next = (active + delta + matches.length) % matches.length;
                setIndex(next);
                document.getElementById(listId + "-" + next)?.scrollIntoView({ block: "nearest" });
              }
            }}
          />
          <button
            type="button"
            aria-label="Close commands"
            onClick={() => dialog.current?.close()}
            className="rounded-md p-2 text-neutral-400 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-orange-400"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
        <ul id={listId} role="listbox" aria-label="Commands" className="max-h-[50dvh] overflow-y-auto p-2">
          {matches.map((action, i) => (
            <li
              key={action.id}
              id={listId + "-" + i}
              role="option"
              aria-selected={active === i}
              onMouseDown={(event) => event.preventDefault()}
              onPointerMove={() => setIndex(i)}
              onClick={() => run(action)}
              className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-3 text-sm break-words text-neutral-300 aria-selected:bg-neutral-800 aria-selected:text-white"
            >
              {action.label}
              {active === i && <CornerDownLeft aria-hidden="true" className="size-4 shrink-0 text-orange-400" />}
            </li>
          ))}
        </ul>
        {!matches.length && <p role="status" className="px-5 pb-5 text-sm text-neutral-400">No commands found.</p>}
      </dialog>
    </>
  );
}
