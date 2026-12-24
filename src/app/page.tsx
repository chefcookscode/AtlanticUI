import { FiCommand } from "react-icons/fi";
import React from "react";
import { TbFolders } from "react-icons/tb";
import { LuColumns3 } from "react-icons/lu";
import { HiOutlineTag } from "react-icons/hi2";
import { DocsHeader } from "@/components/website/docs-header";
import { PiStar } from "react-icons/pi";
import { HeroSection } from "@/components/website/hero-section";
import { BiListCheck } from "react-icons/bi";
import Link from "next/link";
import { ArrowRight, CodeXml, Columns2, Sparkles, Layers, LayoutGrid, Navigation, List, PanelsTopLeft } from "lucide-react";

const components = [
  {
    title: "Code Tabs",
    description: "Switch between languages or install commands and copy the active snippet.",
    href: "/docs/code-tabs",
    icon: CodeXml,
  },
  {
    title: "Comparison Slider",
    description: "Drag a divider to compare two images or designs side by side.",
    href: "/docs/comparison-slider",
    icon: Columns2,
  },
  {
    title: "File Tree",
    description: "Browse nested folders and preview the selected file in a project explorer.",
    href: "/docs/file-tree",
    icon: TbFolders,
  },
  {
    title: "FAQ Accordion",
    description: "Expandable questions with keyboard-friendly controls.",
    href: "/docs/faq-accordion",
    icon: List,
  },
  {
    title: "Command Palette",
    description: "Find and run actions with instant filtering and keyboard navigation.",
    href: "/docs/command-palette",
    icon: FiCommand,
  },
  {
    title: "Spotlight Card",
    description: "Radial tracking gradient light effect for feature highlights.",
    href: "/docs/spotlight",
    icon: Sparkles,
  },
  {
    title: "Tag Input",
    description: "Turn typed or pasted labels into removable tags with duplicate checks.",
    href: "/docs/tag-input",
    icon: HiOutlineTag,
  },
  {
    title: "Bento Grid",
    description: "Interactive multi-column card layouts with hover interactions.",
    href: "/docs/bento-grid",
    icon: LayoutGrid,
  },
  {
    title: "Star Rating",
    description: "Collect one to five stars with a hover preview and native radio controls.",
    href: "/docs/star-rating",
    icon: PiStar,
  },
  {
    title: "Segmented Control",
    description: "Switch between views with a sliding selection and native radio controls.",
    href: "/docs/segmented-control",
    icon: LuColumns3,
  },
  {
    title: "Progress Stepper",
    description: "Guide users through a sequence and let them revisit completed steps.",
    href: "/docs/progress-stepper",
    icon: BiListCheck,
  },
  {
    title: "Stacked Card Gallery",
    description: "Stacked preview gallery with subtle rotation animations.",
    href: "/docs/stacked-gallery",
    icon: Layers,
  },
  {
    title: "Expandable Navbar",
    description: "Morphing pill navbar that transforms into a flyout panel.",
    href: "/docs/expandable-navbar",
    icon: Navigation,
  },
  {
    title: "Morphing Dropdown",
    description: "A navigation menu with an animated panel that follows the active item.",
    href: "/docs/morphing-dropdown",
    icon: PanelsTopLeft,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <DocsHeader />
      <main className="flex-1">
        <HeroSection />

        <section id="components" aria-labelledby="components-heading" className="scroll-mt-20 border-b border-neutral-900 bg-black px-6 py-16 sm:px-10">
          <div className="mx-auto max-w-7xl space-y-8">
            {/* Header */}
            <div className="space-y-2">
              <h2 id="components-heading" className="text-3xl md:text-4xl font-extrabold tracking-tight">
                Component library
              </h2>
              <p className="text-neutral-400 text-base">
                Open a component to try its demo and copy the source.
              </p>
            </div>

            {/* Grid Container */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {components.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group relative p-6 rounded-2xl border border-neutral-800/80 bg-neutral-900/30 hover:bg-neutral-900/80 hover:border-neutral-700 motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 flex flex-col justify-between space-y-6 min-h-[220px]"
                  >
                    <div className="space-y-4">
                      <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 motion-safe:group-hover:scale-105 motion-safe:transition-transform">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-2xl font-bold group-hover:text-orange-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-neutral-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 text-xs font-semibold text-orange-400 pt-2">
                      <span>View Component</span>
                      <ArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
