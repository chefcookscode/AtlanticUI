"use client";

import { Disclosure } from "@/components/ui/disclosure";

export function DisclosureDemo() {
  return (
    <Disclosure title="Build details">
      <dl className="grid grid-cols-2 gap-2">
        <dt>Runtime</dt><dd>Node.js 24</dd>
        <dt>Duration</dt><dd>42 seconds</dd>
      </dl>
    </Disclosure>
  );
}
