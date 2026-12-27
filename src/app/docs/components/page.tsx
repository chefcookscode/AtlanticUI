import { FileTreeDemo } from "@/components/demos/file-tree-demo";
import { FaqAccordionDemo } from "@/components/demos/faq-accordion-demo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TagInputDemo } from "@/components/demos/tag-input-demo";
import { BentoGridDemo } from "@/components/demos/bento-grid-demo";
import { CharacterCounterDemo } from "@/components/demos/character-counter-demo";
import { CodeTabsDemo } from "@/components/demos/code-tabs-demo";
import { ComparisonSliderDemo } from "@/components/demos/comparison-slider-demo";
import { ExpandableNavbarDemo } from "@/components/demos/expandable-navbar-demo";
import { MorphingDropdownDemo } from "@/components/demos/morphing-dropdown-demo";
import { ProgressStepperDemo } from "@/components/demos/progress-stepper-demo";
import { StackedGalleryDemo } from "@/components/demos/stacked-gallery-demo";
import { CommandPaletteDemo } from "@/components/demos/command-palette-demo";
import { Spotlight } from "@/components/ui/spotlight";
import { StarRatingDemo } from "@/components/demos/star-rating-demo";
import { SegmentedControlDemo } from "@/components/demos/segmented-control-demo";

export const metadata = { title: "Components | AtlanticUI" };

const previews = [
  { title: "Code Tabs", slug: "code-tabs", demo: <CodeTabsDemo /> },
  { title: "Comparison Slider", slug: "comparison-slider", demo: <ComparisonSliderDemo /> },
  { title: "Command Palette", slug: "command-palette", demo: <CommandPaletteDemo /> },
  {
    title: "Spotlight Card",
    slug: "spotlight",
    demo: (
      <Spotlight className="mx-auto min-h-44 w-full max-w-md text-center" fill="rgba(251, 146, 60, 0.45)">
        <p className="font-semibold text-orange-300">Spotlight effect</p>
        <p className="mt-2 text-sm text-neutral-400 [@media(hover:none)]:hidden">
          Move your pointer across the card.
        </p>
      </Spotlight>
    ),
  },
  { title: "File Tree", slug: "file-tree", demo: <FileTreeDemo /> },
  { title: "FAQ Accordion", slug: "faq-accordion", demo: <FaqAccordionDemo /> },
  { title: "Character Counter", slug: "character-counter", demo: <CharacterCounterDemo /> },
  { title: "Tag Input", slug: "tag-input", demo: <TagInputDemo /> },
  { title: "Bento Grid", slug: "bento-grid", demo: <BentoGridDemo /> },
  { title: "Star Rating", slug: "star-rating", demo: <StarRatingDemo /> },
  { title: "Segmented Control", slug: "segmented-control", demo: <SegmentedControlDemo /> },
  { title: "Progress Stepper", slug: "progress-stepper", demo: <ProgressStepperDemo /> },
  { title: "Stacked Card Gallery", slug: "stacked-gallery", demo: <StackedGalleryDemo /> },
  { title: "Expandable Navbar", slug: "expandable-navbar", demo: <ExpandableNavbarDemo /> },
  {
    title: "Morphing Dropdown",
    slug: "morphing-dropdown",
    demo: <div className="min-w-[34rem]"><MorphingDropdownDemo /></div>,
    scrollable: true,
  },
];

export default function ComponentsPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">Components</h1>
        <p className="max-w-xl text-neutral-400">
          Try the live demos, then open the docs for usage and copyable source.
        </p>
        <nav aria-label="Jump to a live preview" className="flex flex-wrap gap-2 pt-2">
          {previews.map(({ slug, title }) => (
            <a
              key={slug}
              href={`#preview-${slug}`}
              className="rounded-lg border border-neutral-800 px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-900 hover:text-white focus-visible:outline-2 focus-visible:outline-orange-400"
            >
              {title}
            </a>
          ))}
        </nav>
      </header>
      {previews.map(({ title, slug, demo, scrollable }) => (
        <section key={slug} aria-labelledby={`preview-${slug}`} className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h2 id={`preview-${slug}`} tabIndex={-1} className="scroll-mt-24 rounded text-xl font-semibold focus-visible:outline-2 focus-visible:outline-orange-400">
              {title}
            </h2>
            <Link
              href={`/docs/${slug}`}
              aria-label={`View docs and source for ${title}`}
              className="inline-flex items-center gap-1 rounded text-sm font-medium text-orange-300 hover:text-orange-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300"
            >
              Docs and source <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div
            role={scrollable ? "region" : undefined}
            aria-label={scrollable ? `${title} preview` : undefined}
            tabIndex={scrollable ? 0 : undefined}
            className="isolate overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 focus-visible:outline-2 focus-visible:outline-orange-300 sm:p-6"
          >
            {demo}
          </div>
        </section>
      ))}
    </div>
  );
}
