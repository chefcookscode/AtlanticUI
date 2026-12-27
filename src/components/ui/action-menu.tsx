"use client";

import { useId } from "react";

export function ActionMenu({ label, actions }: {
  label: string; actions: readonly { label: string; run: () => void; disabled?: boolean }[];
}) {
  const id = useId();
  return (
    <div className="text-center">
      <button type="button" popoverTarget={id} className="rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2">
        {label} <span aria-hidden="true">⌄</span>
      </button>
      <div popover="auto" id={id} role="group" aria-label={label}
        className="m-auto w-56 max-w-full rounded-xl border border-neutral-700 bg-neutral-950 p-2 text-white shadow-xl backdrop:bg-black/40">
        {actions.map(action => (
          <button key={action.label} type="button" popoverTarget={id} popoverTargetAction="hide"
            disabled={action.disabled} onClick={action.run}
            className="block w-full rounded-lg p-3 text-left hover:bg-neutral-800 focus-visible:bg-neutral-800 disabled:opacity-40">
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}
