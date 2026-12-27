"use client";

import { useState } from "react";
import { QuantityStepper } from "@/components/ui/quantity-stepper";

export function QuantityStepperDemo() {
  const [seats, setSeats] = useState(3);
  return <QuantityStepper label="Team seats" min={1} max={8} name="seats" value={seats} onChange={setSeats} />;
}
