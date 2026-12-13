"use client";

import { CalendarClock, CircleCheck, AlertTriangle, CheckCircle2 } from "lucide-react";
import type { Metrics } from "@/lib/helpers";

const ITEMS: {
  key: keyof Metrics;
  label: string;
  icon: typeof CalendarClock;
  color: string;
}[] = [
  { key: "upcoming", label: "Upcoming", icon: CalendarClock, color: "var(--color-amber)" },
  { key: "ready", label: "Ready", icon: CircleCheck, color: "#C6A15B" },
  { key: "attention", label: "Needs attention", icon: AlertTriangle, color: "#D97A4C" },
  { key: "released", label: "Released", icon: CheckCircle2, color: "#86B073" },
];

export function Metrics({ metrics }: { metrics: Metrics }) {
  return (
    <section
      aria-label="Overview metrics"
      className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hairline-strong bg-hairline-strong sm:grid-cols-4"
    >
      {ITEMS.map(({ key, label, icon: Icon, color }) => (
        <div
          key={key}
          className="flex flex-col gap-1.5 bg-surface px-3.5 py-2.5 sm:gap-2 sm:px-4 sm:py-3"
        >
          <div className="flex items-center gap-2">
            <span
              className="flex size-5 items-center justify-center rounded-md sm:size-6"
              style={{
                background: `color-mix(in srgb, ${color} 14%, transparent)`,
                color,
              }}
            >
              <Icon className="size-3" />
            </span>
            <span className="text-[10px] text-muted">{label}</span>
          </div>
          <div className="mono text-[20px] font-semibold leading-none tabular text-paper sm:text-[26px]">
            {metrics[key]}
          </div>
        </div>
      ))}
    </section>
  );
}