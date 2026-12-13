import { Check, AlertTriangle, Clock } from "lucide-react";
import { STATUS_META, TYPE_META } from "@/lib/meta";
import {
  CHECKLIST_ORDER,
  type ChecklistState,
  type ReleaseStatus,
  type ReleaseType,
} from "@/lib/types";
import { readinessPct } from "@/lib/helpers";

export function StatusPill({
  status,
  size = "md",
}: {
  status: ReleaseStatus;
  size?: "sm" | "md";
}) {
  const meta = STATUS_META[status];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border font-mono uppercase tracking-[0.09em] ${
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      }`}
      style={{
        color: meta.color,
        borderColor: `color-mix(in srgb, ${meta.color} 38%, transparent)`,
        background: `color-mix(in srgb, ${meta.color} 12%, transparent)`,
      }}
    >
      <span
        className="size-1.5 rounded-full"
        style={{ background: meta.color }}
        aria-hidden
      />
      {meta.label}
    </span>
  );
}

export function TypeBadge({ type }: { type: ReleaseType }) {
  const meta = TYPE_META[type];
  return (
    <span
      className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.11em] text-paper-dim"
      title={meta.label}
    >
      <span
        className="size-1.5 rounded-full"
        style={{ background: meta.color }}
        aria-hidden
      />
      {meta.label}
    </span>
  );
}

export function Readiness({
  checklist,
  showBar = true,
  compact = false,
}: {
  checklist: ChecklistState;
  showBar?: boolean;
  compact?: boolean;
}) {
  const pct = readinessPct(checklist);
  const full = pct === 100;
  const fillColor = full
    ? "bg-success"
    : pct >= 60
      ? "bg-amber"
      : "bg-paper-dim/75";

  return (
    <div className="flex items-center gap-2">
      {showBar ? (
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Readiness ${pct} percent`}
          className={`grid grid-cols-5 gap-0.5 ${
            compact ? "w-14" : "w-20 sm:w-24"
          }`}
        >
          {CHECKLIST_ORDER.map((key) => (
            <span
              key={key}
              className={`h-1.5 rounded-[1.5px] transition-colors duration-300 ${
                checklist[key] ? fillColor : "bg-surface-3"
              }`}
            />
          ))}
        </div>
      ) : null}
      <span
        className={`mono text-[11px] tabular ${
          full ? "text-success" : "text-paper-dim"
        }`}
      >
        {pct}%
      </span>
    </div>
  );
}

/** Explicit flag for unreleased releases whose date has passed. */
export function OverdueBadge() {
  return (
    <span
      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#eb6e60]/45 bg-[#eb6e60]/15 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.09em] text-[#f5978d]"
      aria-label="Overdue — release date has passed but not yet released"
    >
      <Clock className="size-2.5" aria-hidden />
      Overdue
    </span>
  );
}

export function AttentionDot({ active }: { active: boolean }) {
  if (!active) {
    return (
      <span
        title="On track"
        aria-label="On track"
        className="inline-flex shrink-0 text-success"
      >
        <Check className="size-3.5" aria-hidden />
      </span>
    );
  }
  return (
    <span
      title="Needs attention"
      aria-label="Needs attention"
      className="inline-flex shrink-0 text-amber"
    >
      <AlertTriangle className="size-3.5" aria-hidden />
    </span>
  );
}
