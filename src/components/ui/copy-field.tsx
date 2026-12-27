"use client";

import { useRef, useState } from "react";

export function CopyField({ label, value }: { label: string; value: string }) {
  const field = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch {
      field.current?.select();
      setStatus("Use your device’s copy command.");
    }
  }
  return (
    <div className="mx-auto max-w-md space-y-2">
      <div className="flex items-end gap-2">
        <label className="min-w-0 flex-1 text-sm">{label}
          <input ref={field} readOnly value={value} onFocus={e => e.currentTarget.select()}
            className="mt-2 w-full rounded-lg border border-neutral-700 bg-neutral-900 p-3 font-mono" />
        </label>
        <button type="button" onClick={copy} className="rounded-lg bg-white px-4 py-3 text-black">Copy</button>
      </div>
      <p role="status" className="min-h-5 text-sm text-neutral-400">{status}</p>
    </div>
  );
}
