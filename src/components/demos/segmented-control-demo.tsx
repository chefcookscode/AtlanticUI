"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";

const periods = [
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
  { label: "Year", value: "year" },
] as const;

type Period = (typeof periods)[number]["value"];

const series = {
  week: { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], counts: [16, 21, 12, 29, 18, 24, 8] },
  month: { labels: ["W1", "W2", "W3", "W4"], counts: [84, 114, 96, 128] },
  year: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    counts: [286, 422, 355, 467, 392, 513, 325, 308, 398, 482, 568, 413],
  },
};

export function SegmentedControlDemo() {
  const [period, setPeriod] = useState<Period>("week");
  const { labels, counts } = series[period];
  const total = counts.reduce((sum, count) => sum + count, 0);
  const peak = Math.max(...counts);

  return (
    <div className="@container mx-auto w-full min-w-0 max-w-xl rounded-2xl border border-neutral-800 bg-neutral-900/50 p-3 sm:p-5">
      <div className="flex flex-col gap-4 @min-[26rem]:flex-row @min-[26rem]:items-center @min-[26rem]:justify-between">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-neutral-400">Deployments</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight text-white tabular-nums">{total.toLocaleString("en-US")}</p>
        </div>
        <div className="@min-[26rem]:w-60">
          <SegmentedControl
            label="Deployment period"
            options={periods}
            value={period}
            onValueChange={setPeriod}
          />
        </div>
      </div>
      <ul aria-label="Deployments by period" className="mt-6 flex gap-1 @min-[24rem]:gap-3">
        {counts.map((count, index) => (
          <li key={labels[index]} className="group min-w-0 flex-1 text-center">
            <span className="sr-only">{labels[index]}, {count} deployments</span>
            <div aria-hidden="true" className="relative flex h-32 items-end rounded-t-md bg-neutral-800/35">
              <div
                className={`w-full rounded-t-md ${count === peak ? "bg-linear-to-t from-orange-400/60 to-orange-300" : "bg-neutral-600 group-hover:bg-neutral-400"}`}
                style={{ height: `${(count / peak) * 100}%` }}
              />
              <span className="pointer-events-none absolute bottom-2 left-1/2 hidden w-fit -translate-x-1/2 rounded bg-neutral-950 px-1 text-xs text-white group-hover:block">
                {count}
              </span>
            </div>
            <span aria-hidden="true" className="mt-2 block text-xs text-neutral-400">
              <span className="@min-[24rem]:hidden">{period === "month" ? labels[index] : labels[index][0]}</span>
              <span className="hidden @min-[24rem]:inline">{labels[index]}</span>
            </span>
          </li>
        ))}
      </ul>
      <details className="mt-4 rounded-lg border border-neutral-800 p-3 text-sm">
        <summary className="cursor-pointer">View deployment data</summary>
        <table className="mt-3 w-full text-left tabular-nums">
          <caption className="sr-only">Deployments by {period}</caption>
          <thead><tr><th scope="col">Period</th><th scope="col" className="text-right">Deployments</th></tr></thead>
          <tbody>{labels.map((label, i) => (
            <tr key={label} className="border-t border-neutral-800">
              <th scope="row" className="py-1 font-normal">{label}</th>
              <td className="text-right">{counts[i]}</td>
            </tr>
          ))}</tbody>
          <tfoot><tr><th scope="row">Total</th><td className="text-right">{total}</td></tr></tfoot>
        </table>
      </details>
      <p className="mt-4 text-xs text-neutral-400">
        Peak <strong className="font-medium text-orange-300">{labels[counts.indexOf(peak)]} · {peak}</strong>
      </p>
    </div>
  );
}
