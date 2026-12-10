import { FaqAccordion } from "@/components/ui/faq-accordion";

export function FaqAccordionDemo() {
  return (
    <FaqAccordion items={[
      { id: "install", question: "How do I add a component?", answer: "Copy its source into your React project and adjust the imports to match your folder structure." },
      { id: "style", question: "Can I change the styling?", answer: "Yes. Edit the Tailwind classes in the component to match your typography, colors, and spacing." },
      { id: "keyboard", question: "Can I use a keyboard?", answer: "Tab to a question and press Enter or Space to open or close the answer." },
    ]} />
  );
}
