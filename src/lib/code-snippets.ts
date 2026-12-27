export const codeTabsCode = `"use client";

import { useEffect, useId, useState, type KeyboardEvent } from "react";

export interface CodeTab {
  label: string;
  code: string;
}

function CopySnippet({ label, code }: CodeTab) {
  const lines = code.split("\\n").length;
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
        {status === "copied" && \`Copied \${label}\`}
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label={\`Copy \${label} snippet\`}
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
    document.getElementById(\`\${id}-tab-\${next}\`)?.focus();
  }

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-1 border-b border-neutral-800 bg-neutral-900/60 p-1.5">
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            id={\`\${id}-tab-\${index}\`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={\`\${id}-panel-\${index}\`}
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
          id={\`\${id}-panel-\${index}\`}
          aria-labelledby={\`\${id}-tab-\${index}\`}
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
}`;

export const comparisonSliderCode = `"use client";

import { useState, type ReactNode } from "react";

export interface ComparisonSliderProps {
  before: ReactNode;
  after: ReactNode;
  label: string;
  beforeLabel?: string;
  afterLabel?: string;
  defaultPosition?: number;
  className?: string;
}

export function ComparisonSlider({
  before,
  after,
  label,
  beforeLabel = "Before",
  afterLabel = "After",
  defaultPosition = 50,
  className = "aspect-video",
}: ComparisonSliderProps) {
  const [position, setPosition] = useState(() =>
    Number.isFinite(defaultPosition) ? Math.max(0, Math.min(100, Math.round(defaultPosition))) : 50
  );
  const badge = "hidden max-w-[calc(100%-1rem)] truncate rounded-full bg-neutral-950/85 px-2 py-1 text-xs font-semibold text-white @min-[5rem]:block";

  return (
    <div className={\`relative isolate w-full rounded-xl has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-orange-400 \${className}\`}>
      <div inert className="absolute inset-0 overflow-hidden rounded-xl bg-neutral-900 select-none">
        <div className="absolute inset-0" style={{ clipPath: \`inset(0 0 0 \${position}%)\` }}>
          {after}
          <div className="@container absolute right-0 bottom-2 flex justify-end" dir="ltr" style={{ width: \`\${100 - position}%\` }}>
            <span className={\`\${badge} mr-2\`} dir="auto">{afterLabel}</span>
          </div>
        </div>
        <div className="absolute inset-0" style={{ clipPath: \`inset(0 \${100 - position}% 0 0)\` }}>
          {before}
          <div className="@container absolute bottom-2 left-0 flex" dir="ltr" style={{ width: \`\${position}%\` }}>
            <span className={\`\${badge} ml-2\`} dir="auto">{beforeLabel}</span>
          </div>
        </div>
      </div>
      <input
        type="range"
        dir="ltr"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
        aria-label={label}
        aria-valuetext={\`\${beforeLabel} \${position}%, \${afterLabel} \${100 - position}%\`}
        className="absolute inset-0 m-0 size-full cursor-ew-resize touch-pan-y appearance-none opacity-0 [&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-px [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:w-px"
      />
      <div
        aria-hidden="true"
        style={{ left: \`\${position}%\` }}
        className="pointer-events-none absolute inset-y-0 flex w-0.5 -translate-x-1/2 items-center justify-center bg-white shadow-[0_0_4px_#0008]"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-white bg-neutral-950 text-white shadow-lg">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m8 8-4 4 4 4m8-8 4 4-4 4" />
          </svg>
        </span>
      </div>
    </div>
  );
}`;

export const commandPaletteCode = `"use client";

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
}`;

export const spotlightCode = `"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const Spotlight = ({
  children,
  className = "",
  fill = "rgba(255, 255, 255, 0.15)",
}: {
  children?: React.ReactNode;
  className?: string;
  fill?: string;
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-8 transition-colors duration-300",
        className
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: \`radial-gradient(600px circle at \${position.x}px \${position.y}px, \${fill}, transparent 40%)\`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};`;

export const tagInputCode = `"use client";

import { useId, useRef, useState } from "react";

interface TagInputProps {
  label: string;
  value: readonly string[];
  onChange: (tags: string[]) => void;
  maxTags?: number;
  name?: string;
}

export function TagInput({ label, value, onChange, maxTags, name }: TagInputProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("");

  function add(text: string) {
    const next = [...value];
    const pending: string[] = [];
    let duplicate = false;
    for (const part of text.split(",")) {
      const tag = part.trim();
      if (!tag) continue;
      if (next.some((item) => item.toLowerCase() === tag.toLowerCase())) {
        duplicate = true;
      } else if (maxTags !== undefined && next.length >= maxTags) {
        pending.push(tag);
      } else {
        next.push(tag);
      }
    }
    if (next.length > value.length) onChange(next);
    setDraft(pending.join(", "));
    if (pending.length) setMessage("Tag limit reached. Remove a tag to add more.");
    else if (duplicate) setMessage("Duplicate tags skipped.");
    else setMessage(next.length > value.length ? "Added " + next.slice(value.length).join(", ") + "." : "");
    input.current?.focus();
  }

  function remove(index: number) {
    onChange(value.filter((_, i) => i !== index));
    setMessage("Removed " + value[index] + ".");
    input.current?.focus();
  }

  return (
    <div className="min-w-0 space-y-2 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="font-medium text-white">{label}</label>
        {maxTags !== undefined && <span className="text-xs text-neutral-400">{value.length} / {maxTags}</span>}
      </div>
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-950 p-2 focus-within:border-orange-400">
        {value.map((tag, i) => (
          <span key={tag} className="inline-flex min-w-0 max-w-full items-center rounded-lg border border-neutral-700 bg-neutral-800 pl-2 text-neutral-100">
            {name && <input type="hidden" name={name} value={tag} />}
            <span className="min-w-0 [overflow-wrap:anywhere]">{tag}</span>
            <button
              type="button"
              aria-label={"Remove " + tag}
              onClick={() => remove(i)}
              className="size-8 shrink-0 rounded-lg text-lg text-neutral-300 hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400"
            >
              ×
            </button>
          </span>
        ))}
        <input
          ref={input}
          id={id}
          aria-describedby={id + "-hint"}
          value={draft}
          placeholder="Add a tag…"
          className="min-w-0 flex-[1_1_6rem] bg-transparent px-1 py-1 text-base text-white outline-none placeholder:text-neutral-400"
          onChange={(event) => {
            setDraft(event.target.value);
            setMessage("");
          }}
          onPaste={(event) => {
            const text = event.clipboardData.getData("text");
            if (!text.includes(",")) return;
            event.preventDefault();
            const { selectionStart, selectionEnd } = event.currentTarget;
            add(draft.slice(0, selectionStart ?? 0) + text + draft.slice(selectionEnd ?? draft.length));
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault();
              add(draft);
            } else if (event.key === "Backspace" && !draft && value.length && !event.repeat) {
              event.preventDefault();
              remove(value.length - 1);
            }
          }}
        />
        <button
          type="button"
          disabled={!draft.trim()}
          onClick={() => add(draft)}
          className="rounded-lg bg-white px-3 py-2 font-medium text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 disabled:opacity-40"
        >
          Add
        </button>
      </div>
      <p id={id + "-hint"} className="text-xs text-neutral-400">Separate tags with Enter or a comma.</p>
      <p role="status" className="min-h-4 text-xs text-orange-300 [overflow-wrap:anywhere]">{message}</p>
    </div>
  );
}`;

export const switchRowCode = "\"use client\";\n\nimport { useId } from \"react\";\n\nexport function SwitchRow({ label, description, checked, onChange, name, disabled }: {\n  label: string; description?: string; checked: boolean; onChange: (value: boolean) => void;\n  name?: string; disabled?: boolean;\n}) {\n  const id = useId();\n  return (\n    <label className=\"mx-auto flex max-w-md cursor-pointer items-center justify-between gap-5 rounded-xl border border-neutral-700 p-4 has-disabled:opacity-50\">\n      <span>\n        <span id={id} className=\"font-medium\">{label}</span>\n        {description && <span id={id + \"-hint\"} className=\"mt-1 block text-sm text-neutral-400\">{description}</span>}\n      </span>\n      <input type=\"checkbox\" role=\"switch\" className=\"peer sr-only\" aria-labelledby={id}\n        aria-describedby={description ? id + \"-hint\" : undefined} disabled={disabled}\n        checked={checked} name={name} onChange={e => onChange(e.target.checked)} />\n      <span aria-hidden=\"true\" className=\"flex h-7 w-12 shrink-0 items-center rounded-full bg-neutral-700 p-1 peer-checked:bg-orange-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4\">\n        <span className={\"size-5 rounded-full motion-safe:transition-transform \" + (checked ? \"translate-x-5 bg-black\" : \"bg-white\")} />\n      </span>\n    </label>\n  );\n}\n";

export const bentoGridCode = `"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "row-span-1 rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none p-4 dark:bg-black dark:border-white/[0.2] bg-white border border-transparent justify-between flex flex-col space-y-4",
        className
      )}
    >
      {header}
      <div className="group-hover/bento:translate-x-2 transition duration-200">
        {icon}
        <div className="font-sans font-bold text-neutral-600 dark:text-neutral-200 mb-2 mt-2">
          {title}
        </div>
        <div className="font-sans font-normal text-neutral-600 text-xs dark:text-neutral-400">
          {description}
        </div>
      </div>
    </motion.div>
  );
};`;

export const starRatingCode = `"use client";

import { useId, useState } from "react";

export type Rating = 1 | 2 | 3 | 4 | 5;

interface StarRatingProps {
  label: string;
  value: Rating | null;
  onChange: (value: Rating) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
}

const scores = [1, 2, 3, 4, 5] as const;

export function StarRating({ label, value, onChange, name, required, disabled }: StarRatingProps) {
  const id = useId();
  const [hover, setHover] = useState<Rating | null>(null);
  const shown = (disabled ? value : hover ?? value) ?? 0;

  return (
    <fieldset disabled={disabled} className="min-w-0 text-center disabled:opacity-60">
      <legend className="mx-auto text-base font-medium text-white">{label}</legend>
      <div
        className="mx-auto mt-3 flex w-full max-w-60"
        onPointerLeave={() => setHover(null)}
        onPointerCancel={() => setHover(null)}
        onKeyDown={() => setHover(null)}
      >
        {scores.map((score) => (
          <label
            key={score}
            className="relative flex min-w-0 flex-1 cursor-pointer items-center justify-center rounded-md py-2 has-disabled:cursor-default"
            onPointerEnter={(event) => {
              if (!disabled && event.pointerType === "mouse") setHover(score);
            }}
          >
            <input
              type="radio"
              name={name ?? id}
              value={score}
              aria-label={score === 1 ? "1 star" : score + " stars"}
              checked={value === score}
              onChange={() => onChange(score)}
              required={required}
              className="peer sr-only"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
              fill={score <= shown ? "currentColor" : "none"}
              className={
                "w-full max-w-10 rounded-md p-0.5 peer-focus-visible:outline-2 peer-focus-visible:outline-orange-400 motion-safe:transition motion-safe:hover:-translate-y-0.5 " +
                (score <= shown ? "text-orange-400" : "text-neutral-500")
              }
            >
              <path d="m12 2 3 6.4 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1Z" />
            </svg>
          </label>
        ))}
      </div>
    </fieldset>
  );
}`;

export const segmentedControlCode = `"use client";

import { useId } from "react";

export interface SegmentedControlProps<T extends string> {
  label: string;
  name?: string;
  options: readonly { label: string; value: T; disabled?: boolean }[];
  value: T;
  onValueChange: (value: T) => void;
  disabled?: boolean;
}

export function SegmentedControl<T extends string>({
  label,
  name,
  options,
  value,
  onValueChange,
  disabled,
}: SegmentedControlProps<T>) {
  const groupId = useId();
  const selected = options.findIndex((option) => option.value === value);
  if (!options.length) return null;

  return (
    <fieldset disabled={disabled} className="min-w-0 rounded-xl border border-neutral-800 bg-neutral-950 p-1">
      <legend className="sr-only">{label}</legend>
      <div className="relative grid auto-cols-fr grid-flow-col">
        {selected >= 0 && (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 rounded-lg bg-neutral-800 shadow-sm motion-safe:transition-[inset-inline-start] motion-safe:duration-200"
            style={{
              width: \`\${100 / options.length}%\`,
              insetInlineStart: \`\${(selected * 100) / options.length}%\`,
            }}
          />
        )}
        {options.map((option) => (
          <label key={option.value} className="@container relative min-w-0">
            <input
              type="radio"
              name={name ?? groupId}
              value={option.value}
              checked={option.value === value}
              disabled={option.disabled}
              onChange={() => onValueChange(option.value)}
              className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
            <span className="flex h-full min-h-9 items-center justify-center rounded-lg px-0.5 py-1 text-center text-xs font-medium wrap-anywhere @min-[4rem]:px-2 @min-[4rem]:text-sm text-neutral-400 peer-checked:text-white peer-hover:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-orange-400 peer-disabled:opacity-50 forced-colors:peer-checked:underline">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}`;

export const progressStepperCode = `"use client";

interface ProgressStepperProps {
  label: string;
  steps: readonly string[];
  current: number;
  onRevisit?: (index: number) => void;
}

export function ProgressStepper({ label, steps, current, onRevisit }: ProgressStepperProps) {
  if (!steps.length) return null;

  return (
    <div className="@container w-full">
      <ol aria-label={label} className="flex flex-col gap-1 @min-[22rem]:flex-row @min-[22rem]:gap-0">
        {steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          const content = (
            <>
              <span
                aria-hidden="true"
                className={
                  "relative grid size-8 shrink-0 place-items-center rounded-full border text-sm font-medium " +
                  (done
                    ? "border-orange-400 bg-orange-400 text-neutral-950"
                    : active
                      ? "border-orange-400 bg-neutral-950 text-orange-300 ring-4 ring-orange-400/10"
                      : "border-neutral-700 bg-neutral-950 text-neutral-400")
                }
              >
                {done ? (
                  <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m4 10 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : index + 1}
              </span>
              <span className="min-w-0 [overflow-wrap:anywhere]">
                {done && <span className="sr-only">Completed step </span>}
                {step}
              </span>
            </>
          );
          const layout = "relative flex w-full items-center gap-3 rounded-lg p-1 text-left text-sm @min-[22rem]:flex-col @min-[22rem]:gap-2 @min-[22rem]:text-center";

          return (
            <li
              key={step}
              aria-current={active ? "step" : undefined}
              className={"relative min-w-0 @min-[22rem]:flex-1 " + (active ? "font-semibold text-white" : "text-neutral-300")}
            >
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={
                    "absolute top-5 left-5 h-[calc(100%+0.25rem)] w-px @min-[22rem]:left-1/2 @min-[22rem]:h-px @min-[22rem]:w-full " +
                    (done ? "bg-orange-400" : "bg-neutral-700")
                  }
                />
              )}
              {done && onRevisit ? (
                <button
                  type="button"
                  onClick={() => onRevisit(index)}
                  className={layout + " hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400"}
                >
                  {content}
                </button>
              ) : (
                <span className={layout}>{content}</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}`;

export const stackedGalleryCode = `"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface GalleryItem {
  id: number | string;
  title: string;
  image: string;
}

interface StackedCardGalleryProps {
  items: GalleryItem[];
  title?: string;
  subtitle?: string;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  className?: string;
}

export const StackedCardGallery = ({
  items,
  title = "In the Spotlight",
  subtitle = "MEDIA",
  description = "Glimpses from our events, workshops, mentorship sessions, and startup milestones. Hover or click to explore.",
  buttonText = "GET IN TOUCH",
  onButtonClick,
  className,
}: StackedCardGalleryProps) => {
  const [cards, setCards] = useState(items);
  const [activeId, setActiveId] = useState<number | string>(items[0]?.id);

  // Rotate the stack when clicking top card or thumbnails
  const handleCardClick = (id: number | string) => {
    setActiveId(id);
    setCards((prevCards) => {
      const index = prevCards.findIndex((c) => c.id === id);
      if (index === -1) return prevCards;
      const newArray = [...prevCards];
      const [selected] = newArray.splice(index, 1);
      newArray.push(selected); // moves selected card to front top
      return newArray;
    });
  };

  return (
    <div className={cn("w-full bg-black text-white p-8 md:p-12 rounded-2xl", className)}>
      {/* Top Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        {/* Left Column: Text Content */}
        <div className="space-y-6">
          {subtitle && (
            <div className="flex items-center space-x-2 text-xs tracking-widest text-orange-500 uppercase font-mono">
              <span className="w-4 h-[1px] bg-orange-500 inline-block" />
              <span>{subtitle}</span>
            </div>
          )}
\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight font-bold">
            {title.split(" ")[0]}{" "}
            <span className="italic font-normal text-orange-500">
              {title.split(" ").slice(1).join(" ")}
            </span>
          </h2>

          <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-lg">
            {description}
          </p>

          {buttonText && (
            <button
              onClick={onButtonClick}
              className="inline-flex items-center justify-center space-x-2 bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs tracking-wider uppercase px-6 py-3 rounded-md transition duration-200 shadow-lg shadow-orange-950/40"
            >
              <span>✉</span>
              <span>{buttonText}</span>
            </button>
          )}
        </div>

        {/* Right Column: Stacked Cards Animation */}
        <div className="relative h-80 md:h-96 w-full flex items-center justify-center">
          <div className="relative w-64 h-80 md:w-72 md:h-96">
            <AnimatePresence>
              {cards.map((card, index) => {
                const isTop = index === cards.length - 1;
                // Calculate rotational tilt and offset for stacked card effect
                const rotation = (index - (cards.length - 1)) * -6;
                const translateX = (index - (cards.length - 1)) * -12;

                return (
                  <motion.div
                    key={card.id}
                    onClick={() => handleCardClick(card.id)}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                      rotate: rotation,
                      x: translateX,
                      zIndex: index,
                    }}
                    whileHover={{
                      scale: 1.05,
                      rotate: rotation + 3,
                      transition: { duration: 0.2 },
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="absolute inset-0 cursor-pointer rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl bg-neutral-900"
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Grid Gallery */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-neutral-900">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <motion.div
              key={item.id}
              onClick={() => handleCardClick(item.id)}
              whileHover={{ scale: 1.02 }}
              className={cn(
                "relative h-36 md:h-44 rounded-xl overflow-hidden cursor-pointer border transition-all duration-300 bg-neutral-900",
                isActive
                  ? "border-orange-500 ring-2 ring-orange-500/30"
                  : "border-white/10 opacity-70 hover:opacity-100"
              )}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-3 flex items-end">
                <span className="text-xs font-medium text-neutral-200 line-clamp-1">
                  {item.title}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};`;


export const expandableNavbarCode = `"use client";

import React, { useId, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface NavMenuItem {
  title: string;
  subtitle?: string;
  href: string;
  icon?: string;
}

export interface NavSocialLink {
  label: string;
  href: string;
}

interface ExpandableNavbarProps {
  brandLogo?: React.ReactNode;
  menuItems: NavMenuItem[];
  socialLinks?: NavSocialLink[];
  className?: string;
}

export const ExpandableNavbar = ({
  brandLogo = <span className="text-xl font-bold italic tracking-tighter">AtlanticUI</span>,
  menuItems,
  socialLinks = [],
  className,
}: ExpandableNavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  return (
    <motion.nav
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          event.stopPropagation();
          setIsOpen(false);
          toggleRef.current?.focus();
        }
      }}
      layout
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn(
        "relative mx-auto w-full max-w-sm md:max-w-md overflow-hidden rounded-2xl bg-neutral-200/90 dark:bg-neutral-900/90 p-3 backdrop-blur-md border border-black/5 dark:border-white/10 text-neutral-900 dark:text-neutral-100 shadow-xl",
        isOpen ? "max-w-md" : "max-w-fit",
        className
      )}
    >
      {/* Top Bar Header */}
      <motion.div layout="position" className="flex items-center justify-between gap-6 px-2">
        <div className="flex items-center space-x-3">{brandLogo}</div>

        {/* Collapsed Inline Links */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="hidden sm:flex items-center space-x-4 text-xs font-medium text-neutral-700 dark:text-neutral-300"
          >
            {menuItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                className="hover:text-black dark:hover:text-white transition-colors"
              >
                {item.title}
              </a>
            ))}
          </motion.div>
        )}

        {/* Morphing Toggle Button */}
        <button
          ref={toggleRef}
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls={isOpen ? panelId : undefined}
          onClick={() => setIsOpen((open) => !open)}
          className="flex items-center space-x-1.5 rounded-lg bg-neutral-300/60 dark:bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-300 dark:hover:bg-neutral-700 transition"
        >
          <span>{isOpen ? "Close" : ""}</span>
          <span aria-hidden="true" className="font-bold">:</span>
        </button>
      </motion.div>

      {/* Expanded Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-4 space-y-2 pt-2 border-t border-black/5 dark:border-white/10"
          >
            {/* Feature Cards List */}
            <div className="space-y-1">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="group relative flex items-center justify-between rounded-xl p-2.5 transition duration-150 hover:bg-black/5 dark:hover:bg-white/5"
                >
                  <div className="flex items-center space-x-3">
                    {item.icon ? (
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="h-10 w-10 rounded-xl object-cover shadow-sm"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-300 dark:bg-neutral-800 font-bold text-sm">
                        {item.title[0]}
                      </div>
                    )}
                    <span className="font-medium text-sm text-neutral-800 dark:text-neutral-200">
                      {item.title}
                    </span>
                  </div>

                  {/* Contextual Subtitle on Hover */}
                  <motion.span
                    initial={{ opacity: 0, x: -5 }}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      x: hoveredIndex === index ? 0 : -5,
                    }}
                    className="text-xs text-neutral-500 dark:text-neutral-400 font-mono"
                  >
                    {item.subtitle || "Explore"}
                  </motion.span>
                </a>
              ))}
            </div>

            {/* Footer Social / Extra Links */}
            {socialLinks.length > 0 && (
              <div className="pt-3 px-2 flex flex-col space-y-1 border-t border-black/5 dark:border-white/10">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    className="text-xs font-mono text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};`;


export const morphingDropdownCode = `"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface DropdownSection {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface MorphingDropdownNavProps {
  brandLogo?: React.ReactNode;
  sections: DropdownSection[];
  actions?: React.ReactNode;
  className?: string;
}

export function MorphingDropdownNav({
  brandLogo = <span className="text-lg font-bold tracking-tight text-white">Atlantic</span>,
  sections,
  actions,
  className,
}: MorphingDropdownNavProps) {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [prevIndex, setPrevIndex] = useState<number | null>(null);

  const navRef = useRef<HTMLDivElement>(null);
  const activeSection = sections.find((s) => s.id === activeTab);

  const handleTabHover = (id: string) => {
    const currentIndex = sections.findIndex((s) => s.id === id);
    if (prevIndex !== null && currentIndex !== prevIndex) {
      setDirection(currentIndex > prevIndex ? "right" : "left");
    }
    setPrevIndex(currentIndex);
    setActiveTab(id);
  };

  return (
    <nav
      ref={navRef}
      onMouseLeave={() => {
        setActiveTab(null);
        setPrevIndex(null);
      }}
      className={cn(
        "relative z-50 flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-950/80 px-6 py-3 backdrop-blur-md text-white shadow-xl max-w-4xl mx-auto",
        className
      )}
    >
      {/* Brand Logo */}
      <div className="flex items-center space-x-2">{brandLogo}</div>

      {/* Navigation Items */}
      <div className="flex items-center space-x-1">
        {sections.map((section) => (
          <button
            key={section.id}
            onMouseEnter={() => handleTabHover(section.id)}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150",
              activeTab === section.id
                ? "text-white bg-neutral-900"
                : "text-neutral-400 hover:text-neutral-200"
            )}
          >
            {section.label}
          </button>
        ))}
      </div>

      {/* Right CTA Actions */}
      <div className="flex items-center space-x-3">{actions}</div>

      {/* Dynamic Morphing Popover */}
      <AnimatePresence>
        {activeSection && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
          >
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/95 p-6 shadow-2xl backdrop-blur-xl text-neutral-200"
            >
              <motion.div
                key={activeTab}
                initial={{
                  opacity: 0,
                  x: direction === "right" ? 15 : -15,
                }}
                animate={{ opacity: 1, x: 0 }}
                exit={{
                  opacity: 0,
                  x: direction === "right" ? -15 : 15,
                }}
                transition={{ duration: 0.18 }}
              >
                {activeSection.content}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}`;


export const fileTreeCode = `"use client";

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
}`;

export const faqAccordionCode = `import type { ReactNode } from "react";

export interface FaqItem {
  id: string;
  question: string;
  answer: ReactNode;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="w-full divide-y divide-neutral-800 rounded-xl border border-neutral-800 bg-neutral-950 px-5">
      {items.map((item) => (
        <details key={item.id} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded py-4 font-semibold text-white focus-visible:outline-2 focus-visible:outline-orange-400 [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden="true" className="text-xl text-orange-400 motion-safe:transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="pb-5 leading-relaxed text-neutral-300">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}`;
