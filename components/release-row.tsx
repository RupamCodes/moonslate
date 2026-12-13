"use client";

import { ChevronRight, Pencil } from "lucide-react";
import { CoverArt } from "./cover-art";
import {
  StatusPill,
  TypeBadge,
  Readiness,
  AttentionDot,
  OverdueBadge,
} from "./badges";
import {
  formatDate,
  formatShortDate,
  relativeLabel,
  needsAttention,
  isOverdue,
  missingDeliverableSummary,
  slateCode,
} from "@/lib/helpers";
import type { Release } from "@/lib/types";
import { IconButton } from "./primitives";

const DESKTOP_COLS =
  "sm:grid-cols-[52px_minmax(0,1.8fr)_110px_118px_122px] lg:grid-cols-[56px_minmax(0,1.6fr)_132px_138px_132px]";

export function ReleaseListHeader() {
  return (
    <div
      aria-hidden
      className="hidden items-center gap-x-3 border-b border-hairline px-3 pb-2 sm:grid sm:grid-cols-[52px_minmax(0,1.8fr)_110px_118px_122px_52px] lg:gap-x-4 lg:grid-cols-[56px_minmax(0,1.6fr)_132px_138px_132px_68px]"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        Art
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        Release
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        Premiere
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        Readiness
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        Status
      </span>
      <span className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        Edit
      </span>
    </div>
  );
}

export function ReleaseRow({
  release,
  onOpen,
  onEdit,
}: {
  release: Release;
  onOpen: (id: string) => void;
  onEdit: (id: string) => void;
}) {
  const attention = needsAttention(release);
  const overdue = isOverdue(release);
  const missingCopy = missingDeliverableSummary(release.checklist);
  const code = slateCode(release.seed);

  return (
    <li
      className={`group flex items-stretch gap-1 rounded-lg border transition-colors ${
        overdue
          ? "border-[#eb6e60]/30 bg-surface hover:border-[#eb6e60]/55 hover:bg-surface-2"
          : "border-hairline bg-surface hover:border-hairline-strong hover:bg-surface-2"
      }`}
    >
      {/* Primary interactive row button — zero nested buttons */}
      <button
        type="button"
        onClick={() => onOpen(release.id)}
        aria-label={`${release.title}, open details`}
        className={`grid min-w-0 flex-1 cursor-pointer grid-cols-[52px_1fr] items-center gap-x-3 rounded-l-lg px-3 py-2.5 text-left sm:gap-x-4 ${DESKTOP_COLS}`}
      >
        {/* Artwork */}
        <span className="relative block size-[52px] shrink-0 overflow-hidden rounded-md border border-white/10 bg-ink sm:size-14">
          <CoverArt
            seed={release.seed}
            type={release.type}
            title={release.title}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </span>

        {/* Title + badges + mobile metadata */}
        <span className="min-w-0">
          <span className="flex items-center gap-2">
            <span className="truncate text-[15px] font-semibold tracking-[-0.01em] text-paper group-hover:text-amber transition-colors">
              {release.title}
            </span>
            <AttentionDot active={attention} />
            <span className="hidden shrink-0 whitespace-nowrap font-mono text-[10px] tracking-[0.1em] text-faint lg:inline">
              {code}
            </span>
          </span>

          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <TypeBadge type={release.type} />
            {overdue ? <OverdueBadge /> : null}
            {release.status !== "released" && attention && !overdue ? (
              <span className="hidden font-mono text-[10px] text-amber/90 lg:inline">
                · {missingCopy}
              </span>
            ) : null}
          </span>

          {/* Mobile-only rich metadata row */}
          <span className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 sm:hidden">
            <span
              className={`font-mono text-[11px] tabular ${
                overdue ? "text-[#f5978d]" : "text-paper-dim"
              }`}
            >
              {formatShortDate(release.date)} · {relativeLabel(release.date)}
            </span>
            <Readiness checklist={release.checklist} compact />
            <StatusPill status={release.status} size="sm" />
          </span>
        </span>

        {/* Date — desktop */}
        <span className="hidden sm:block">
          <span className="block font-mono text-[12px] tabular text-paper-dim">
            {formatDate(release.date)}
          </span>
          <span
            className={`mt-0.5 block text-[11px] ${
              overdue ? "font-medium text-[#f5978d]" : "text-muted"
            }`}
          >
            {relativeLabel(release.date)}
          </span>
        </span>

        {/* Readiness — desktop */}
        <span className="hidden sm:block">
          <Readiness checklist={release.checklist} />
        </span>

        {/* Status — desktop */}
        <span className="hidden sm:block">
          <StatusPill status={release.status} size="sm" />
        </span>
      </button>

      {/* Sibling Edit & affordance controls */}
      <div className="flex shrink-0 items-center pr-2 sm:pr-3">
        <IconButton
          label={`Edit ${release.title}`}
          icon={Pencil}
          onClick={() => onEdit(release.id)}
          className="size-11 text-muted hover:text-paper sm:size-9 sm:opacity-65 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
        />
        <ChevronRight
          aria-hidden
          className="hidden size-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-muted sm:block"
        />
      </div>
    </li>
  );
}
