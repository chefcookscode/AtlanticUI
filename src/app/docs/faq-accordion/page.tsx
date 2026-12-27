import { SearchableFaq } from "@/components/demos/searchable-faq";
import { CodeTabs } from "@/components/ui/code-tabs";
import { FaqAccordionDemo } from "@/components/demos/faq-accordion-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { faqAccordionCode } from "@/lib/code-snippets";

export const metadata = { title: "FAQ Accordion | AtlanticUI" };

export default function FaqAccordionPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">FAQ Accordion</h1>
      <p className="mt-3 text-neutral-400">
        Open each answer independently with a click, Enter or Space. Choose <strong>Customize FAQ</strong> to
        edit the sample questions, add your own and change their order in the live preview.
      </p>
      <ComponentPreview code={faqAccordionCode}><FaqAccordionDemo /></ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-neutral-300">
        <li>Use <strong>Copy Code</strong> to save the component as <code>faq-accordion.tsx</code>.</li>
        <li>
          Open <strong>Customize FAQ</strong> and edit your questions. Expand <strong>View example TSX</strong> and choose <strong>Copy example</strong>.
          Save the example alongside the component and render <code>&lt;ProductFaq /&gt;</code>.
        </li>
      </ol>
      <p className="mt-4 text-neutral-400">
        Copy your example before switching to Code or leaving the page. The editor accepts plain text.
        In your project, each item needs a unique id, a question string and an answer, which can also contain React elements.
      </p>
      <section className="mt-10 min-w-0 space-y-4 border-t border-neutral-800 pt-6">
        <h2 className="text-xl font-semibold">A searchable help center</h2>
        <p className="text-sm leading-relaxed text-neutral-300">Search questions and answers together. Every word must match, in any order. Clear the query to restore the full list.</p>
        <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
          <SearchableFaq />
        </div>
        <details>
          <summary className="mb-3 cursor-pointer text-sm font-medium">View and copy this example</summary>
          <CodeTabs label="A searchable help center source" tabs={[{
            label: "searchable-faq.tsx",
            code: "\"use client\";\n\nimport { useState } from \"react\";\nimport { FaqAccordion } from \"./faq-accordion\";\n\nconst entries = [\n  { id: \"team\", question: \"How do I invite a teammate?\", answer: \"Open Team and select Invite.\" },\n  { id: \"theme\", question: \"Where is dark mode?\", answer: \"Select Dark under Appearance.\" },\n  { id: \"language\", question: \"Can I switch languages?\", answer: \"Open Preferences and select Language.\" },\n];\n\nexport function SearchableFaq() {\n  const [query, setQuery] = useState(\"\");\n  const terms = query.toLowerCase().trim().split(/\\s+/);\n  const matches = entries.filter(entry => {\n    const content = (entry.question + \" \" + entry.answer).toLowerCase();\n    return terms.every(term => content.includes(term));\n  });\n  return (\n    <div className=\"space-y-3\">\n      <input type=\"search\" aria-label=\"Search help\" placeholder=\"Search help\" value={query}\n        onChange={event => setQuery(event.target.value)}\n        className=\"w-full rounded-lg border border-neutral-700 bg-neutral-900 p-3\" />\n      <p role=\"status\" className=\"text-sm text-neutral-400\">\n        {matches.length ? matches.length + \" results\" : \"No matches. Try a different search.\"}\n      </p>\n      {matches.length > 0 && <FaqAccordion items={matches} />}\n    </div>\n  );\n}\n",
          }]} />
        </details>
      </section>
    </article>
  );
}
