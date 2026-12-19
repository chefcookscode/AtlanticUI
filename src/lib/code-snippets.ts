export const comparisonSliderCode = `"use client";

import { useState, type ReactNode } from "react";

export interface ComparisonSliderProps {
  before: ReactNode;
  after: ReactNode;
  label: string;
  beforeLabel?: string;
  afterLabel?: string;
  defaultPosition?: number;
  className?: string;
}

export function ComparisonSlider({
  before,
  after,
  label,
  beforeLabel = "Before",
  afterLabel = "After",
  defaultPosition = 50,
  className = "aspect-video",
}: ComparisonSliderProps) {
  const [position, setPosition] = useState(() =>
    Number.isFinite(defaultPosition) ? Math.max(0, Math.min(100, Math.round(defaultPosition))) : 50
  );
  const badge = "hidden max-w-[calc(100%-1rem)] truncate rounded-full bg-neutral-950/85 px-2 py-1 text-xs font-semibold text-white @min-[5rem]:block";

  return (
    <div className={\`relative isolate w-full rounded-xl has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-orange-400 \${className}\`}>
      <div inert className="absolute inset-0 overflow-hidden rounded-xl bg-neutral-900 select-none">
        <div className="absolute inset-0" style={{ clipPath: \`inset(0 0 0 \${position}%)\` }}>
          {after}
          <div className="@container absolute right-0 bottom-2 flex justify-end" dir="ltr" style={{ width: \`\${100 - position}%\` }}>
            <span className={\`\${badge} mr-2\`} dir="auto">{afterLabel}</span>
          </div>
        </div>
        <div className="absolute inset-0" style={{ clipPath: \`inset(0 \${100 - position}% 0 0)\` }}>
          {before}
          <div className="@container absolute bottom-2 left-0 flex" dir="ltr" style={{ width: \`\${position}%\` }}>
            <span className={\`\${badge} ml-2\`} dir="auto">{beforeLabel}</span>
          </div>
        </div>
      </div>
      <input
        type="range"
        dir="ltr"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
        aria-label={label}
        aria-valuetext={\`\${beforeLabel} \${position}%, \${afterLabel} \${100 - position}%\`}
        className="absolute inset-0 m-0 size-full cursor-ew-resize touch-pan-y appearance-none opacity-0 [&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-px [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:w-px"
      />
      <div
        aria-hidden="true"
        style={{ left: \`\${position}%\` }}
        className="pointer-events-none absolute inset-y-0 flex w-0.5 -translate-x-1/2 items-center justify-center bg-white shadow-[0_0_4px_#0008]"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-white bg-neutral-950 text-white shadow-lg">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m8 8-4 4 4 4m8-8 4 4-4 4" />
          </svg>
        </span>
      </div>
    </div>
  );
}`;

export const spotlightCode = `"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const Spotlight = ({
  children,
  className = "",
  fill = "rgba(255, 255, 255, 0.15)",
}: {
  children?: React.ReactNode;
  className?: string;
  fill?: string;
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-8 transition-colors duration-300",
        className
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: \`radial-gradient(600px circle at \${position.x}px \${position.y}px, \${fill}, transparent 40%)\`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};`;

export const tagInputCode = `"use client";

import { useId, useRef, useState } from "react";

interface TagInputProps {
  label: string;
  value: readonly string[];
  onChange: (tags: string[]) => void;
  maxTags?: number;
  name?: string;
}

export function TagInput({ label, value, onChange, maxTags, name }: TagInputProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("");

  function add(text: string) {
    const next = [...value];
    const pending: string[] = [];
    let duplicate = false;
    for (const part of text.split(",")) {
      const tag = part.trim();
      if (!tag) continue;
      if (next.some((item) => item.toLowerCase() === tag.toLowerCase())) {
        duplicate = true;
      } else if (maxTags !== undefined && next.length >= maxTags) {
        pending.push(tag);
      } else {
        next.push(tag);
      }
    }
    if (next.length > value.length) onChange(next);
    setDraft(pending.join(", "));
    if (pending.length) setMessage("Tag limit reached. Remove a tag to add more.");
    else if (duplicate) setMessage("Duplicate tags skipped.");
    else setMessage(next.length > value.length ? "Added " + next.slice(value.length).join(", ") + "." : "");
    input.current?.focus();
  }

  function remove(index: number) {
    onChange(value.filter((_, i) => i !== index));
    setMessage("Removed " + value[index] + ".");
    input.current?.focus();
  }

  return (
    <div className="min-w-0 space-y-2 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="font-medium text-white">{label}</label>
        {maxTags !== undefined && <span className="text-xs text-neutral-400">{value.length} / {maxTags}</span>}
      </div>
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-950 p-2 focus-within:border-orange-400">
        {value.map((tag, i) => (
          <span key={tag} className="inline-flex min-w-0 max-w-full items-center rounded-lg border border-neutral-700 bg-neutral-800 pl-2 text-neutral-100">
            {name && <input type="hidden" name={name} value={tag} />}
            <span className="min-w-0 [overflow-wrap:anywhere]">{tag}</span>
            <button
              type="button"
              aria-label={"Remove " + tag}
              onClick={() => remove(i)}
              className="size-8 shrink-0 rounded-lg text-lg text-neutral-300 hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400"
            >
              ×
            </button>
          </span>
        ))}
        <input
          ref={input}
          id={id}
          aria-describedby={id + "-hint"}
          value={draft}
          placeholder="Add a tag…"
          className="min-w-0 flex-[1_1_6rem] bg-transparent px-1 py-1 text-base text-white outline-none placeholder:text-neutral-400"
          onChange={(event) => {
            setDraft(event.target.value);
            setMessage("");
          }}
          onPaste={(event) => {
            const text = event.clipboardData.getData("text");
            if (!text.includes(",")) return;
            event.preventDefault();
            const { selectionStart, selectionEnd } = event.currentTarget;
            add(draft.slice(0, selectionStart ?? 0) + text + draft.slice(selectionEnd ?? draft.length));
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault();
              add(draft);
            } else if (event.key === "Backspace" && !draft && value.length && !event.repeat) {
              event.preventDefault();
              remove(value.length - 1);
            }
          }}
        />
        <button
          type="button"
          disabled={!draft.trim()}
          onClick={() => add(draft)}
          className="rounded-lg bg-white px-3 py-2 font-medium text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 disabled:opacity-40"
        >
          Add
        </button>
      </div>
      <p id={id + "-hint"} className="text-xs text-neutral-400">Separate tags with Enter or a comma.</p>
      <p role="status" className="min-h-4 text-xs text-orange-300 [overflow-wrap:anywhere]">{message}</p>
    </div>
  );
}`;

export const bentoGridCode = `"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "row-span-1 rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none p-4 dark:bg-black dark:border-white/[0.2] bg-white border border-transparent justify-between flex flex-col space-y-4",
        className
      )}
    >
      {header}
      <div className="group-hover/bento:translate-x-2 transition duration-200">
        {icon}
        <div className="font-sans font-bold text-neutral-600 dark:text-neutral-200 mb-2 mt-2">
          {title}
        </div>
        <div className="font-sans font-normal text-neutral-600 text-xs dark:text-neutral-400">
          {description}
        </div>
      </div>
    </motion.div>
  );
};`;

export const segmentedControlCode = `"use client";

import { useId } from "react";

export interface SegmentedControlProps<T extends string> {
  label: string;
  name?: string;
  options: readonly { label: string; value: T; disabled?: boolean }[];
  value: T;
  onValueChange: (value: T) => void;
  disabled?: boolean;
}

export function SegmentedControl<T extends string>({
  label,
  name,
  options,
  value,
  onValueChange,
  disabled,
}: SegmentedControlProps<T>) {
  const groupId = useId();
  const selected = options.findIndex((option) => option.value === value);
  if (!options.length) return null;

  return (
    <fieldset disabled={disabled} className="min-w-0 rounded-xl border border-neutral-800 bg-neutral-950 p-1">
      <legend className="sr-only">{label}</legend>
      <div className="relative grid auto-cols-fr grid-flow-col">
        {selected >= 0 && (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 rounded-lg bg-neutral-800 shadow-sm motion-safe:transition-[inset-inline-start] motion-safe:duration-200"
            style={{
              width: \`\${100 / options.length}%\`,
              insetInlineStart: \`\${(selected * 100) / options.length}%\`,
            }}
          />
        )}
        {options.map((option) => (
          <label key={option.value} className="@container relative min-w-0">
            <input
              type="radio"
              name={name ?? groupId}
              value={option.value}
              checked={option.value === value}
              disabled={option.disabled}
              onChange={() => onValueChange(option.value)}
              className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
            <span className="flex h-full min-h-9 items-center justify-center rounded-lg px-0.5 py-1 text-center text-xs font-medium wrap-anywhere @min-[4rem]:px-2 @min-[4rem]:text-sm text-neutral-400 peer-checked:text-white peer-hover:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-orange-400 peer-disabled:opacity-50 forced-colors:peer-checked:underline">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}`;

export const stackedGalleryCode = `"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface GalleryItem {
  id: number | string;
  title: string;
  image: string;
}

export const StackedCardGallery = ({
  items,
  title = "In the Spotlight",
  subtitle = "MEDIA",
  description = "Glimpses from our events, workshops, mentorship sessions, and startup milestones.",
  buttonText = "GET IN TOUCH",
}: {
  items: GalleryItem[];
  title?: string;
  subtitle?: string;
  description?: string;
  buttonText?: string;
}) => {
  const [cards, setCards] = useState(items);
  const [activeId, setActiveId] = useState<number | string>(items[0]?.id);

  const handleCardClick = (id: number | string) => {
    setActiveId(id);
    setCards((prev) => {
      const index = prev.findIndex((c) => c.id === id);
      if (index === -1) return prev;
      const copy = [...prev];
      const [selected] = copy.splice(index, 1);
      copy.push(selected);
      return copy;
    });
  };

  return (
    <div className="w-full bg-black text-white p-8 md:p-12 rounded-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div className="space-y-6">
          {subtitle && (
            <div className="flex items-center space-x-2 text-xs tracking-widest text-orange-500 uppercase font-mono">
              <span className="w-4 h-[1px] bg-orange-500 inline-block" />
              <span>{subtitle}</span>
            </div>
          )}
          <h2 className="text-4xl md:text-5xl font-serif font-bold">
            {title.split(" ")[0]} <span className="italic font-normal text-orange-500">{title.split(" ").slice(1).join(" ")}</span>
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed max-w-lg">{description}</p>
          {buttonText && (
            <button className="bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs px-6 py-3 rounded-md uppercase">
              {buttonText}
            </button>
          )}
        </div>
        <div className="relative h-80 w-full flex items-center justify-center">
          <div className="relative w-64 h-80">
            {cards.map((card, index) => (
              <motion.div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                animate={{
                  rotate: (index - (cards.length - 1)) * -6,
                  x: (index - (cards.length - 1)) * -12,
                  zIndex: index,
                }}
                className="absolute inset-0 cursor-pointer rounded-2xl overflow-hidden border-2 border-white/10"
              >
                <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};`;


export const expandableNavbarCode = `"use client";

import React, { useId, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface NavMenuItem {
  title: string;
  subtitle?: string;
  href: string;
  icon?: string;
}

export interface NavSocialLink {
  label: string;
  href: string;
}

export const ExpandableNavbar = ({
  brandLogo = <span className="text-xl font-bold italic">AtlanticUI</span>,
  menuItems,
  socialLinks = [],
  className,
}: {
  brandLogo?: React.ReactNode;
  menuItems: NavMenuItem[];
  socialLinks?: NavSocialLink[];
  className?: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  return (
    <motion.nav
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          event.stopPropagation();
          setIsOpen(false);
          toggleRef.current?.focus();
        }
      }}
      layout
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-neutral-200/90 dark:bg-neutral-900/90 p-3 backdrop-blur-md border border-black/5 dark:border-white/10 text-neutral-900 dark:text-neutral-100 shadow-xl",
        isOpen ? "w-full max-w-md" : "w-auto max-w-fit",
        className
      )}
    >
      <motion.div layout="position" className="flex items-center justify-between gap-6 px-2">
        <div>{brandLogo}</div>
        {!isOpen && (
          <div className="hidden sm:flex items-center space-x-4 text-xs font-medium">
            {menuItems.map((item, idx) => (
              <a key={idx} href={item.href}>{item.title}</a>
            ))}
          </div>
        )}
        <button
          ref={toggleRef}
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls={isOpen ? panelId : undefined}
          onClick={() => setIsOpen((open) => !open)}
          className="flex items-center space-x-1 rounded-lg bg-neutral-300 dark:bg-neutral-800 px-3 py-1.5 text-xs font-semibold"
        >
          <span>{isOpen ? "Close" : ""}</span>
          <span aria-hidden="true">:</span>
        </button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 space-y-2 pt-2 border-t border-black/5 dark:border-white/10"
          >
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="flex items-center justify-between rounded-xl p-2.5 hover:bg-black/5 dark:hover:bg-white/5"
              >
                <div className="flex items-center space-x-3">
                  {item.icon && <img src={item.icon} alt={item.title} className="h-10 w-10 rounded-xl object-cover" />}
                  <span className="font-medium text-sm">{item.title}</span>
                </div>
                {hoveredIndex === index && (
                  <span className="text-xs text-neutral-500 font-mono">{item.subtitle || "Explore"}</span>
                )}
              </a>
            ))}
            {socialLinks.length > 0 && (
              <div className="pt-3 px-2 flex flex-col space-y-1 border-t border-black/5 dark:border-white/10">
                {socialLinks.map((s, idx) => (
                  <a key={idx} href={s.href} className="text-xs font-mono text-neutral-500">{s.label}</a>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};`;


export const morphingDropdownCode = `"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface DropdownSection {
  id: string;
  label: string;
  content: React.ReactNode;
}

export function MorphingDropdownNav({
  brandLogo = <span className="text-lg font-bold text-white">Atlantic</span>,
  sections,
  actions,
  className,
}: {
  brandLogo?: React.ReactNode;
  sections: DropdownSection[];
  actions?: React.ReactNode;
  className?: string;
}) {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [prevIndex, setPrevIndex] = useState<number | null>(null);

  const activeSection = sections.find((s) => s.id === activeTab);

  const handleTabHover = (id: string) => {
    const currentIndex = sections.findIndex((s) => s.id === id);
    if (prevIndex !== null && currentIndex !== prevIndex) {
      setDirection(currentIndex > prevIndex ? "right" : "left");
    }
    setPrevIndex(currentIndex);
    setActiveTab(id);
  };

  return (
    <nav
      onMouseLeave={() => {
        setActiveTab(null);
        setPrevIndex(null);
      }}
      className={cn(
        "relative z-50 flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-950/80 px-6 py-3 text-white backdrop-blur-md shadow-xl",
        className
      )}
    >
      <div className="flex items-center space-x-2">{brandLogo}</div>

      <div className="flex items-center space-x-1">
        {sections.map((section) => (
          <button
            key={section.id}
            onMouseEnter={() => handleTabHover(section.id)}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
              activeTab === section.id
                ? "text-white bg-neutral-900"
                : "text-neutral-400 hover:text-neutral-200"
            )}
          >
            {section.label}
          </button>
        ))}
      </div>

      <div className="flex items-center space-x-3">{actions}</div>

      <AnimatePresence>
        {activeSection && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
          >
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/95 p-6 shadow-2xl backdrop-blur-xl text-neutral-200"
            >
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: direction === "right" ? 15 : -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction === "right" ? -15 : 15 }}
                transition={{ duration: 0.18 }}
              >
                {activeSection.content}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}`;


export const faqAccordionCode = `import type { ReactNode } from "react";

export interface FaqItem {
  id: string;
  question: string;
  answer: ReactNode;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="w-full divide-y divide-neutral-800 rounded-xl border border-neutral-800 bg-neutral-950 px-5">
      {items.map((item) => (
        <details key={item.id} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded py-4 font-semibold text-white focus-visible:outline-2 focus-visible:outline-orange-400 [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden="true" className="text-xl text-orange-400 motion-safe:transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="pb-5 leading-relaxed text-neutral-300">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}`;
