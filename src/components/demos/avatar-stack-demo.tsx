"use client";

import { AvatarStack } from "@/components/ui/avatar-stack";

export function AvatarStackDemo() {
  const names = ["Mira Lee", "Kai Rao", "Ada Wu", "Sam Fox", "Dev Shah"];
  return <AvatarStack members={names.map(name => ({ id: name, name }))} />;
}
