import type { ReactNode } from "react";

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
}
