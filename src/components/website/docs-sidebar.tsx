"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export interface DocNavItem {
  title: string;
  slug: string;
  isNew?: boolean;
}

export interface DocNavGroup {
  category: string;
  items: DocNavItem[];
}

const docNavigation: DocNavGroup[] = [
  {
    category: "Getting Started",
    items: [
      { title: "Introduction", slug: "introduction" },
      { title: "Installation", slug: "installation" },
    ],
  },
  {
    category: "Components",
    items: [
      { title: "All components", slug: "components" },
      { title: "Code Tabs", slug: "code-tabs", isNew: true },
      { title: "Comparison Slider", slug: "comparison-slider", isNew: true },
      { title: "Command Palette", slug: "command-palette", isNew: true },
      { title: "Spotlight Card", slug: "spotlight" },
      { title: "File Tree", slug: "file-tree", isNew: true },
      { title: "FAQ Accordion", slug: "faq-accordion", isNew: true },
      { title: "Character Counter", slug: "character-counter", isNew: true },
      { title: "Tag Input", slug: "tag-input", isNew: true },
      { title: "Bento Grid", slug: "bento-grid" },
      { title: "Star Rating", slug: "star-rating", isNew: true },
      { title: "Segmented Control", slug: "segmented-control", isNew: true },
      { title: "Progress Stepper", slug: "progress-stepper", isNew: true },
      { title: "Stacked Card Gallery", slug: "stacked-gallery" },
      { title: "Expandable Navbar", slug: "expandable-navbar", isNew: true },
      { title: "Morphing Dropdown", slug: "morphing-dropdown", isNew: true },
    ],
  },
];

function searchWords(value: string) {
  return value.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

export function DocsSidebar() {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [navigationOpen, setNavigationOpen] = useState(false);
  const terms = searchWords(query);
  const results = docNavigation
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const searchable = [group.category, item.title, item.slug]
          .map((value) => searchWords(value).join(""))
          .join(" ");
        return terms.every((term) => searchable.includes(term));
      }),
    }))
    .filter((group) => group.items.length > 0);
  const resultCount = results.reduce((count, group) => count + group.items.length, 0);

  return (
    <aside className="shrink-0 border-b border-neutral-800 bg-black p-4 md:min-h-[calc(100vh-4rem)] md:w-64 md:border-r md:border-b-0 md:p-6">
      <button
        type="button"
        aria-expanded={navigationOpen}
        aria-controls="docs-navigation"
        onClick={() => setNavigationOpen(!navigationOpen)}
        className="w-full rounded-md border border-neutral-800 px-3 py-2 text-left text-sm font-medium text-white hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-orange-400 md:hidden"
      >
        {navigationOpen ? "Hide documentation menu" : "Browse documentation"}
      </button>
      <nav
        id="docs-navigation"
        aria-label="Documentation"
        className={cn("space-y-6 pt-4 md:block md:pt-0", navigationOpen ? "block" : "hidden")}
      >
        <label className="relative block">
          <span className="sr-only">Filter documentation</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-3 left-3 size-4 text-neutral-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter documentation"
            className="w-full rounded-md border border-neutral-800 bg-neutral-950 py-2 pr-2 pl-9 text-sm text-white placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-orange-400"
          />
        </label>
        <p role="status" className={resultCount ? "sr-only" : "text-sm text-neutral-400"}>
          {terms.length > 0 && (resultCount ? `${resultCount} matching ${resultCount === 1 ? "page" : "pages"}` : "No matching pages.")}
        </p>
        {results.map((group) => (
          <div key={group.category} className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
              {group.category}
            </h4>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const href = `/docs/${item.slug}`;
                const isActive = pathname === href;

                return (
                  <li key={item.slug}>
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setNavigationOpen(false)}
                      className={cn(
                        "flex items-center justify-between text-sm py-1.5 px-3 rounded-md transition-colors duration-150",
                        isActive
                          ? "bg-neutral-800 text-white font-medium"
                          : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                      )}
                    >
                      <span>{item.title}</span>
                      {item.isNew && (
                        <span className="text-[10px] bg-orange-500/20 text-orange-400 border border-orange-500/30 px-1.5 py-0.5 rounded font-mono">
                          NEW
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}


const orderedPages = docNavigation.flatMap((group) => group.items);

export function DocsPagination() {
  const pathname = usePathname();
  const index = orderedPages.findIndex((item) => pathname === `/docs/${item.slug}`);

  if (index < 0) return null;

  const previous = orderedPages[index - 1];
  const next = orderedPages[index + 1];
  const linkClass =
    "flex min-w-0 items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-white transition-colors hover:border-orange-400/50 hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400";

  return (
    <nav
      aria-label="Previous and next documentation pages"
      className="mt-12 grid gap-3 border-t border-neutral-800 pt-6 sm:grid-cols-2"
    >
      {previous && (
        <Link href={`/docs/${previous.slug}`} rel="prev" className={linkClass}>
          <ArrowLeft aria-hidden="true" className="size-4 shrink-0 text-orange-400" />
          <span>
            <span className="block text-xs text-neutral-400">Previous</span>
            <span className="block text-sm font-semibold">{previous.title}</span>
          </span>
        </Link>
      )}
      {next && (
        <Link
          href={`/docs/${next.slug}`}
          rel="next"
          className={cn(linkClass, "justify-end text-right sm:col-start-2")}
        >
          <span>
            <span className="block text-xs text-neutral-400">Next</span>
            <span className="block text-sm font-semibold">{next.title}</span>
          </span>
          <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-orange-400" />
        </Link>
      )}
    </nav>
  );
}
