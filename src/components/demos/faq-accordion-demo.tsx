"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, Copy, Plus, SlidersHorizontal, Trash2 } from "lucide-react";
import { FaqAccordion } from "@/components/ui/faq-accordion";

const sample = [
  {
    id: "install",
    question: "How do I add a component?",
    answer: "Copy its source into your React project and adjust the imports to match your folder structure.",
  },
  {
    id: "style",
    question: "Can I change the styling?",
    answer: "Yes. Edit the Tailwind classes in the component to match your typography, colors, and spacing.",
  },
  {
    id: "keyboard",
    question: "Can I use a keyboard?",
    answer: "Tab to a question and press Enter or Space to open or close the answer.",
  },
];

const button = "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-neutral-700 px-2.5 text-xs font-medium text-neutral-200 enabled:hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-orange-400 disabled:opacity-40";
const field = "block w-full min-w-0 rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-orange-400";

function ExampleSource({ code }: { code: string }) {
  const [result, setResult] = useState<{ code: string; message: string }>();
  const source = useRef<HTMLTextAreaElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setResult({ code, message: "Example copied." });
    } catch {
      source.current?.select();
      setResult({ code, message: "Copy the selected text manually." });
    }
  }

  return (
    <details className="rounded-xl border border-neutral-800 bg-neutral-950">
      <summary className="cursor-pointer rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-200 focus-visible:outline-2 focus-visible:outline-orange-400">
        View example TSX
      </summary>
      <div className="space-y-3 px-3 pb-3">
        <textarea
          readOnly
          aria-label="FAQ example source"
          value={code}
          rows={8}
          spellCheck={false}
          className={field + " font-mono leading-5"}
        />
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={copy} className={button}>
            <Copy aria-hidden="true" className="size-3.5" /> Copy example
          </button>
          <span role="status" className="text-xs text-neutral-300">{result?.code === code && result.message}</span>
        </div>
      </div>
    </details>
  );
}

export function FaqAccordionDemo() {
  const [items, setItems] = useState(sample);
  const [index, setIndex] = useState(0);
  const nextId = useRef(1);
  const current = items[index];
  const incomplete = items.findIndex((item) => !item.question.trim() || !item.answer.trim());

  function edit(key: "question" | "answer", value: string) {
    setItems(items.map((item, i) => i === index ? { ...item, [key]: value } : item));
  }

  function move(to: number) {
    const reordered = [...items];
    reordered.splice(index, 1);
    reordered.splice(to, 0, current);
    setItems(reordered);
    setIndex(to);
  }

  function add() {
    const id = "faq-" + nextId.current++;
    setItems([...items, { id, question: "New question", answer: "Your answer here." }]);
    setIndex(items.length);
  }

  function duplicate() {
    const copy = { ...current, id: "faq-" + nextId.current++ };
    setItems([...items.slice(0, index + 1), copy, ...items.slice(index + 1)]);
    setIndex(index + 1);
  }

  function remove() {
    setItems(items.filter((_, i) => i !== index));
    setIndex(Math.max(0, index - 1));
  }

  const preview = items.map((item) => ({
    ...item,
    question: item.question.trim() || "Untitled question",
    answer: item.answer.trim() || "Add an answer below.",
  }));
  const example = `import { FaqAccordion } from "./faq-accordion";

const items = ${JSON.stringify(preview, null, 2)};

export function ProductFaq() {
  return <FaqAccordion items={items} />;
}`;

  return (
    <div className="mx-auto w-full min-w-0 space-y-3 [overflow-wrap:anywhere]">
      <FaqAccordion items={preview} />
      <details className="group/editor rounded-xl border border-neutral-800 bg-neutral-900/50">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-white hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-orange-400 [&::-webkit-details-marker]:hidden">
          <SlidersHorizontal aria-hidden="true" className="size-4 shrink-0 text-orange-400" />
          Customize FAQ
          <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 motion-safe:transition-transform group-open/editor:rotate-180" />
        </summary>
        <div className="space-y-4 border-t border-neutral-800 p-3 text-sm text-neutral-300">
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Choose question to edit"
              value={index}
              onChange={(event) => setIndex(Number(event.target.value))}
              className={field + " flex-[1_1_12rem] truncate"}
            >
              {items.map((item, i) => (
                <option key={item.id} value={i}>{i + 1}. {item.question || "Untitled"}</option>
              ))}
            </select>
            <button type="button" onClick={add} className={button}>
              <Plus aria-hidden="true" className="size-4" /> Add question
            </button>
          </div>
          <p role="status" className="sr-only">Editing question {index + 1} of {items.length}</p>
          <label className="block space-y-1.5">
            <span>Question</span>
            <input className={field} value={current.question} onChange={(event) => edit("question", event.target.value)} />
          </label>
          <label className="block space-y-1.5">
            <span>Answer</span>
            <textarea className={field} rows={3} value={current.answer} onChange={(event) => edit("answer", event.target.value)} />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" aria-label="Move question up" disabled={index === 0} onClick={() => move(index - 1)} className={button}>
              <ArrowUp aria-hidden="true" className="size-4" />
            </button>
            <button type="button" aria-label="Move question down" disabled={index === items.length - 1} onClick={() => move(index + 1)} className={button}>
              <ArrowDown aria-hidden="true" className="size-4" />
            </button>
            <button type="button" onClick={duplicate} className={button}>
              <Copy aria-hidden="true" className="size-3.5" /> Duplicate
            </button>
            <button type="button" disabled={items.length === 1} onClick={remove} className={button}>
              <Trash2 aria-hidden="true" className="size-3.5" /> Remove
            </button>
            <button
              type="button"
              disabled={items === sample}
              onClick={() => { setItems(sample); setIndex(0); }}
              className="min-h-9 rounded px-1 text-xs text-neutral-300 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-orange-400 disabled:opacity-40"
            >
              Restore sample
            </button>
          </div>
          {incomplete === -1 ? (
            <ExampleSource code={example} />
          ) : (
            <p role="status" className="text-xs text-orange-300">
              Complete question {incomplete + 1} and its answer to generate the example.
            </p>
          )}
        </div>
      </details>
    </div>
  );
}
