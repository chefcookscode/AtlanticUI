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
    </article>
  );
}
