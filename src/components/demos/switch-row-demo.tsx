"use client";

import { useState } from "react";
import { SwitchRow } from "@/components/ui/switch-row";

export function SwitchRowDemo() {
  const [enabled, setEnabled] = useState(true);
  return <SwitchRow label="Weekly digest" description="One summary every Friday."
    checked={enabled} onChange={setEnabled} name="digest" />;
}
