"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Moon, Sun, Waves } from "lucide-react";

const actionClass =
  "inline-flex size-9 items-center justify-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900 text-xs font-medium text-neutral-300 hover:bg-neutral-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400";

export function DocsHeader() {
  const pathname = usePathname();
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const update = () => setFloating(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header data-floating={floating} className="atlantic-header pointer-events-none sticky top-0 z-50 h-16 shrink-0">
      <div className="atlantic-header-bar pointer-events-auto mx-auto flex items-center justify-between gap-2 border border-white/15 bg-neutral-950/75 px-2 backdrop-blur-xl sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className="group flex min-w-0 items-center gap-1.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 sm:gap-2.5">
            <Waves aria-hidden="true" className="size-5 shrink-0 text-white motion-safe:transition-transform motion-safe:group-hover:scale-110" />
            <span className="truncate text-lg font-extrabold tracking-tight text-white">
              AtlanticUI
            </span>
          </Link>
          <span className="hidden rounded border border-neutral-800 bg-neutral-900 px-2 py-0.5 font-mono text-xs text-neutral-500 sm:inline">
            v0.1.0
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/docs/components"
            title="Components"
            aria-current={pathname === "/docs/components" ? "page" : undefined}
            className={`${actionClass} min-[24rem]:w-auto min-[24rem]:px-2 sm:px-3 aria-[current=page]:border-orange-400 aria-[current=page]:text-orange-300`}
          >
            <LayoutGrid aria-hidden="true" className="size-4" />
            <span className="sr-only min-[24rem]:not-sr-only">Components</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              const root = document.documentElement;
              const theme = root.dataset.theme === "light" ? "dark" : "light";
              root.dataset.theme = theme;
              try {
                localStorage.setItem("atlanticui-theme", theme);
              } catch {
                // Keep the current page usable when storage is unavailable.
              }
            }}
            className={actionClass}
          >
            <span className="theme-light-icon"><Sun aria-hidden="true" className="size-4" /><span className="sr-only">Switch to light mode</span></span>
            <span className="theme-dark-icon"><Moon aria-hidden="true" className="size-4" /><span className="sr-only">Switch to dark mode</span></span>
          </button>
          <a
            href="https://github.com/chefcookscode/AtlanticUI"
            title="GitHub"
            target="_blank"
            rel="noreferrer"
            className={`${actionClass} sm:w-auto sm:px-3`}
          >
            <svg
              className="h-4 w-4 fill-current text-white"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            <span className="sr-only sm:not-sr-only">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
