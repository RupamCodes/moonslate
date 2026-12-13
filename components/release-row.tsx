"use client";

import { ChevronRight, Pencil } from "lucide-react";
import { CoverArt } from "./cover-art";
import { StatusPill, TypeBadge, Readiness, AttentionDot, OverdueBadge } from "./badges";
import { formatDate, relativeLabel, needsAttention, isOverdue } from "@/lib/helpers";
import type { Release } from "@/lib/types";
import { IconButton } from "./primitives";

const DESKTOP_COLS =
  "sm:grid-cols-[72px_minmax(0,1.4fr)_108px_120px_132px_64px]";

export function ReleaseListHeader() {
  return (
    <div
      aria-hidden
      className={`hidden border-b border-hairline px-3 pb-2 sm:grid sm:items-center sm:gap-x-4 ${DESKTOP_COLS}`}
    >
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
        Release
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
        Title
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
        Date
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
        Readiness
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
        Status
      </span>
      <span aria-hidden className="pr-2" />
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

  return (
    <li>
      <div
        role="button"
        tabIndex={0}
        aria-label={`${release.title}, open details`}
        onClick={() => onOpen(release.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(release.id);
          }
        }}
        className={`group grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-3 rounded-md border border-transparent px-3 py-2.5 transition-colors hover:bg-surface-2 focus-visible:border-amber/70 focus-visible:bg-surface-2 sm:gap-x-4 ${DESKTOP_COLS}`}
      >
        {/* Artwork */}
        <button
          type="button"
          tabIndex={-1}
          onClick={(e) => {
            e.stopPropagation();
            onOpen(release.id);
          }}
          className="relative block size-[52px] shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/50 sm:size-16"
        >
          <CoverArt seed={release.seed} type={release.type} title={release.title} className="h-full w-full" />
        </button>

        {/* Title + type */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-[15px] font-semibold tracking-tight text-paper">
              {release.title}
            </h3>
            <AttentionDot active={attention} />
          </div>
          <div className="mt-1 flex items-center gap-2">
            <TypeBadge type={release.type} />
            {overdue ? <OverdueBadge /> : null}
          </div>
        </div>

        {/* Date — desktop */}
        <div className="hidden sm:block">
          <p className="font-mono text-[12px] tabular text-paper-dim">
            {formatDate(release.date)}
          </p>
          <p className="mt-0.5 text-[11px] text-muted">{relativeLabel(release.date)}</p>
        </div>

        {/* Readiness — desktop */}
        <div className="hidden sm:block">
          <Readiness checklist={release.checklist} />
        </div>

        {/* Status — desktop */}
        <div className="hidden sm:block">
          <StatusPill status={release.status} size="sm" />
        </div>

        {/* Actions — desktop */}
        <div className="hidden justify-end sm:flex">
          <IconButton
            label={`Edit ${release.title}`}
            icon={Pencil}
            onClick={(e) => {
              e.stopPropagation();
              onEdit(release.id);
            }}
            className="opacity-55 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
          />
        </div>

        {/* Mobile: status + affordance */}
        <div className="flex items-center gap-2 sm:hidden">
          <StatusPill status={release.status} size="sm" />
          <ChevronRight className="size-4 shrink-0 text-faint" />
        </div>
      </div>
    </li>
  );
}

export function ReleaseRowMobile({
  release,
  onOpen,
}: {
  release: Release;
  onOpen: (id: string) => void;
}) {
  const attention = needsAttention(release);
  const overdue = isOverdue(release);
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(release.id)}
        aria-label={`${release.title}, open details`}
        className="grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-3 rounded-md border border-transparent px-2 py-2.5 text-left transition-colors hover:bg-surface-2 focus-visible:border-amber/70 focus-visible:bg-surface-2 active:bg-surface-3"
      >
        <span className="relative block size-12 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/50">
          <CoverArt seed={release.seed} type={release.type} title={release.title} className="h-full w-full" />
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-2">
            <span className="truncate text-[14px] font-semibold tracking-tight text-paper">
              {release.title}
            </span>
            <AttentionDot active={attention} />
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <TypeBadge type={release.type} />
            <StatusPill status={release.status} size="sm" />
            {overdue ? <OverdueBadge /> : null}
          </span>
        </span>
        <ChevronRight className="size-4 shrink-0 text-faint" />
      </button>
    </li>
  );
}
