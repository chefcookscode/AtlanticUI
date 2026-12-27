"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Maximize2, RotateCcw } from "lucide-react";

const sizeButton =
  "inline-flex min-h-8 items-center justify-center gap-1.5 rounded-md border border-neutral-800 px-2.5 text-xs text-neutral-300 hover:bg-neutral-900 aria-pressed:border-neutral-700 aria-pressed:bg-neutral-800 aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-orange-400";

export function PreviewFrame({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  const [custom, setCustom] = useState<number | null>(null);
  const [revision, setRevision] = useState(0);
  const width = custom ?? available;
  const overflowing = width > available;

  useEffect(() => {
    const element = frame.current;
    if (!element || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(([entry]) => {
      // Ignore the hidden panel while the reader is on the Code tab.
      if (entry.contentRect.width > 0) setAvailable(Math.floor(entry.contentRect.width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="space-y-3">
      {available > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <label className="flex min-w-0 flex-[1_1_15rem] items-center gap-2 text-xs text-neutral-300">
            <span>Width</span>
            <input
              type="range"
              aria-label="Preview width"
              aria-valuetext={width + " pixels"}
              min={Math.min(160, available, width)}
              max={Math.max(1440, available)}
              value={width}
              onChange={(event) => setCustom(event.currentTarget.valueAsNumber)}
              className="h-8 w-0 min-w-0 flex-1 cursor-ew-resize accent-orange-400 focus-visible:outline-2 focus-visible:outline-orange-400"
            />
            <span aria-hidden="true" className="w-14 text-right font-mono text-neutral-200 tabular-nums">
              {width} px
            </span>
          </label>
          <form className="flex items-center gap-2 text-xs" onSubmit={event => {
            event.preventDefault();
            setCustom(Number(new FormData(event.currentTarget).get("width")));
          }}>
            <input key={width} type="number" name="width" required aria-label="Exact preview width in pixels"
              min={Math.min(160, available)} max={Math.max(1440, available)} defaultValue={width}
              className="w-20 rounded-md border border-neutral-700 bg-neutral-950 p-2 tabular-nums" />
            <button type="submit" className={sizeButton}>Apply px</button>
          </form>
          <div role="group" aria-label="Preview controls" className="flex flex-wrap gap-1.5">
            {[320, 480].map((size) => (
              <button
                key={size}
                type="button"
                aria-pressed={custom === size}
                onClick={() => setCustom(size)}
                className={sizeButton}
              >
                {size} px
              </button>
            ))}
            <button
              type="button"
              aria-pressed={custom === null}
              onClick={() => setCustom(null)}
              className={sizeButton}
            >
              <Maximize2 aria-hidden="true" className="size-3" />
              Fit
            </button>
            <button
              type="button"
              onClick={() => setRevision((current) => current + 1)}
              className={sizeButton}
            >
              <RotateCcw aria-hidden="true" className="size-3" />
              Restart demo
            </button>
            <span role="status" className="sr-only">
              {revision > 0 && `Demo restarted (${revision})`}
            </span>
          </div>
        </div>
      )}
      {overflowing && (
        <p className="text-xs text-neutral-400">Scroll horizontally to see the full preview, or choose Fit.</p>
      )}
      <div
        ref={frame}
        role="region"
        aria-label="Component preview"
        tabIndex={overflowing ? 0 : undefined}
        className="overflow-x-auto overscroll-x-contain rounded-lg border border-neutral-800/60 bg-black/40 p-4 focus-visible:outline-2 focus-visible:outline-orange-400"
      >
        <div
          key={revision}
          style={{ width: custom ?? "100%" }}
          className="relative mx-auto flex min-h-[266px] items-center justify-center-safe rounded-md data-[narrow=true]:outline data-[narrow=true]:outline-offset-4 data-[narrow=true]:outline-dashed data-[narrow=true]:outline-neutral-700"
          data-narrow={width < available}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
