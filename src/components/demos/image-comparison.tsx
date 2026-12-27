"use client";

import Image from "next/image";
import { ArrowLeftRight, ChevronDown, ImagePlus, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ComparisonSlider } from "@/components/ui/comparison-slider";

const formats = ["image/jpeg", "image/png", "image/webp"];
const button = "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-neutral-700 px-3 text-xs font-medium text-neutral-200 hover:bg-neutral-800 aria-pressed:bg-neutral-800 aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-orange-400";

function release(slot: { active: string; pending: string }) {
  if (slot.pending) URL.revokeObjectURL(slot.pending);
  if (slot.active) URL.revokeObjectURL(slot.active);
  slot.pending = "";
  slot.active = "";
}

function useImageSlot() {
  const [photo, setPhoto] = useState<{ src: string; name: string; width: number; height: number } | null>(null);
  const [message, setMessage] = useState("");
  const urls = useRef({ active: "", pending: "" });

  useEffect(() => {
    const slot = urls.current;
    return () => release(slot);
  }, []);

  async function choose(file: File) {
    const slot = urls.current;
    if (slot.pending) URL.revokeObjectURL(slot.pending);
    slot.pending = "";
    if (!formats.includes(file.type) || file.size > 10 * 1024 * 1024) {
      setMessage("Choose a JPG, PNG or WebP up to 10 MB.");
      return;
    }

    const src = URL.createObjectURL(file);
    slot.pending = src;
    setMessage("Opening image…");
    const probe = new window.Image();
    probe.src = src;
    try {
      await probe.decode();
    } catch {
      if (slot.pending !== src) return;
      URL.revokeObjectURL(src);
      slot.pending = "";
      setMessage("Could not read this image. Choose another file.");
      return;
    }

    // A later selection or a reset may have superseded this decode.
    if (slot.pending !== src) return;
    if (slot.active) URL.revokeObjectURL(slot.active);
    slot.active = src;
    slot.pending = "";
    setPhoto({ src, name: file.name, width: probe.naturalWidth, height: probe.naturalHeight });
    setMessage("");
  }

  function reset() {
    release(urls.current);
    setPhoto(null);
    setMessage("");
  }

  return { photo, message, choose, reset };
}

type Samples = { sunrise: ReactNode; midnight: ReactNode };

export function ImageComparison({ sunrise, midnight }: Samples) {
  const [session, setSession] = useState(0);
  const a = useImageSlot();
  const b = useImageSlot();
  const [swapped, setSwapped] = useState(false);
  const [fill, setFill] = useState(false);
  const slots = [
    { id: "A", sample: sunrise, label: "Sunrise", ...a },
    { id: "B", sample: midnight, label: "Midnight", ...b },
  ];
  const [left, right] = swapped ? [slots[1], slots[0]] : slots;

  function reset() {
    a.reset();
    b.reset();
    setSwapped(false);
    setFill(false);
    setSession(session + 1);
  }

  function visual(slot: typeof left) {
    return slot.photo ? (
      <Image unoptimized fill src={slot.photo.src} alt="" className={fill ? "object-cover" : "object-contain"} />
    ) : slot.sample;
  }

  return (
    <div className="@container mx-auto w-full min-w-0 max-w-2xl space-y-3 px-1">
      <ComparisonSlider
        key={session}
        label={a.photo || b.photo ? "Compare selected images" : "Compare the same alpine lake at sunrise and midnight"}
        before={visual(left)}
        after={visual(right)}
        beforeLabel={left.photo ? "Image " + left.id : left.label}
        afterLabel={right.photo ? "Image " + right.id : right.label}
        className="aspect-[4/3] sm:aspect-[2/1]"
      />
      <details className="group rounded-xl border border-neutral-800 bg-neutral-900/50">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-xl p-3 text-sm font-medium text-white hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-orange-400 [&::-webkit-details-marker]:hidden">
          Try your own images
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 motion-safe:transition-transform group-open:rotate-180" />
        </summary>
        <div className="space-y-3 border-t border-neutral-800 p-3">
          <p className="text-xs leading-5 text-neutral-400">
            JPG, PNG or WebP up to 10 MB each. Images stay in this tab.
          </p>
          <div className="grid gap-2 @min-[24rem]:grid-cols-2">
            {slots.map(({ id, label, photo, choose, message }) => (
              <div key={id} className="min-w-0">
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-neutral-700 bg-neutral-950 p-3 hover:border-orange-400 has-focus-visible:outline-2 has-focus-visible:outline-orange-400">
                  <input
                    type="file"
                    accept={formats.join(",")}
                    aria-label={"Choose image " + id}
                    className="sr-only"
                    onChange={(event) => {
                      const file = event.currentTarget.files?.[0];
                      event.currentTarget.value = "";
                      if (file) void choose(file);
                    }}
                  />
                  <ImagePlus aria-hidden="true" className="size-5 shrink-0 text-orange-400" />
                  <span className="min-w-0 text-sm font-medium text-white">
                    Choose image {id}
                    <span aria-live="polite" className="block truncate text-xs font-normal text-neutral-400" title={photo?.name}>
                      {photo?.name ?? label}
                      {photo && <span className="block tabular-nums">{photo.width} × {photo.height} px</span>}
                    </span>
                  </span>
                </label>
                <p role="status" className="mt-1 text-xs text-orange-300 empty:hidden">{message}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {a.photo && b.photo && a.photo.width * b.photo.height !== b.photo.width * a.photo.height && (
              <p role="status" className="w-full text-sm text-orange-300">
                Different aspect ratios. {fill ? "Fill crops the edges." : "Fit preserves each image with empty space around it."}
              </p>
            )}
            {(a.photo || b.photo) && (
              <div role="group" aria-label="Image sizing" className="flex gap-1">
                <button type="button" className={button} aria-pressed={!fill} onClick={() => setFill(false)}>Fit image</button>
                <button type="button" className={button} aria-pressed={fill} onClick={() => setFill(true)}>Fill frame</button>
              </div>
            )}
            <button type="button" className={button} aria-pressed={swapped} onClick={() => setSwapped(!swapped)}>
              <ArrowLeftRight aria-hidden="true" className="size-3.5" /> Swap sides
            </button>
            <button type="button" className={button} onClick={reset}>
              <RotateCcw aria-hidden="true" className="size-3.5" /> Reset
            </button>
          </div>
        </div>
      </details>
    </div>
  );
}
