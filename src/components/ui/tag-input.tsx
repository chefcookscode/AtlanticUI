"use client";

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
}
