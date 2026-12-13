"use client";

import { ChevronRight, Pencil } from "lucide-react";
import { CoverArt } from "./cover-art";
import { StatusPill, TypeBadge, Readiness, AttentionDot } from "./badges";
import { formatDate, relativeLabel, needsAttention } from "@/lib/helpers";
import type { Release } from "@/lib/types";
import { IconButton } from "./primitives";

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

  return (
    <li>
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpen(release.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(release.id);
          }
        }}
        className="group grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-3 rounded-md border border-transparent px-2 py-2.5 transition-colors hover:border-hairline-strong hover:bg-surface-2 focus-visible:border-amber/60 sm:grid-cols-[auto_1fr_auto_auto_auto]"
      >
        {/* Artwork */}
        <button
          type="button"
          tabIndex={-1}
          onClick={(e) => {
            e.stopPropagation();
            onOpen(release.id);
          }}
          className="relative block size-[52px] shrink-0 overflow-hidden rounded-sm ring-1 ring-black/40 sm:size-[68px]"
        >
          <CoverArt
            seed={release.seed}
            type={release.type}
            title={release.title}
            caption={false}
            className="h-full w-full"
          />
        </button>

        {/* Title + type */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-[14px] font-medium text-paper">
              {release.title}
            </h3>
            <AttentionDot active={attention} />
          </div>
          <div className="mt-1 flex items-center gap-2">
            <TypeBadge type={release.type} />
            <span className="hidden text-[11px] text-faint sm:inline">
              ·
            </span>
            <span className="hidden font-mono text-[11px] tabular text-muted sm:inline">
              {formatDate(release.date)}
            </span>
          </div>
        </div>

        {/* Mobile date (hidden on desktop) */}
        <div className="hidden sm:block">
          <Readiness checklist={release.checklist} />
        </div>

        {/* Status */}
        <div className="hidden sm:block">
          <StatusPill status={release.status} size="sm" />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <IconButton
            label={`Edit ${release.title}`}
            icon={Pencil}
            onClick={(e) => {
              e.stopPropagation();
              onEdit(release.id);
            }}
          />
          <ChevronRight className="size-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-muted" />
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
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(release.id)}
        className="grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-3 rounded-md border border-transparent px-2 py-3 text-left transition-colors hover:bg-surface-2 focus-visible:border-amber/60"
      >
        <span className="relative block size-12 shrink-0 overflow-hidden rounded-sm ring-1 ring-black/40">
          <CoverArt
            seed={release.seed}
            type={release.type}
            title={release.title}
            caption={false}
            className="h-full w-full"
          />
        </span>
        <span className="min-w-0 flex-col">
          <span className="flex items-center gap-2">
            <span className="truncate text-[14px] font-medium text-paper">
              {release.title}
            </span>
            <AttentionDot active={attention} />
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <TypeBadge type={release.type} />
            <StatusPill status={release.status} size="sm" />
          </span>
          <span className="mono mt-1 text-[10px] tabular text-faint">
            {relativeLabel(release.date)}
          </span>
        </span>
        <ChevronRight className="size-4 shrink-0 text-faint" />
      </button>
    </li>
  );
}
