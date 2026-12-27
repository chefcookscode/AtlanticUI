"use client";

import { useState } from "react";

export function AvatarStack({ members, limit = 3 }: {
  members: readonly { id: string; name: string }[]; limit?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const cap = Math.max(1, Math.floor(limit));
  const visible = expanded ? members : members.slice(0, cap);
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ul aria-label="Members" className="flex flex-wrap -space-x-2">
        {visible.map(member => (
          <li key={member.id} title={member.name} className="grid size-12 place-items-center rounded-full border-2 border-neutral-950 bg-neutral-800 text-sm font-semibold even:bg-neutral-700">
            <span className="sr-only">{member.name}</span>
            <span aria-hidden="true">{member.name.trim().split(/\s+/).slice(0, 2).map(part => Array.from(part)[0]).join("").toUpperCase()}</span>
          </li>
        ))}
      </ul>
      {members.length > cap && <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
        className="rounded-full border border-neutral-700 px-3 py-2 text-sm">
        {expanded ? "Show fewer" : "+" + (members.length - cap) + " more"}
      </button>}
    </div>
  );
}
