"use client";

import React from "react";
import { StackedCardGallery } from "@/components/ui/stacked-card-gallery";

const mediaItems = [
  {
    id: 1,
    title: "Student Startup Award 2025",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60",
  },
  {
    title: "National Electronics Workshop",
    id: 2,
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 3,
    title: "AI & Innovation Lab Session",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 4,
    title: "Hardware Prototype Testing",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=60",
  },
];

export function StackedGalleryDemo() {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const title = React.useId();
  return (
    <>
    <StackedCardGallery
      items={mediaItems}
      title="In the Spotlight"
      subtitle="MEDIA"
      description="Glimpses from our events, workshops, mentorship sessions, and startup milestones. Hover over to know more."
      buttonText="VIEW ALL PHOTOS"
      onButtonClick={() => dialog.current?.showModal()}
    />
    <dialog ref={dialog} aria-labelledby={title} className="m-auto max-w-full rounded-2xl border border-neutral-700 bg-neutral-950 p-5 text-white backdrop:bg-black/60">
      <h2 id={title} className="text-xl font-semibold">Event photos</h2>
      <ul className="my-4 space-y-3">
        {mediaItems.map(item => (
          <li key={item.id}>
            <a className="underline underline-offset-4" href={item.image} target="_blank" rel="noreferrer">
              {item.title} ↗
            </a>
          </li>
        ))}
      </ul>
      <form method="dialog"><button className="rounded-lg border border-neutral-700 px-4 py-2">Close</button></form>
    </dialog>
    </>
  );
}