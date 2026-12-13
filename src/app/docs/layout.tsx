import React from "react";
import { DocsHeader } from "@/components/website/docs-header";
import { DocsPagination, DocsSidebar } from "@/components/website/docs-sidebar";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <a
        href="#docs-content"
        className="sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:h-auto focus:w-auto focus:[clip:auto] focus:overflow-visible focus:rounded-md focus:bg-neutral-950 focus:px-4 focus:py-2 focus:text-white focus:outline-2 focus:outline-orange-400"
      >
        Skip to documentation
      </a>
      <DocsHeader />
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto">
        <DocsSidebar />
        <main id="docs-content" tabIndex={-1} className="scroll-mt-16 min-w-0 flex-1 p-8 md:p-12 overflow-y-auto max-w-4xl">
          {children}
          <DocsPagination />
        </main>
      </div>
    </div>
  );
}
