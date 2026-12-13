"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Clapperboard } from "lucide-react";
import { useReleases } from "@/hooks/use-releases";
import {
  computeMetrics,
  isFutureDated,
  isOverdue,
  isPastDated,
  sortedReleases,
  upcomingRelease,
} from "@/lib/helpers";
import { STATUS_META } from "@/lib/meta";
import {
  CHECKLIST_ORDER,
  type ChecklistKey,
  type NewReleaseInput,
  type Release,
  type ReleaseStatus,
} from "@/lib/types";
import { Header } from "@/components/header";
import { Metrics } from "@/components/metrics";
import { FeaturedHero } from "@/components/featured-hero";
import {
  FilterBar,
  hasFilters,
  type Filters,
} from "@/components/filter-bar";
import { ReleaseRow, ReleaseListHeader } from "@/components/release-row";
import { EmptyState } from "@/components/empty-state";
import { ReleaseDrawer } from "@/components/release-drawer";
import { ReleaseDialog } from "@/components/release-dialog";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Toast, type ToastMessage } from "@/components/toast";

const NO_FILTERS: Filters = {
  view: "all",
  query: "",
  types: [],
  statuses: [],
};

function applyFilters(releases: Release[], f: Filters): Release[] {
  const q = f.query.trim().toLowerCase();

  return releases.filter((r) => {
    // View filter: date-based classification, shared with computeMetrics
    // (isFutureDated / isPastDated) so tab counts always match the metrics.
    if (f.view === "upcoming" && isPastDated(r)) return false;
    if (f.view === "past" && isFutureDated(r)) return false;
    if (f.types.length > 0 && !f.types.includes(r.type)) return false;
    if (f.statuses.length > 0 && !f.statuses.includes(r.status)) return false;
    if (q && !r.title.toLowerCase().includes(q)) return false;
    return true;
  });
}

export default function Dashboard() {
  const {
    releases,
    addRelease,
    updateRelease,
    deleteRelease,
    resetToSeed,
    persistFailed,
  } = useReleases();

  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dialog, setDialog] = useState<"add" | "edit" | "reset" | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Intentional mount gate so localStorage + current Date never cause hydration mismatch.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional mount gate
  useEffect(() => setMounted(true), []);

  const showToast = useCallback(
    (text: string, tone: ToastMessage["tone"] = "success") => {
      const id = Date.now();
      setToast({ id, text, tone });
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setToast((cur) => (cur?.id === id ? null : cur));
      }, 3200);
    },
    [],
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Studio keyboard shortcuts: "/" focuses search, "N" opens new release
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (dialog !== null || selectedId !== null) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setDialog("add");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog, selectedId]);

  const metrics = useMemo(() => computeMetrics(releases), [releases]);
  const featured = useMemo(() => upcomingRelease(releases), [releases]);
  const firstOverdue = useMemo(
    () => sortedReleases(releases).find((r) => isOverdue(r)) ?? null,
    [releases],
  );

  const visible = useMemo(
    () => sortedReleases(applyFilters(releases, filters)),
    [releases, filters],
  );

  const selected =
    selectedId != null
      ? (releases.find((r) => r.id === selectedId) ?? null)
      : null;
  const editRelease =
    editId != null ? (releases.find((r) => r.id === editId) ?? null) : null;

  function openNew() {
    setDialog("add");
  }
  function openEdit(id: string) {
    setEditId(id);
    setDialog("edit");
  }

  function handleAdd(input: NewReleaseInput) {
    const r = addRelease(input);
    setDialog(null);
    setSelectedId(r.id);
    showToast(`Added "${r.title}" to the slate`);
  }

  function handleEdit(input: NewReleaseInput) {
    if (editId) {
      updateRelease(editId, {
        title: input.title,
        type: input.type,
        status: input.status,
        date: input.date,
        notes: input.notes,
      });
      showToast(`Saved changes to "${input.title}"`);
    }
    setDialog(null);
    setEditId(null);
  }

  function handleDelete(id: string) {
    const target = releases.find((r) => r.id === id);
    deleteRelease(id);
    setSelectedId(null);
    showToast(
      target ? `Deleted "${target.title}"` : "Release deleted",
      "warning",
    );
  }

  function handleConfirmReset() {
    resetToSeed();
    setFilters(NO_FILTERS);
    setSelectedId(null);
    setDialog(null);
    showToast("Restored 10 sample studio releases");
  }

  function toggleChecklist(id: string, key: ChecklistKey) {
    const r = releases.find((x) => x.id === id);
    if (!r) return;
    const next = { ...r.checklist, [key]: !r.checklist[key] };
    updateRelease(id, { checklist: next });
  }

  function completeAllChecklist(id: string) {
    const allDone = Object.fromEntries(
      CHECKLIST_ORDER.map((k) => [k, true]),
    ) as Record<ChecklistKey, boolean>;
    updateRelease(id, { checklist: allDone });
  }

  function toggleSingleStatusFilter(status: ReleaseStatus) {
    const isSame =
      filters.statuses.length === 1 && filters.statuses[0] === status;
    setFilters((prev) => ({
      ...prev,
      statuses: isSame ? [] : [status],
    }));
  }

  return (
    <div className="min-h-full">
      <Header
        totalCount={metrics.total}
        overdueCount={metrics.overdue}
        onNew={openNew}
        onReset={() => setDialog("reset")}
        onInspectOverdue={
          firstOverdue ? () => setSelectedId(firstOverdue.id) : undefined
        }
      />

      <main className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-5">
        {!mounted ? (
          <div className="grid gap-3.5 lg:grid-cols-[1.35fr_1fr]">
            <div className="h-[212px] animate-pulse rounded-xl border border-hairline bg-surface" />
            <div className="h-[212px] animate-pulse rounded-xl border border-hairline bg-surface" />
          </div>
        ) : (
          <>
            {/* Studio Command Deck: Next Premiere + Pipeline Telemetry */}
            <div className="rise grid grid-cols-1 gap-3.5 lg:grid-cols-[1.35fr_1fr]">
              {featured ? (
                <FeaturedHero
                  release={featured}
                  onOpen={(id) => setSelectedId(id)}
                  onEdit={openEdit}
                />
              ) : (
                <section className="flex flex-col items-start justify-center gap-2 rounded-xl border border-hairline-strong bg-surface p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber">
                    All caught up
                  </span>
                  <h2 className="text-[20px] font-semibold text-paper">
                    No pending releases in the slate
                  </h2>
                  <p className="text-[13px] text-muted">
                    Every tracked release has shipped. Add a new project to schedule the next premiere.
                  </p>
                </section>
              )}

              <Metrics
                metrics={metrics}
                filters={filters}
                onToggleView={(view) =>
                  setFilters((prev) => ({ ...prev, view }))
                }
                onToggleSingleStatus={toggleSingleStatusFilter}
                onInspectOverdue={
                  firstOverdue
                    ? () => setSelectedId(firstOverdue.id)
                    : undefined
                }
              />
            </div>

            {/* Search & Filters */}
            <FilterBar
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(NO_FILTERS)}
              resultCount={visible.length}
              totalCount={releases.length}
              viewCounts={{
                all: metrics.total,
                upcoming: metrics.upcoming,
                past: metrics.past,
              }}
              searchInputRef={searchInputRef}
            />

            {/* Release List */}
            <section aria-label="Releases">
              <div className="mb-2.5 flex items-center justify-between px-1">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Release slate
                </h2>
                <span className="font-mono text-[11px] text-faint">
                  Sorted by premiere date
                </span>
              </div>

              {releases.length === 0 ? (
                <EmptyState
                  kind="none"
                  icon={Clapperboard}
                  title="No releases in slate"
                  body="Start the studio slate by adding your first release with artwork, premiere date, and deliverables."
                  action={
                    <button
                      type="button"
                      onClick={openNew}
                      className="cursor-pointer rounded-md bg-amber px-4 py-2 text-[13px] font-semibold text-[#151107] transition-colors hover:bg-[#ebb95e]"
                    >
                      Add a release
                    </button>
                  }
                />
              ) : visible.length === 0 ? (
                hasFilters(filters) ? (
                  <EmptyState
                    kind="filter"
                    title="No matching releases"
                    body="No releases match the active view, search, or filters. Clear them to view the full slate."
                    action={
                      <button
                        type="button"
                        onClick={() => setFilters(NO_FILTERS)}
                        className="cursor-pointer rounded-md border border-hairline-strong bg-surface-2 px-4 py-2 text-[13px] font-medium text-paper transition-colors hover:bg-surface-3"
                      >
                        Clear all filters
                      </button>
                    }
                  />
                ) : (
                  <EmptyState
                    kind="filter"
                    title="Nothing to show"
                    body="Your slate is empty. Add a release to get started."
                  />
                )
              ) : (
                <>
                  <ReleaseListHeader />
                  <ul className="mt-1.5 flex flex-col gap-1.5">
                    {visible.map((r) => (
                      <ReleaseRow
                        key={r.id}
                        release={r}
                        onOpen={(id) => setSelectedId(id)}
                        onEdit={openEdit}
                      />
                    ))}
                  </ul>
                </>
              )}
            </section>
          </>
        )}

        {/* Footer status */}
        <footer className="mt-2 flex flex-col items-start justify-between gap-2 border-t border-hairline pt-4 sm:flex-row sm:items-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
            MOONSLATE · AI Film & Music Release Slate
          </span>
          <span
            className="font-mono text-[10px] text-faint"
            title={
              persistFailed
                ? "Unable to save to local storage"
                : "All changes saved to this browser"
            }
          >
            {persistFailed
              ? "Local save unavailable — changes are in memory only"
              : "All changes saved locally · Press / to search · N for new release"}
          </span>
        </footer>
      </main>

      {/* Detail workspace drawer */}
      {selected ? (
        <ReleaseDrawer
          key={selected.id}
          release={selected}
          paused={dialog !== null}
          onClose={() => setSelectedId(null)}
          onEdit={openEdit}
          onDelete={handleDelete}
          onUpdateStatus={(id, status) => {
            updateRelease(id, { status });
            showToast(`Status updated to ${STATUS_META[status].label}`);
          }}
          onUpdateDate={(id, date) => {
            updateRelease(id, { date });
            showToast("Premiere date updated");
          }}
          onUpdateNotes={(id, notes) => {
            updateRelease(id, { notes });
            showToast("Production notes saved");
          }}
          onToggleChecklist={toggleChecklist}
          onCompleteAllChecklist={completeAllChecklist}
        />
      ) : null}

      {/* Add / edit dialog */}
      {dialog === "add" ? (
        <ReleaseDialog
          mode="add"
          onSubmit={handleAdd}
          onCancel={() => setDialog(null)}
        />
      ) : null}
      {dialog === "edit" && editRelease ? (
        <ReleaseDialog
          key={`edit-${editRelease.id}`}
          mode="edit"
          previewSeed={editRelease.seed}
          initial={{
            title: editRelease.title,
            type: editRelease.type,
            status: editRelease.status,
            date: editRelease.date,
            notes: editRelease.notes,
          }}
          onSubmit={handleEdit}
          onCancel={() => {
            setDialog(null);
            setEditId(null);
          }}
        />
      ) : null}

      {/* Reset slate confirmation dialog */}
      {dialog === "reset" ? (
        <ConfirmDialog
          title="Reset studio slate?"
          subtitle="Restore the 10 sample releases"
          description="This clears your local edits and restores MOONSLATE's 10 seeded sample releases (short films, music videos, singles, and soundtracks)."
          confirmLabel="Reset slate"
          onConfirm={handleConfirmReset}
          onCancel={() => setDialog(null)}
        />
      ) : null}

      {/* Toast notifications */}
      {persistFailed ? (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-md border border-[#eb6e60]/45 bg-[#1f1314] px-3 py-2 font-mono text-[11px] text-[#f7aba3]"
        >
          Local storage unavailable — changes are not being persisted.
        </div>
      ) : (
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      )}
    </div>
  );
}
