"use client";

import { useEffect, useMemo, useState } from "react";
import { Clapperboard } from "lucide-react";
import { useReleases } from "@/hooks/use-releases";
import {
  computeMetrics,
  sortedReleases,
  upcomingRelease,
} from "@/lib/helpers";
import type { NewReleaseInput, Release, ChecklistKey } from "@/lib/types";
import { Header } from "@/components/header";
import { Metrics } from "@/components/metrics";
import { FeaturedHero } from "@/components/featured-hero";
import {
  FilterBar,
  hasFilters,
  type Filters,
} from "@/components/filter-bar";
import { ReleaseRow, ReleaseRowMobile } from "@/components/release-row";
import { EmptyState } from "@/components/empty-state";
import { ReleaseDrawer } from "@/components/release-drawer";
import { ReleaseDialog } from "@/components/release-dialog";

const NO_FILTERS: Filters = {
  view: "all",
  query: "",
  types: [],
  statuses: [],
};

function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return isMobile;
}

function applyFilters(releases: Release[], f: Filters): Release[] {
  const q = f.query.trim().toLowerCase();
  return releases.filter((r) => {
    if (f.view === "upcoming" && r.status === "released") return false;
    if (f.view === "past" && r.status !== "released") return false;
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
  const [dialog, setDialog] = useState<"add" | "edit" | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);

  // Data reads (localStorage + new Date()) differ between the static
  // prerender and the client. Render the data-dependent body only after mount
  // so hydration matches the prerendered shell exactly. This is the standard
  // mount-detection gate; the setState-in-effect rule does not apply because
  // we are not syncing to an external system, only flipping a one-shot flag.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional mount gate
  useEffect(() => setMounted(true), []);

  const metrics = useMemo(
    () => computeMetrics(releases),
    [releases],
  );
  const featured = useMemo(
    () => upcomingRelease(releases),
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
    }
    setDialog(null);
    setEditId(null);
  }

  function toggleChecklist(id: string, key: ChecklistKey) {
    const r = releases.find((x) => x.id === id);
    if (!r) return;
    const next = { ...r.checklist, [key]: !r.checklist[key] };
    updateRelease(id, { checklist: next });
  }

  return (
    <div className="min-h-full">
      <Header onNew={openNew} onReset={() => resetToSeed()} />

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Not-mounted placeholder: keeps the first client render identical to
            the static prerender, avoiding a hydration mismatch on data that
            only exists on the client (localStorage + current Date). */}
        {!mounted ? (
          <div className="flex min-h-[240px] items-center justify-center rounded-lg border border-hairline-strong bg-surface">
            <span className="mono text-[11px] uppercase tracking-[0.2em] text-faint">
              Loading slate
            </span>
          </div>
        ) : (
        <>
        {/* Featured next release */}
        {featured ? (
          <div className="rise">
            <FeaturedHero
              release={featured}
              onOpen={(id) => setSelectedId(id)}
            />
          </div>
        ) : null}

        {/* Overview metrics */}
        <Metrics metrics={metrics} />

        {/* Filters */}
        <FilterBar
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(NO_FILTERS)}
          resultCount={visible.length}
          totalCount={releases.length}
        />

        {/* Release list */}
        <section aria-label="Releases">
          <div className="mb-3 flex items-center justify-between px-1">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Release list
            </h2>
            <span className="font-mono text-[11px] text-faint">
              Sorted by date
            </span>
          </div>

          {releases.length === 0 ? (
            <EmptyState
              kind="none"
              icon={Clapperboard}
              title="No releases yet"
              body="Start the slate by adding your first release — it will appear here with artwork, status and readiness."
              action={
                <button
                  type="button"
                  onClick={openNew}
                  className="rounded-md bg-amber px-4 py-2 text-[13px] font-medium text-[#181408] transition-colors hover:bg-amber-deep"
                >
                  Add a release
                </button>
              }
            />
          ) : visible.length === 0 ? (
            hasFilters(filters) ? (
              <EmptyState
                kind="filter"
                title="No matches"
                body="No releases match the current search and filters. Clear them to see the full slate."
                action={
                  <button
                    type="button"
                    onClick={() => setFilters(NO_FILTERS)}
                    className="rounded-md border border-hairline-strong bg-surface-2 px-4 py-2 text-[13px] text-paper transition-colors hover:bg-surface-3"
                  >
                    Clear filters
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
            <ul className="flex flex-col gap-1">
              {visible.map((r) =>
                isMobile ? (
                  <ReleaseRowMobile
                    key={r.id}
                    release={r}
                    onOpen={(id) => setSelectedId(id)}
                  />
                ) : (
                  <ReleaseRow
                    key={r.id}
                    release={r}
                    onOpen={(id) => setSelectedId(id)}
                    onEdit={openEdit}
                  />
                ),
              )}
            </ul>
          )}
        </section>
        </>
        )}

        {/* Footer status */}
        <footer className="flex flex-col items-start justify-between gap-2 border-t border-hairline-strong pt-4 sm:flex-row sm:items-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
            MOONSLATE · studio release management
          </span>
          <span
            className="font-mono text-[10px] text-faint"
            title={persistFailed ? "Unable to save to local storage" : "All changes saved to this browser"}
          >
            {persistFailed
              ? "⚠ Local save unavailable — changes are in memory only"
              : "All changes saved locally"}
          </span>
        </footer>
      </main>

      {/* Detail drawer */}
      {selected ? (
        <ReleaseDrawer
          key={selected.id}
          release={selected}
          onClose={() => setSelectedId(null)}
          onDelete={(id) => {
            deleteRelease(id);
            setSelectedId(null);
          }}
          onUpdateStatus={(id, status) =>
            updateRelease(id, { status })
          }
          onUpdateDate={(id, date) => updateRelease(id, { date })}
          onUpdateNotes={(id, notes) => updateRelease(id, { notes })}
          onToggleChecklist={toggleChecklist}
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

      {/* Toast for persistence failures */}
      {persistFailed ? (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-md border border-[#5a3030] bg-[#2a1a1a] px-3 py-2 font-mono text-[11px] text-[#e0a0a0]"
        >
          Local storage unavailable — changes are not being persisted.
        </div>
      ) : null}
    </div>
  );
}
