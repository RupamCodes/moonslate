"use client";

import { ArrowUpRight, CalendarClock, Check, Pencil } from "lucide-react";
import { CoverArt } from "./cover-art";
import { StatusPill, TypeBadge, OverdueBadge } from "./badges";
import {
  formatDate,
  isOverdue,
  missingDeliverableSummary,
  needsAttention,
  readinessPct,
  relativeLabel,
  slateCode,
} from "@/lib/helpers";
import { CHECKLIST_SHORT } from "@/lib/meta";
import { CHECKLIST_ORDER, type Release } from "@/lib/types";
import { Button, IconButton } from "./primitives";

export function FeaturedHero({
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
  const pct = readinessPct(release.checklist);
  const missingCopy = missingDeliverableSummary(release.checklist);

  return (
    <section
      aria-label="Next premiere"
      className="relative overflow-hidden rounded-xl border border-hairline-strong bg-surface shadow-[0_12px_32px_-20px_rgba(0,0,0,0.85)]"
    >
      <div className="grid h-full sm:grid-cols-[210px_1fr] md:grid-cols-[236px_1fr]">
        {/* Full-bleed framed cinema cover */}
        <div className="relative h-28 overflow-hidden border-b border-hairline sm:h-full sm:min-h-[212px] sm:border-b-0 sm:border-r">
          <CoverArt
            seed={release.seed}
            type={release.type}
            title={release.title}
            className="h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/40" />

          <div className="absolute left-3 top-3 flex items-center gap-1.5">
            <span className="rounded border border-amber/40 bg-ink/85 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-amber backdrop-blur-xs">
              {overdue ? "Overdue cue" : "Next premiere"}
            </span>
          </div>

          <span className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-[0.14em] text-paper-dim/90">
            {slateCode(release.seed)}
          </span>
        </div>

        {/* Studio premiere card copy */}
        <div className="flex flex-col justify-between gap-3 p-3.5 sm:gap-3.5 sm:p-5">
          <div className="flex flex-col gap-2 sm:gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill status={release.status} size="sm" />
              <TypeBadge type={release.type} />
              {overdue ? <OverdueBadge /> : null}
            </div>

            <div>
              <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-paper sm:text-[25px]">
                {release.title}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[12px] text-paper-dim">
                <CalendarClock className="size-3.5 text-muted" aria-hidden />
                <span className="font-mono tabular">
                  {formatDate(release.date)}
                </span>
                <span className="text-faint" aria-hidden>
                  ·
                </span>
                <span
                  className={
                    overdue ? "font-medium text-[#f5978d]" : "text-muted"
                  }
                >
                  {relativeLabel(release.date)}
                </span>
              </div>
            </div>

            {/* 5-deliverable readiness breakdown */}
            <div className="rounded-lg border border-hairline bg-ink/55 p-2.5">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span
                  className={`text-[12px] font-medium ${
                    overdue
                      ? "text-[#f5978d]"
                      : attention
                        ? "text-amber"
                        : "text-success"
                  }`}
                >
                  {missingCopy}
                </span>
                <span className="mono text-[11px] tabular text-paper-dim">
                  {pct}%
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {CHECKLIST_ORDER.map((key) => {
                  const done = release.checklist[key];
                  return (
                    <div key={key} className="flex flex-col gap-1">
                      <span
                        className={`h-1.5 rounded-xs transition-colors ${
                          done ? "bg-amber" : "bg-surface-3"
                        }`}
                      />
                      <span
                        className={`inline-flex items-center gap-0.5 truncate font-mono text-[9px] uppercase tracking-[0.06em] ${
                          done ? "text-paper-dim" : "text-faint"
                        }`}
                      >
                        {done ? (
                          <Check className="size-2.5 shrink-0 text-amber" aria-hidden />
                        ) : null}
                        {CHECKLIST_SHORT[key]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="subtle"
              size="md"
              onClick={() => onOpen(release.id)}
              className="h-10 flex-1 justify-between border-hairline-strong hover:border-amber/50 sm:h-9"
            >
              <span>Open workspace</span>
              <ArrowUpRight className="size-4 text-amber" aria-hidden />
            </Button>
            <IconButton
              label={`Edit ${release.title}`}
              icon={Pencil}
              variant="subtle"
              onClick={() => onEdit(release.id)}
              className="size-10 shrink-0 sm:size-9"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
