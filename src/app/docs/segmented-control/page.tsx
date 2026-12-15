import { SegmentedControlDemo } from "@/components/demos/segmented-control-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { segmentedControlCode } from "@/lib/code-snippets";

export const metadata = { title: "Segmented Control | AtlanticUI" };

const example = `"use client";

import { useState } from "react";
import { SegmentedControl } from "./segmented-control";

export function ViewPicker() {
  const [view, setView] = useState("list");

  return (
    <SegmentedControl
      label="View"
      name="view"
      options={[
        { label: "List", value: "list" },
        { label: "Grid", value: "grid" },
        { label: "Map", value: "map", disabled: true },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`;

export default function SegmentedControlPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Segmented Control</h1>
      <p className="mt-3 text-neutral-400">
        Choose one of a few related options. Try switching the reporting period below,
        or Tab to the selected option and use the arrow keys.
      </p>
      <ComponentPreview code={segmentedControlCode}>
        <SegmentedControlDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="mt-2 text-neutral-300">
        Save the source as <code>segmented-control.tsx</code> alongside your React component.
        It uses Tailwind CSS and native radio buttons. Give each option a unique string value
        and keep the selection in the parent.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-200">
        <code>{example}</code>
      </pre>
      <p className="mt-4 text-neutral-300">
        The <code>label</code> names the group for screen readers. Supply a unique <code>name</code> to
        submit the selected value with a form. Otherwise each control gets its own generated name.
        Set <code>disabled</code> on one option or the whole control.
      </p>
    </article>
  );
}
