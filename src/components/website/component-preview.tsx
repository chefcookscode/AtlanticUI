"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Copy, Download } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { PreviewFrame } from "./preview-frame";

interface ComponentPreviewProps {
  children: React.ReactNode;
  code: string;
}

export const ComponentPreview = ({ children, code }: ComponentPreviewProps) => {
  const pathname = usePathname();
  const filename = `${pathname.split("/").filter(Boolean).pop() || "component"}.tsx`;
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [wrapLines, setWrapLines] = useState(false);
  const [plain, setPlain] = useState(false);
  const [lineNumbers, setLineNumbers] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copying" | "copied" | "failed">("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleCopy = async () => {
    clearTimeout(resetTimer.current);
    setCopyState("copying");

    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
      resetTimer.current = setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setActiveTab("code");
      setCopyState("failed");
    }
  };

  return (
    <div className="my-8 rounded-xl border border-neutral-800 bg-neutral-950 overflow-hidden">
      {/* Tab Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 bg-neutral-900/50 px-4 py-2">
        <div className="flex space-x-2">
          <button
            type="button"
            aria-pressed={activeTab === "preview"}
            onClick={() => setActiveTab("preview")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              activeTab === "preview"
                ? "bg-neutral-800 text-white"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Preview
          </button>
          <button
            type="button"
            aria-pressed={activeTab === "code"}
            onClick={() => setActiveTab("code")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              activeTab === "code"
                ? "bg-neutral-800 text-white"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Code
          </button>
        </div>

        {/* Copy Button */}
        <button
          type="button"
          onClick={handleCopy}
          disabled={copyState === "copying"}
          className="flex items-center space-x-1.5 rounded-md border border-neutral-700 bg-neutral-800 px-2.5 py-1 text-xs font-medium text-neutral-300 hover:bg-neutral-700 hover:text-white transition"
        >
          {copyState === "copied" ? (
            <>
              <Check className="h-3.5 w-3.5 text-green-400" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>{copyState === "copying" ? "Copying…" : "Copy Code"}</span>
            </>
          )}
        </button>
      </div>

      <p role="status" className={copyState === "failed" ? "px-4 pt-3 text-sm text-neutral-300" : "sr-only"}>
        {copyState === "failed" && "Clipboard access failed. Select the code below to copy it manually."}
        {copyState === "copied" && "Code copied to clipboard."}
      </p>

      {/* Tab Body */}
      <div className="p-6">
        <div hidden={activeTab !== "preview"}>
          <PreviewFrame>{children}</PreviewFrame>
        </div>
        {activeTab === "code" && (
          <div className="space-y-2 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                aria-pressed={wrapLines}
                onClick={() => setWrapLines((wrapped) => !wrapped)}
                className="rounded-md border border-neutral-700 px-3 py-1.5 text-xs text-neutral-300 hover:bg-neutral-900 aria-pressed:bg-neutral-800 aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-orange-400"
              >
                Wrap lines
                <span aria-hidden="true">{wrapLines ? " · On" : " · Off"}</span>
              </button>
              <button
                type="button"
                aria-pressed={plain}
                onClick={() => setPlain(!plain)}
                className="rounded-md border border-neutral-700 px-3 py-1.5 text-xs aria-pressed:bg-neutral-800"
              >
                Plain text {plain ? "· On" : "· Off"}
              </button>
              <button
                type="button"
                hidden={plain}
                aria-pressed={lineNumbers}
                onClick={() => setLineNumbers((shown) => !shown)}
                className="rounded-md border border-neutral-700 px-3 py-1.5 text-xs text-neutral-300 hover:bg-neutral-900 aria-pressed:bg-neutral-800 aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-orange-400"
              >
                Line numbers
                <span aria-hidden="true">{lineNumbers ? " · On" : " · Off"}</span>
              </button>
              <a
                href={`data:text/plain;charset=utf-8,${encodeURIComponent(code)}`}
                download={filename}
                className="inline-flex items-center gap-2 rounded-md border border-neutral-700 px-3 py-1.5 text-xs font-medium text-neutral-300 hover:bg-neutral-900 hover:text-white focus-visible:outline-2 focus-visible:outline-orange-400"
              >
                <Download aria-hidden="true" className="size-4" />
                Download .tsx
              </a>
            </div>
            {plain ? (
              <textarea readOnly aria-label="Plain component source" spellCheck={false}
                value={code} wrap={wrapLines ? "soft" : "off"} rows={18}
                onFocus={event => event.currentTarget.select()}
                className="block w-full rounded-lg border border-neutral-700 bg-neutral-950 p-4 font-mono text-sm focus-visible:outline-orange-400" />
            ) : (
            <SyntaxHighlighter
              language="typescript"
              showLineNumbers={lineNumbers}
              wrapLines={lineNumbers}
              lineProps={{ style: { display: "block" } }}
              lineNumberStyle={{ color: "#a3a3a3", fontVariantNumeric: "tabular-nums" }}
              wrapLongLines={wrapLines}
              codeTagProps={{
                className: "language-typescript",
                style: { whiteSpace: wrapLines ? "pre-wrap" : "pre" },
              }}
              style={atomDark}
              customStyle={{
                margin: 0,
                padding: "1rem",
                maxHeight: "450px",
                borderRadius: "0.5rem",
                background: "#0a0a0a",
                overflowWrap: wrapLines ? "anywhere" : "normal",
              }}
            >
              {code}
            </SyntaxHighlighter>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
