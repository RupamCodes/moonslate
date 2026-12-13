"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  RELEASE_TYPE_ORDER,
  RELEASE_STATUS_ORDER,
  type ReleaseStatus,
  type ReleaseType,
} from "@/lib/types";
import { STATUS_META, TYPE_META } from "@/lib/meta";
import { Chip, Segmented } from "./primitives";

export type View = "all" | "upcoming" | "past";

export interface Filters {
  view: View;
  query: string;
  types: ReleaseType[];
  statuses: ReleaseStatus[];
}

export function hasFilters(f: Filters): boolean {
  return (
    f.query.trim().length > 0 ||
    f.types.length > 0 ||
    f.statuses.length > 0 ||
    f.view !== "all"
  );
}

export function FilterBar({
  filters,
  onChange,
  onReset,
  resultCount,
  totalCount,
}: {
  filters: Filters;
  onChange: (next: Filters) => void;
  onReset: () => void;
  resultCount: number;
  totalCount: number;
}) {
  const active =
    filters.query.trim().length > 0 ||
    filters.types.length > 0 ||
    filters.statuses.length > 0;

  function toggleType(t: ReleaseType) {
    const has = filters.types.includes(t);
    onChange({
      ...filters,
      types: has
        ? filters.types.filter((x) => x !== t)
        : [...filters.types, t],
    });
  }

  function toggleStatus(s: ReleaseStatus) {
    const has = filters.statuses.includes(s);
    onChange({
      ...filters,
      statuses: has
        ? filters.statuses.filter((x) => x !== s)
        : [...filters.statuses, s],
    });
  }

  return (
    <section
      aria-label="Filter releases"
      className="flex flex-col gap-2.5 rounded-lg border border-hairline-strong bg-surface p-3.5"
    >
      {/* Row 1: view + search */}
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <Segmented
            ariaLabel="Release views"
            value={filters.view}
            onChange={(v) => onChange({ ...filters, view: v })}
            options={[
              { value: "all", label: "All" },
              { value: "upcoming", label: "Upcoming" },
              { value: "past", label: "Past" },
            ]}
          />
        </div>
        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            role="searchbox"
            aria-label="Search by release title"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="Search title…"
            className="h-10 w-full rounded-md border border-hairline-strong bg-surface-2 pl-8.5 pr-3 text-[13px] text-paper placeholder:text-faint focus:border-amber/70 focus:outline-none"
          />
        </div>
      </div>

      {/* Row 2: type + status chips */}
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 w-10 shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            Type
          </span>
          {RELEASE_TYPE_ORDER.map((t) => (
            <Chip
              key={t}
              active={filters.types.includes(t)}
              onClick={() => toggleType(t)}
            >
              {TYPE_META[t].label}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 w-10 shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            Status
          </span>
          {RELEASE_STATUS_ORDER.map((s) => (
            <Chip
              key={s}
              active={filters.statuses.includes(s)}
              onClick={() => toggleStatus(s)}
            >
              {STATUS_META[s].label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Row 3: result count + reset */}
      <div className="flex min-h-[36px] items-center justify-between border-t border-hairline-strong pt-2.5">
        <span className="font-mono text-[10px] tabular text-muted">
          {resultCount === totalCount ? (
            <>{resultCount} release{resultCount === 1 ? "" : "s"}</>
          ) : (
            <>
              {resultCount} of {totalCount}
            </>
          )}
        </span>
        {active ? (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-paper-dim transition-colors hover:bg-surface-2 hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber"
          >
            <SlidersHorizontal className="size-3.5" />
            Clear
            <X className="size-3.5 text-amber" />
          </button>
        ) : (
          <span className="font-mono text-[10px] text-faint">No filters</span>
        )}
      </div>
    </section>
  );
}