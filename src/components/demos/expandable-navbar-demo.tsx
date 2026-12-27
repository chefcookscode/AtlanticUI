import React from "react";
import { ExpandableNavbar } from "@/components/ui/expandable-navbar";

const menuItems = [
  {
    title: "Introduction",
    subtitle: "Meet AtlanticUI",
    href: "/docs/introduction",
    icon: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=60",
  },
  {
    title: "Components",
    subtitle: "UI components",
    href: "/docs/components",
    icon: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=150&auto=format&fit=crop&q=60",
  },
  {
    title: "File Tree",
    subtitle: "Explore a project",
    href: "/docs/file-tree",
    icon: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=150&auto=format&fit=crop&q=60",
  },
  {
    title: "Installation",
    subtitle: "Set up your project",
    href: "/docs/installation",
    icon: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=60",
  },
];

const socialLinks = [
  { label: "FAQ", href: "/docs/faq-accordion" },
  { label: "Tags", href: "/docs/tag-input" },
  { label: "Gallery", href: "/docs/stacked-gallery" },
];

export function ExpandableNavbarDemo() {
  return (
    <div className="w-full py-12 flex justify-center items-start min-h-[420px]">
      <ExpandableNavbar
        brandLogo={<span className="text-xl font-black italic tracking-tight">AtlanticUI</span>}
        menuItems={menuItems}
        socialLinks={socialLinks}
      />
    </div>
  );
}