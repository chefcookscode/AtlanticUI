"use client";

import { useEffect, useId, useState, type KeyboardEvent } from "react";

export interface CodeTab {
  label: string;
  code: string;
}

function CopySnippet({ label, code }: CodeTab) {
  const lines = code.split("\n").length;
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    if (status === "copying") return;
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2 border-t border-neutral-800 px-3 py-2">
      <span aria-hidden="true" className="mr-auto text-xs text-neutral-400">
        {lines} {lines === 1 ? "line" : "lines"}
      </span>
      <span role="status" className={status === "failed" ? "order-last w-full text-xs text-neutral-400" : "sr-only"}>
        {status === "failed" && "Clipboard unavailable. Select the code to copy it manually."}
        {status === "copied" && `Copied ${label}`}
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label} snippet`}
        className="inline-flex items-center gap-2 rounded-md border border-neutral-700 px-3 py-1.5 text-xs font-medium text-neutral-200 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-orange-400"
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="5" y="5" width="9" height="9" rx="2" />
          <path d="M10 3V2H2v8h1" />
        </svg>
        {status === "copied" ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export function CodeTabs({ label, tabs }: { label: string; tabs: readonly CodeTab[] }) {
  const id = useId();
  const [selected, setSelected] = useState<string>();
  const active = Math.max(0, tabs.findIndex((tab) => tab.label === selected));
  if (!tabs.length) return null;

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next;
    switch (event.key) {
      case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(tabs[next].label);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-1 border-b border-neutral-800 bg-neutral-900/60 p-1.5">
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setSelected(tab.label)}
            onKeyDown={(event) => navigate(event, index)}
            className="min-w-0 rounded-md px-3 py-2 text-sm font-medium wrap-anywhere text-neutral-400 hover:text-white focus-visible:outline-2 focus-visible:outline-orange-400 aria-selected:bg-neutral-800 aria-selected:text-orange-300"
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== active}
          tabIndex={0}
          className="max-h-80 overflow-auto p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-orange-400"
        >
          <pre className="text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap text-neutral-200"><code>{tab.code}</code></pre>
        </div>
      ))}
      <CopySnippet key={tabs[active].label} {...tabs[active]} />
    </div>
  );
}
