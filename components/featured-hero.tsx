"use client";

import { ArrowUpRight, CalendarClock, ListChecks } from "lucide-react";
import { CoverArt } from "./cover-art";
import { StatusPill, Readiness } from "./badges";
import { formatDate, relativeLabel, needsAttention } from "@/lib/helpers";
import type { Release } from "@/lib/types";

export function FeaturedHero({
  release,
  onOpen,
}: {
  release: Release;
  onOpen: (id: string) => void;
}) {
  const attention = needsAttention(release);

  return (
    <section
      aria-label="Next release"
      className="relative overflow-hidden rounded-lg border border-hairline-strong bg-surface"
    >
      <div className="grid md:grid-cols-[1.2fr_1fr]">
        {/* Artwork — short banner on mobile, full panel on desktop */}
        <div className="relative aspect-[21/10] md:aspect-auto md:min-h-[220px]">
          <CoverArt
            seed={release.seed}
            type={release.type}
            title={release.title}
            className="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent md:bg-gradient-to-r md:from-transparent md:via-surface/40 md:to-surface" />
        </div>

        {/* Copy */}
        <div className="relative flex flex-col justify-between gap-4 p-4 sm:p-6 md:gap-6">
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-amber">
                Next up
              </span>
              <span className="hairline-t flex-1" />
            </div>

            <div className="flex flex-col gap-2 sm:gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill status={release.status} size="sm" />
                <span className="flex items-center gap-1.5 text-[12px] text-paper-dim">
                  <CalendarClock className="size-3.5 text-muted" />
                  <span className="font-mono tabular">
                    {formatDate(release.date)}
                  </span>
                  <span className="text-faint">·</span>
                  <span>{relativeLabel(release.date)}</span>
                </span>
              </div>
              <h2 className="text-[24px] font-semibold leading-tight tracking-tight text-paper sm:text-[28px] sm:leading-[1.1]">
                {release.title}
              </h2>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2.5">
                <ListChecks className="size-3.5 text-muted" />
                <Readiness checklist={release.checklist} />
              </div>
              <span
                className={`text-[12px] ${
                  attention ? "text-amber" : "text-[#8fbf83]"
                }`}
              >
                {attention
                  ? `Needs attention — release ${relativeLabel(release.date).toLowerCase()}.`
                  : "Fully ready for release"}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpen(release.id)}
            className="group flex items-center justify-between gap-2 rounded-md border border-hairline-strong bg-surface-2 px-4 py-2 text-left transition-colors hover:border-amber/50 hover:bg-surface-3 focus-visible:border-amber/70"
          >
            <span className="text-[13px] text-paper transition-colors group-hover:text-amber">
              Open release
            </span>
            <ArrowUpRight className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber" />
          </button>
        </div>
      </div>
    </section>
  );
}