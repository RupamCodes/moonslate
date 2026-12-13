"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  Trash2,
  Check,
  StickyNote,
  ListChecks,
  Pencil,
  CheckCheck,
} from "lucide-react";
import { CoverArt } from "./cover-art";
import { StatusPill, TypeBadge, Readiness, OverdueBadge } from "./badges";
import { Button, Field, IconButton, trapFocusKeyDown } from "./primitives";
import {
  CHECKLIST_ORDER,
  RELEASE_STATUS_ORDER,
  type ChecklistKey,
  type Release,
  type ReleaseStatus,
} from "@/lib/types";
import { CHECKLIST_META, STATUS_META } from "@/lib/meta";
import {
  checklistDone,
  formatDate,
  isOverdue,
  relativeLabel,
  slateCode,
} from "@/lib/helpers";

export function ReleaseDrawer({
  release,
  paused = false,
  onClose,
  onEdit,
  onDelete,
  onUpdateStatus,
  onUpdateDate,
  onUpdateNotes,
  onToggleChecklist,
  onCompleteAllChecklist,
}: {
  release: Release;
  paused?: boolean;
  onClose: () => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, status: ReleaseStatus) => void;
  onUpdateDate: (id: string, date: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onToggleChecklist: (id: string, key: ChecklistKey) => void;
  onCompleteAllChecklist: (id: string) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [date, setDate] = useState(release.date);
  const [prevDate, setPrevDate] = useState(release.date);
  const [notes, setNotes] = useState(release.notes);
  const [prevNotes, setPrevNotes] = useState(release.notes);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [savedLabel, setSavedLabel] = useState<string | null>(null);
  const savedTimerRef = useRef<number | null>(null);

  if (release.date !== prevDate) {
    setPrevDate(release.date);
    setDate(release.date);
  }
  if (release.notes !== prevNotes) {
    setPrevNotes(release.notes);
    setNotes(release.notes);
  }

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const node = panelRef.current;
    node?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      prev?.focus();
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const node = panelRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (confirmDelete) {
          setConfirmDelete(false);
        } else {
          onClose();
        }
        return;
      }
      trapFocusKeyDown(e, node);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, confirmDelete, paused]);

  useEffect(() => {
    return () => {
      if (savedTimerRef.current) window.clearTimeout(savedTimerRef.current);
    };
  }, []);

  function flashSaved(msg: string) {
    setSavedLabel(msg);
    if (savedTimerRef.current) window.clearTimeout(savedTimerRef.current);
    savedTimerRef.current = window.setTimeout(() => setSavedLabel(null), 1800);
  }

  function commitDate() {
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setDate(release.date);
      return;
    }
    if (date !== release.date) {
      onUpdateDate(release.id, date);
      flashSaved("Date updated");
    }
  }

  function commitNotes() {
    if (notes !== release.notes) {
      onUpdateNotes(release.id, notes);
      flashSaved("Notes saved");
    }
  }

  const overdue = isOverdue(release);
  const doneCount = checklistDone(release.checklist);
  const notesDirty = notes !== release.notes;
  const dateDirty = date !== release.date && /^\d{4}-\d{2}-\d{2}$/.test(date);

  return (
    <div
      className="fixed inset-0 z-40"
      role="dialog"
      aria-modal="true"
      aria-label={`${release.title} workspace`}
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-xs"
        aria-hidden
        onClick={onClose}
      />

      {/* Right-anchored studio workspace panel */}
      <div
        ref={panelRef}
        tabIndex={-1}
        className="slide-in-right fixed inset-y-0 right-0 left-auto flex w-full flex-col overflow-hidden bg-surface shadow-[-24px_0_64px_-16px_rgba(0,0,0,0.85)] outline-none focus:outline-none focus-visible:outline-none sm:w-[540px] sm:rounded-l-xl sm:border-l sm:border-hairline-strong"
      >
        {/* Top bar */}
        <div className="hairline-b flex shrink-0 items-center justify-between gap-2 bg-surface px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <StatusPill status={release.status} size="sm" />
            {savedLabel ? (
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-amber/40 bg-amber/12 px-2 py-0.5 font-mono text-[10px] text-amber">
                <Check className="size-2.5" aria-hidden />
                {savedLabel}
              </span>
            ) : (
              <span className="truncate font-mono text-[11px] tracking-[0.12em] text-muted">
                {slateCode(release.seed)}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              icon={Pencil}
              onClick={() => onEdit(release.id)}
            >
              Edit
            </Button>
            <IconButton label="Close workspace" icon={X} onClick={onClose} />
          </div>
        </div>

        {/* Scrollable workspace body */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* Compact cinematic cover header */}
          <div className="relative h-40 w-full overflow-hidden border-b border-hairline sm:h-44">
            <CoverArt
              seed={release.seed}
              type={release.type}
              title={release.title}
              className="h-full w-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/45 to-ink/25" />

            <div className="absolute inset-x-4 bottom-3.5 flex flex-col gap-1.5 sm:inset-x-5">
              <div className="flex flex-wrap items-center gap-2">
                <TypeBadge type={release.type} />
                {overdue ? <OverdueBadge /> : null}
                <span className="text-faint" aria-hidden>
                  ·
                </span>
                <span className="font-mono text-[11px] tabular text-paper-dim">
                  {formatDate(release.date)}
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    overdue ? "font-medium text-[#f5978d]" : "text-muted"
                  }`}
                >
                  ({relativeLabel(release.date)})
                </span>
              </div>
              <div className="flex items-end justify-between gap-3">
                <h2 className="truncate text-[22px] font-semibold tracking-[-0.02em] text-paper sm:text-[26px]">
                  {release.title}
                </h2>
                <Readiness checklist={release.checklist} />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 p-4 sm:p-5">
            {/* Production status pipeline */}
            <section aria-label="Production status">
              <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Production status
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {RELEASE_STATUS_ORDER.map((s) => {
                  const active = s === release.status;
                  const meta = STATUS_META[s];
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        if (!active) {
                          onUpdateStatus(release.id, s);
                          flashSaved(`Status: ${meta.label}`);
                        }
                      }}
                      className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 font-mono text-[10.5px] uppercase tracking-[0.05em] transition-colors ${
                        active
                          ? "font-medium"
                          : "border-hairline-strong bg-surface-2/70 text-paper-dim hover:bg-surface-3 hover:text-paper"
                      }`}
                      style={
                        active
                          ? {
                              color: meta.color,
                              borderColor: `color-mix(in srgb, ${meta.color} 55%, transparent)`,
                              background: `color-mix(in srgb, ${meta.color} 16%, transparent)`,
                            }
                          : undefined
                      }
                    >
                      <span
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: meta.color }}
                        aria-hidden
                      />
                      {meta.label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Release date */}
            <section aria-label="Premiere date">
              <Field label="Premiere date" htmlFor="drawer-date">
                <div className="flex items-center gap-2">
                  <input
                    id="drawer-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    onBlur={commitDate}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        commitDate();
                      }
                    }}
                    className="mono h-10 flex-1 rounded-md border border-hairline-strong bg-surface-2 px-3 text-[13px] tabular text-paper transition-colors focus:border-amber/80 focus:outline-none"
                  />
                  {dateDirty ? (
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={commitDate}
                    >
                      Save
                    </Button>
                  ) : null}
                </div>
              </Field>
            </section>

            {/* Readiness checklist */}
            <section aria-label="Readiness checklist">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ListChecks className="size-3.5 text-amber" aria-hidden />
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Deliverables ({doneCount}/{CHECKLIST_ORDER.length})
                  </h3>
                </div>
                {doneCount < CHECKLIST_ORDER.length ? (
                  <button
                    type="button"
                    onClick={() => {
                      onCompleteAllChecklist(release.id);
                      flashSaved("All deliverables cleared");
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-amber transition-colors hover:bg-amber/12"
                  >
                    <CheckCheck className="size-3" aria-hidden />
                    Complete all
                  </button>
                ) : (
                  <span className="font-mono text-[10px] text-success">
                    100% cleared
                  </span>
                )}
              </div>

              <ul className="grid grid-cols-1 gap-1.5">
                {CHECKLIST_ORDER.map((key) => {
                  const done = release.checklist[key];
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() => {
                          onToggleChecklist(release.id, key);
                          flashSaved("Checklist saved");
                        }}
                        aria-pressed={done}
                        className={`flex min-h-[42px] w-full cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors ${
                          done
                            ? "border-hairline bg-ink/45 hover:bg-surface-2"
                            : "border-hairline-strong bg-surface-2/70 hover:border-amber/40 hover:bg-surface-2"
                        }`}
                      >
                        <span
                          className={`flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                            done
                              ? "border-amber bg-amber text-[#151107]"
                              : "border-hairline-strong bg-ink"
                          }`}
                        >
                          {done ? <Check className="size-3 stroke-[2.5]" /> : null}
                        </span>
                        <span
                          className={`flex-1 text-[13px] font-medium ${
                            done
                              ? "text-muted line-through decoration-faint"
                              : "text-paper"
                          }`}
                        >
                          {CHECKLIST_META[key]}
                        </span>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                            done ? "text-success" : "text-amber"
                          }`}
                        >
                          {done ? "Ready" : "Pending"}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Production notes */}
            <section aria-label="Production notes">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <StickyNote className="size-3.5 text-muted" aria-hidden />
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Production notes
                  </h3>
                </div>
                {notesDirty ? (
                  <button
                    type="button"
                    onClick={commitNotes}
                    className="cursor-pointer rounded bg-amber/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-amber hover:bg-amber/25"
                  >
                    Save notes
                  </button>
                ) : null}
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                onBlur={commitNotes}
                placeholder="Add production notes, mix status, credits…"
                aria-label="Production notes"
                className="min-h-[88px] w-full resize-y rounded-lg border border-hairline-strong bg-surface-2 px-3 py-2.5 text-[13px] leading-relaxed text-paper placeholder:text-faint transition-colors focus:border-amber/80 focus:outline-none"
              />
            </section>

            {/* Destructive delete with explicit confirmation */}
            <section aria-label="Danger zone" className="hairline-t pt-4">
              {confirmDelete ? (
                <div className="flex flex-col gap-3 rounded-lg border border-[#eb6e60]/40 bg-[#eb6e60]/10 p-3.5">
                  <p className="text-[13px] font-medium text-[#fbd2cd]">
                    Delete “{release.title}” from the studio slate?
                  </p>
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setConfirmDelete(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      size="sm"
                      icon={Trash2}
                      onClick={() => onDelete(release.id)}
                    >
                      Confirm delete
                    </Button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md px-2 text-[13px] font-medium text-[#f5978d] transition-colors hover:bg-[#eb6e60]/12 hover:text-white"
                >
                  <Trash2 className="size-4" aria-hidden />
                  Delete release
                </button>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
