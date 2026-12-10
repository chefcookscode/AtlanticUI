"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun, Waves } from "lucide-react";

export function DocsHeader() {
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const update = () => setFloating(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header data-floating={floating} className="atlantic-header pointer-events-none sticky top-0 z-50 h-16 shrink-0">
      <div className="atlantic-header-bar pointer-events-auto mx-auto flex items-center justify-between border border-white/15 bg-neutral-950/75 px-5 backdrop-blur-xl">
        <div className="flex items-center space-x-3">
          <Link href="/" className="flex items-center space-x-2.5 group">
            {/* Blue Waves Icon */}
            <Waves className="h-5 w-5 text-white-500 transition-transform group-hover:scale-110 duration-200" />
            <span className="font-extrabold text-lg tracking-tight text-white">
              AtlanticUI
            </span>
          </Link>
          <span className="text-xs font-mono text-neutral-500 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded">
            v0.1.0
          </span>
        </div>

        <div className="flex items-center gap-2">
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
            className="grid size-9 place-items-center rounded-lg border border-neutral-800 bg-neutral-900 text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-orange-400"
          >
            <span className="theme-light-icon"><Sun aria-hidden="true" className="size-4" /><span className="sr-only">Switch to light mode</span></span>
            <span className="theme-dark-icon"><Moon aria-hidden="true" className="size-4" /><span className="sr-only">Switch to dark mode</span></span>
          </button>
          <a
            href="https://github.com/chefcookscode/AtlanticUI"
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-2 text-xs font-medium bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 px-3 py-1.5 rounded-lg transition"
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
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}