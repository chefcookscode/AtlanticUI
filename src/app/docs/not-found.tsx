import Link from "next/link";
import { ArrowUpRight, BookOpen, LayoutGrid, Terminal } from "lucide-react";

const destinations = [
  { href: "/docs/components", title: "Browse components", detail: "Try live previews and copy the source.", icon: LayoutGrid },
  { href: "/docs/installation", title: "Installation", detail: "Set up dependencies and utilities.", icon: Terminal },
  { href: "/docs/introduction", title: "Introduction", detail: "Learn how to use AtlanticUI.", icon: BookOpen },
];

export default function MissingDoc() {
  return (
    <article className="mx-auto max-w-xl py-6">
      <p className="font-mono text-sm font-medium text-orange-300">404 / Documentation</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">Page not found</h1>
      <p className="mt-3 leading-relaxed text-neutral-400">
        This link may be outdated. Choose a starting point below or use the documentation filter to find a component.
      </p>
      <nav aria-label="Documentation shortcuts" className="mt-7 space-y-3">
        {destinations.map(({ href, title, detail, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-start gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-4 hover:border-neutral-600 hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
          >
            <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-orange-400" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-white">{title}</span>
              <span className="mt-1 block text-sm text-neutral-400">{detail}</span>
            </span>
            <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-neutral-400 group-hover:text-white" />
          </Link>
        ))}
      </nav>
    </article>
  );
}
