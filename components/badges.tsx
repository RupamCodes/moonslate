import { Check, AlertTriangle, type LucideIcon } from "lucide-react";
import { STATUS_META, TYPE_META } from "@/lib/meta";
import type { ChecklistState, ReleaseStatus, ReleaseType } from "@/lib/types";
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
      className={`inline-flex items-center gap-1.5 rounded-full border font-mono uppercase tracking-[0.12em] ${
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      }`}
      style={{
        color: meta.color,
        borderColor: `color-mix(in srgb, ${meta.color} 40%, transparent)`,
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
      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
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
}: {
  checklist: ChecklistState;
  showBar?: boolean;
}) {
  const pct = readinessPct(checklist);
  const full = pct === 100;
  return (
    <div className="flex items-center gap-2.5">
      {showBar && (
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Readiness ${pct} percent`}
          className="h-1.5 w-20 overflow-hidden rounded-full bg-surface-3 sm:w-24"
        >
          <div
            className={`h-full rounded-full transition-[width] duration-500 ease-out ${
              full ? "bg-[#86B073]" : pct >= 60 ? "bg-amber" : "bg-paper-dim"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      )}
      <span className="mono text-[11px] tabular text-paper-dim">
        {pct}%
      </span>
    </div>
  );
}

/** Explicit flag for unreleased releases whose date has passed. */
export function OverdueBadge() {
  return (
    <span
      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D97A4C]/40 bg-[#D97A4C]/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#D97A4C]"
      aria-label="Overdue — release date has passed but not yet released"
    >
      <span className="size-1.5 rounded-full bg-[#D97A4C]" aria-hidden />
      Overdue
    </span>
  );
}

export function AttentionDot({
  active,
  icon: Icon = AlertTriangle,
}: {
  active: boolean;
  icon?: LucideIcon;
}) {
  if (!active) {
    return (
      <Check className="size-3.5 text-[#86B073]" aria-label="On track" />
    );
  }
  return (
    <span title="Needs attention" aria-label="Needs attention">
      <Icon className="size-3.5 text-amber" />
    </span>
  );
}
