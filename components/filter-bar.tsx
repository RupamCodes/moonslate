"use client";

import { useState, type RefObject } from "react";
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
  viewCounts,
  searchInputRef,
}: {
  filters: Filters;
  onChange: (next: Filters) => void;
  onReset: () => void;
  resultCount: number;
  totalCount: number;
  viewCounts: { all: number; upcoming: number; past: number };
  searchInputRef?: RefObject<HTMLInputElement | null>;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const chipFilterCount = filters.types.length + filters.statuses.length;
  const anyActive = hasFilters(filters);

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

  const showChipsOnMobile = mobileOpen || chipFilterCount > 0;

  return (
    <section
      aria-label="Filter releases"
      className="flex flex-col gap-2.5 rounded-xl border border-hairline-strong bg-surface p-3 sm:p-3.5"
    >
      {/* Row 1: views + search + mobile filter toggle */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-2">
          <Segmented
            ariaLabel="Release views"
            value={filters.view}
            onChange={(v) => onChange({ ...filters, view: v })}
            options={[
              { value: "all", label: "All", count: viewCounts.all },
              {
                value: "upcoming",
                label: "Upcoming",
                count: viewCounts.upcoming,
              },
              { value: "past", label: "Past", count: viewCounts.past },
            ]}
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={showChipsOnMobile}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors sm:hidden ${
              showChipsOnMobile
                ? "border-amber/60 bg-amber/12 text-amber"
                : "border-hairline-strong bg-surface-2 text-paper-dim"
            }`}
          >
            <SlidersHorizontal className="size-3.5" aria-hidden />
            <span>Filters</span>
            {chipFilterCount > 0 ? (
              <span className="rounded-full bg-amber px-1.5 py-0.2 text-[10px] font-semibold text-[#151107] tabular">
                {chipFilterCount}
              </span>
            ) : null}
          </button>
        </div>

        <div className="flex items-center gap-2 sm:w-72">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              ref={searchInputRef}
              type="search"
              role="searchbox"
              aria-label="Search by release title"
              value={filters.query}
              onChange={(e) => onChange({ ...filters, query: e.target.value })}
              placeholder="Search title… ( / )"
              className="h-9 w-full rounded-md border border-hairline-strong bg-surface-2 pl-9 pr-8 text-[13px] text-paper placeholder:text-faint transition-colors focus:border-amber/80 focus:outline-none"
            />
            {filters.query.length > 0 ? (
              <button
                type="button"
                onClick={() => onChange({ ...filters, query: "" })}
                aria-label="Clear search query"
                className="absolute right-1.5 top-1/2 inline-flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-muted hover:bg-surface-3 hover:text-paper"
              >
                <X className="size-3.5" />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Row 2: Type + Status chips (always visible on sm+, collapsible on mobile) */}
      <div
        className={`${
          showChipsOnMobile ? "flex" : "hidden sm:flex"
        } flex-col gap-2 border-t border-hairline pt-2.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between`}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Type
          </span>
          {RELEASE_TYPE_ORDER.map((t) => (
            <Chip
              key={t}
              active={filters.types.includes(t)}
              dotColor={TYPE_META[t].color}
              onClick={() => toggleType(t)}
            >
              {TYPE_META[t].label}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Status
          </span>
          {RELEASE_STATUS_ORDER.map((s) => (
            <Chip
              key={s}
              active={filters.statuses.includes(s)}
              dotColor={STATUS_META[s].color}
              onClick={() => toggleStatus(s)}
            >
              {STATUS_META[s].label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Row 3: Live count & clear action */}
      <div className="flex items-center justify-between border-t border-hairline pt-2">
        <span className="font-mono text-[11px] tabular text-muted">
          {resultCount === totalCount ? (
            <>
              Showing all {resultCount} release{resultCount === 1 ? "" : "s"}
            </>
          ) : (
            <>
              Showing <span className="text-paper">{resultCount}</span> of{" "}
              {totalCount} releases
            </>
          )}
        </span>

        {anyActive ? (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border border-hairline-strong bg-surface-2 px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-paper-dim transition-colors hover:border-amber/50 hover:text-amber"
          >
            <X className="size-3 text-amber" aria-hidden />
            Clear filters
          </button>
        ) : (
          <span className="font-mono text-[10px] text-faint">
            Chronological slate
          </span>
        )}
      </div>
    </section>
  );
}
