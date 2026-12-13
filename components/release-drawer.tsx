"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  Trash2,
  Check,
  CalendarClock,
  StickyNote,
  ListChecks,
} from "lucide-react";
import { CoverArt } from "./cover-art";
import { StatusPill, TypeBadge, Readiness } from "./badges";
import { Field, IconButton } from "./primitives";
import {
  CHECKLIST_ORDER,
  RELEASE_STATUS_ORDER,
  type ChecklistKey,
  type Release,
  type ReleaseStatus,
} from "@/lib/types";
import { CHECKLIST_META } from "@/lib/meta";
import { formatDate, relativeLabel } from "@/lib/helpers";

export function ReleaseDrawer({
  release,
  onClose,
  onDelete,
  onUpdateStatus,
  onUpdateDate,
  onUpdateNotes,
  onToggleChecklist,
}: {
  release: Release;
  onClose: () => void;
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, status: ReleaseStatus) => void;
  onUpdateDate: (id: string, date: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onToggleChecklist: (id: string, key: ChecklistKey) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [date, setDate] = useState(release.date);
  const [notes, setNotes] = useState(release.notes);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prev?.focus();
    };
  }, [onClose]);

  function commitDate() {
    if (date && date !== release.date) onUpdateDate(release.id, date);
  }
  function commitNotes() {
    if (notes !== release.notes) onUpdateNotes(release.id, notes);
  }

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label={`${release.title} details`}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
        aria-hidden
        onClick={onClose}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="rise absolute inset-0 overflow-hidden bg-ink sm:inset-y-0 sm:right-0 sm:top-0 sm:w-[560px] sm:rounded-l-lg sm:border-l sm:border-hairline-strong sm:bg-surface sm:shadow-[-24px_0_48px_-24px_rgba(0,0,0,0.6)] focus-visible:ring-2 focus-visible:ring-amber/70 focus-visible:ring-offset-2"
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="hairline-b flex items-center justify-between px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <StatusPill status={release.status} size="sm" />
              <span className="text-[13px] font-medium uppercase tracking-[0.12em] text-paper-dim">
                Release
              </span>
            </div>
            <IconButton label="Close" icon={X} onClick={onClose} />
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            <div className="relative aspect-[21/10] w-full sm:aspect-[4/3]">
              <CoverArt
                seed={release.seed}
                type={release.type}
                title={release.title}
                className="h-full w-full"
              />
            </div>

            <div className="flex flex-col gap-4 p-5 sm:p-6">
              {/* Title + meta */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <TypeBadge type={release.type} />
                  <span className="text-faint">·</span>
                  <span className="font-mono text-[11px] tabular text-muted">
                    {formatDate(release.date)}
                  </span>
                  <span className="text-faint">·</span>
                  <span className="text-[11px] text-muted">
                    {relativeLabel(release.date)}
                  </span>
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-paper sm:text-[28px]">
                  {release.title}
                </h2>
                <Readiness checklist={release.checklist} />
              </div>

              {/* Status (editable) */}
              <section aria-label="Status">
                <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Status
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {RELEASE_STATUS_ORDER.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={s === release.status}
                      onClick={() => onUpdateStatus(release.id, s)}
                      className={`rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                        s === release.status
                          ? "border-amber/60 bg-amber/15 text-amber"
                          : "border-hairline-strong bg-surface text-paper-dim hover:bg-surface-2 hover:text-paper"
                      }`}
                    >
                      {statusLabel(s)}
                    </button>
                  ))}
                </div>
              </section>

              {/* Date (editable) */}
              <section aria-label="Release date">
                <Field label="Release date" htmlFor="drawer-date">
                  <div className="relative">
                    <input
                      id="drawer-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      onBlur={commitDate}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") commitDate();
                      }}
                      className="h-9 w-full rounded-md border border-hairline-strong bg-surface-2 pr-9 font-mono text-[13px] tabular text-paper focus:border-amber/60 focus:outline-none"
                    />
                    <CalendarClock className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
                  </div>
                </Field>
              </section>

              {/* Notes (editable) */}
              <section aria-label="Notes">
                <div className="mb-2 flex items-center gap-2">
                  <StickyNote className="size-3.5 text-muted" />
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Notes
                  </h3>
                </div>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  onBlur={commitNotes}
                  placeholder="Add production notes…"
                  aria-label="Production notes"
                  className="min-h-[84px] w-full resize-y rounded-md border border-hairline-strong bg-surface-2 px-3 py-2 text-[13px] leading-relaxed text-paper placeholder:text-faint focus:border-amber/60 focus:outline-none"
                />
              </section>

              {/* Checklist */}
              <section aria-label="Readiness checklist">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ListChecks className="size-3.5 text-muted" />
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Readiness checklist
                    </h3>
                  </div>
                  <Readiness checklist={release.checklist} showBar={false} />
                </div>
                <ul className="flex flex-col gap-1">
                  {CHECKLIST_ORDER.map((key) => {
                    const done = release.checklist[key];
                    return (
                      <li key={key}>
                        <button
                          type="button"
                          onClick={() => onToggleChecklist(release.id, key)}
                          aria-pressed={done}
                          className="flex w-full items-center gap-3 rounded-md border border-transparent px-2.5 py-2 text-left transition-colors hover:bg-surface-2 focus-visible:border-amber/60"
                        >
                          <span
                            className={`flex size-4 items-center justify-center rounded-[3px] border transition-colors ${
                              done
                                ? "border-amber bg-amber text-[#181408]"
                                : "border-hairline-strong"
                            }`}
                          >
                            {done ? <Check className="size-3" /> : null}
                          </span>
                          <span
                            className={`flex-1 text-[13px] ${
                              done
                                ? "text-muted line-through decoration-faint"
                                : "text-paper"
                            }`}
                          >
                            {CHECKLIST_META[key]}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Danger zone */}
              <section aria-label="Danger zone" className="hairline-t pt-4">
                <button
                  type="button"
                  onClick={() => onDelete(release.id)}
                  className="inline-flex items-center gap-2 rounded-md px-1 text-[13px] text-[#e0a0a0] transition-colors hover:text-[#f0c0c0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5a3030]"
                >
                  <Trash2 className="size-3.5" />
                  Delete release
                </button>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function statusLabel(s: ReleaseStatus): string {
  return s
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}