"use client";

import { ArrowUpRight, CalendarClock, CheckSquare } from "lucide-react";
import { CoverArt } from "./cover-art";
import { StatusPill, Readiness } from "./badges";
import { formatDate, relativeLabel, needsAttention, readinessPct } from "@/lib/helpers";
import type { Release } from "@/lib/types";

export function FeaturedHero({
  release,
  onOpen,
}: {
  release: Release;
  onOpen: (id: string) => void;
}) {
  const attention = needsAttention(release);
  const pct = readinessPct(release.checklist);

  return (
    <section
      aria-label="Next release"
      className="relative overflow-hidden rounded-lg border border-hairline-strong bg-surface"
    >
      <div className="grid md:grid-cols-[1.35fr_1fr]">
        {/* Artwork */}
        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[320px]">
          <CoverArt
            seed={release.seed}
            type={release.type}
            title={release.title}
            className="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent md:bg-gradient-to-r md:from-transparent md:via-surface/40 md:to-surface" />
        </div>

        {/* Copy */}
        <div className="relative flex flex-col justify-between gap-8 p-6 sm:p-8">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-amber">
                Next up
              </span>
              <span className="hairline-t flex-1" />
            </div>

            <div className="flex flex-col gap-3">
              <StatusPill status={release.status} />
              <h2 className="text-3xl font-semibold tracking-tight text-paper sm:text-[40px] sm:leading-[1.05]">
                {release.title}
              </h2>
              <div className="flex items-center gap-2 text-[13px] text-paper-dim">
                <CalendarClock className="size-4 text-muted" />
                <span className="font-mono tabular">
                  {formatDate(release.date)}
                </span>
                <span className="text-faint">·</span>
                <span>{relativeLabel(release.date)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[12px] text-paper-dim">
                  <CheckSquare className="size-3.5" />
                  Readiness
                </div>
                <Readiness checklist={release.checklist} showBar={false} />
              </div>
              <Readiness checklist={release.checklist} />
              {attention ? (
                <span className="text-[12px] text-amber">
                  {pct}% ready — needs attention before {relativeLabel(release.date).toLowerCase()}
                </span>
              ) : (
                <span className="text-[12px] text-[#86B073]">
                  Fully ready for release
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpen(release.id)}
            className="group flex items-center justify-between gap-2 rounded-md border border-hairline-strong bg-surface-2 px-4 py-3 text-left transition-colors hover:border-amber/50 hover:bg-surface-3 focus-visible:border-amber/60"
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
