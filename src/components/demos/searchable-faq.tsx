"use client";

import { useState } from "react";
import { FaqAccordion } from "@/components/ui/faq-accordion";

const entries = [
  { id: "team", question: "How do I invite a teammate?", answer: "Open Team and select Invite." },
  { id: "theme", question: "Where is dark mode?", answer: "Select Dark under Appearance." },
  { id: "language", question: "Can I switch languages?", answer: "Open Preferences and select Language." },
];

export function SearchableFaq() {
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = entries.filter(entry => {
    const content = (entry.question + " " + entry.answer).toLowerCase();
    return terms.every(term => content.includes(term));
  });
  return (
    <div className="space-y-3">
      <input type="search" aria-label="Search help" placeholder="Search help" value={query}
        onChange={event => setQuery(event.target.value)}
        className="w-full rounded-lg border border-neutral-700 bg-neutral-900 p-3" />
      <p role="status" className="text-sm text-neutral-400">
        {matches.length ? matches.length + " results" : "No matches. Try a different search."}
      </p>
      {matches.length > 0 && <FaqAccordion items={matches} />}
    </div>
  );
}
