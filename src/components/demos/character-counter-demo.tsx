"use client";

import { useState } from "react";
import { CharacterCounter } from "@/components/ui/character-counter";

export function CharacterCounterDemo() {
  const [bio, setBio] = useState("Building tools for creators.");
  return <CharacterCounter label="Short bio" limit={80} value={bio} onChange={setBio} />;
}
