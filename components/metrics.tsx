"use client";

import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  CircleCheck,
} from "lucide-react";
import type { Metrics } from "@/lib/helpers";
import { STATUS_META } from "@/lib/meta";
import { RELEASE_STATUS_ORDER, type ReleaseStatus } from "@/lib/types";
import type { Filters } from "./filter-bar";

export function Metrics({
  metrics,
  filters,
  onToggleView,
  onToggleSingleStatus,
  onInspectOverdue,
}: {
  metrics: Metrics;
  filters: Filters;
  onToggleView: (view: Filters["view"]) => void;
  onToggleSingleStatus: (status: ReleaseStatus) => void;
  onInspectOverdue?: () => void;
}) {
  const upcomingActive = filters.view === "upcoming";
  const readyActive =
    filters.statuses.length === 1 && filters.statuses[0] === "ready";
  const releasedActive =
    filters.statuses.length === 1 && filters.statuses[0] === "released";
  const total = Math.max(metrics.total, 1);

  return (
    <section
      aria-label="Studio pipeline telemetry"
      className="flex flex-col justify-between gap-2.5 rounded-xl border border-hairline-strong bg-surface p-3 sm:gap-3 sm:p-4"
    >
      {/* 2x2 interactive KPI grid */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onToggleView(upcomingActive ? "all" : "upcoming")}
          aria-pressed={upcomingActive}
          className={`flex cursor-pointer flex-col justify-between gap-1 rounded-lg border px-3 py-2 text-left transition-colors sm:py-2.5 ${
            upcomingActive
              ? "border-amber/60 bg-amber/10"
              : "border-hairline bg-ink/50 hover:border-hairline-strong hover:bg-surface-2"
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-medium text-muted">
              Upcoming
            </span>
            <CalendarClock className="size-3.5 text-amber" aria-hidden />
          </div>
          <div className="flex items-baseline justify-between gap-1">
            <span className="mono text-[22px] font-semibold leading-none tabular text-paper">
              {metrics.upcoming}
            </span>
            <span className="font-mono text-[10px] text-faint">
              {upcomingActive ? "Filtered" : "Date >= today"}
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onToggleSingleStatus("ready")}
          aria-pressed={readyActive}
          className={`flex cursor-pointer flex-col justify-between gap-1 rounded-lg border px-3 py-2 text-left transition-colors sm:py-2.5 ${
            readyActive
              ? "border-amber/60 bg-amber/10"
              : "border-hairline bg-ink/50 hover:border-hairline-strong hover:bg-surface-2"
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-medium text-muted">Ready</span>
            <CircleCheck className="size-3.5 text-[#D8B268]" aria-hidden />
          </div>
          <div className="flex items-baseline justify-between gap-1">
            <span className="mono text-[22px] font-semibold leading-none tabular text-paper">
              {metrics.ready}
            </span>
            <span className="font-mono text-[10px] text-faint">
              {readyActive ? "Filtered" : "Ready to ship"}
            </span>
          </div>
        </button>

        <div
          className={`flex flex-col justify-between gap-1 rounded-lg border px-3 py-2 sm:py-2.5 ${
            metrics.overdue > 0
              ? "border-[#eb6e60]/35 bg-[#eb6e60]/8"
              : "border-hairline bg-ink/50"
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-medium text-muted">
              Attention
            </span>
            <AlertTriangle
              className={`size-3.5 ${
                metrics.overdue > 0 ? "text-[#eb6e60]" : "text-amber"
              }`}
              aria-hidden
            />
          </div>
          <div className="flex items-baseline justify-between gap-1">
            <span className="mono text-[22px] font-semibold leading-none tabular text-paper">
              {metrics.attention}
            </span>
            {metrics.overdue > 0 && onInspectOverdue ? (
              <button
                type="button"
                onClick={onInspectOverdue}
                className="cursor-pointer font-mono text-[10px] font-medium text-[#f5978d] underline decoration-[#f5978d]/45 underline-offset-2 hover:text-white"
              >
                {metrics.overdue} overdue
              </button>
            ) : (
              <span className="font-mono text-[10px] tabular text-faint">
                {metrics.missingDeliverables} missing
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleSingleStatus("released")}
          aria-pressed={releasedActive}
          className={`flex cursor-pointer flex-col justify-between gap-1 rounded-lg border px-3 py-2 text-left transition-colors sm:py-2.5 ${
            releasedActive
              ? "border-success/60 bg-success/10"
              : "border-hairline bg-ink/50 hover:border-hairline-strong hover:bg-surface-2"
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-medium text-muted">
              Released
            </span>
            <CheckCircle2 className="size-3.5 text-success" aria-hidden />
          </div>
          <div className="flex items-baseline justify-between gap-1">
            <span className="mono text-[22px] font-semibold leading-none tabular text-paper">
              {metrics.released}
            </span>
            <span className="font-mono text-[10px] text-faint">
              {releasedActive ? "Filtered" : "Shipped"}
            </span>
          </div>
        </button>
      </div>

      {/* Studio release pipeline distribution */}
      <div className="flex flex-col gap-2 rounded-lg border border-hairline bg-ink/50 px-3 py-2.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Release pipeline
          </span>
          <span className="font-mono text-[10px] tabular text-faint">
            {metrics.missingDeliverables} open deliverables
          </span>
        </div>

        <div
          className="flex h-2 w-full overflow-hidden rounded-full bg-surface-3"
          aria-hidden
        >
          {RELEASE_STATUS_ORDER.map((status) => {
            const count = metrics.byStatus[status];
            if (count === 0) return null;
            return (
              <div
                key={status}
                style={{
                  width: `${(count / total) * 100}%`,
                  backgroundColor: STATUS_META[status].color,
                }}
                title={`${STATUS_META[status].label}: ${count}`}
                className="h-full border-r border-ink last:border-r-0 transition-[width] duration-300"
              />
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          {RELEASE_STATUS_ORDER.map((status) => {
            const active =
              filters.statuses.length === 1 && filters.statuses[0] === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => onToggleSingleStatus(status)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded px-1 py-0.5 font-mono text-[10px] transition-colors ${
                  active
                    ? "bg-surface-3 text-paper"
                    : "text-muted hover:text-paper"
                }`}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: STATUS_META[status].color }}
                  aria-hidden
                />
                <span className="tabular">{metrics.byStatus[status]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
