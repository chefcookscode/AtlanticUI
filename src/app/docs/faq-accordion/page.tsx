import { FaqAccordionDemo } from "@/components/demos/faq-accordion-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { faqAccordionCode } from "@/lib/code-snippets";

export const metadata = { title: "FAQ Accordion | AtlanticUI" };

export default function FaqAccordionPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">FAQ Accordion</h1>
      <p className="mt-3 text-neutral-400">Expandable questions with native keyboard controls. Each answer opens independently.</p>
      <ComponentPreview code={faqAccordionCode}><FaqAccordionDemo /></ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="mt-2 text-neutral-300">Pass an items array with a unique id, a question string, and an answer. Answers accept text or React content. Style the component with Tailwind CSS.</p>
    </article>
  );
}
