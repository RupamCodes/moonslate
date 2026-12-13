import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CHECKLIST_ORDER,
  RELEASE_STATUS_ORDER,
  RELEASE_TYPE_ORDER,
  type NewReleaseInput,
  type Release,
  type ReleaseStatus,
  type ReleaseType,
} from "@/lib/types";
import { SEED_RELEASES } from "@/lib/seed";
import {
  emptyChecklist,
  makeId,
  randomSeed,
} from "@/lib/helpers";

const STORAGE_KEY = "moonslate.releases.v1";
const MAX_RETRIES = 3;

function isStatus(v: unknown): v is ReleaseStatus {
  return typeof v === "string" && RELEASE_STATUS_ORDER.includes(v as ReleaseStatus);
}
function isType(v: unknown): v is ReleaseType {
  return typeof v === "string" && RELEASE_TYPE_ORDER.includes(v as ReleaseType);
}
function isIsoDate(v: unknown): v is string {
  return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
}

function normalizeChecklist(v: unknown): Release["checklist"] {
  const base = emptyChecklist();
  if (v && typeof v === "object") {
    for (const k of CHECKLIST_ORDER) {
      const val = (v as Record<string, unknown>)[k];
      if (typeof val === "boolean") base[k] = val;
    }
  }
  return base;
}

function sanitizeRelease(r: unknown): Release | null {
  if (!r || typeof r !== "object") return null;
  const o = r as Record<string, unknown>;
  if (typeof o.title !== "string" || o.title.trim() === "") return null;
  if (!isType(o.type)) return null;
  if (!isStatus(o.status)) return null;
  if (!isIsoDate(o.date)) return null;
  return {
    id: typeof o.id === "string" ? o.id : makeId(),
    title: o.title.trim(),
    type: o.type,
    status: o.status,
    date: o.date,
    notes: typeof o.notes === "string" ? o.notes : "",
    checklist: normalizeChecklist(o.checklist),
    seed:
      typeof o.seed === "number" && Number.isFinite(o.seed)
        ? Math.abs(Math.floor(o.seed))
        : randomSeed(),
    createdAt:
      typeof o.createdAt === "string" ? o.createdAt : new Date().toISOString(),
    updatedAt:
      typeof o.updatedAt === "string" ? o.updatedAt : new Date().toISOString(),
  };
}

function loadReleases(): Release[] {
  if (typeof window === "undefined") return SEED_RELEASES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw == null) return SEED_RELEASES;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return SEED_RELEASES;
    const cleaned = parsed
      .map(sanitizeRelease)
      .filter((r): r is Release => r !== null);
    // Recover gracefully: if storage was empty/corrupt, fall back to seeds so
    // the dashboard always has a meaningful initial state.
    return cleaned.length > 0 ? cleaned : SEED_RELEASES;
  } catch {
    return SEED_RELEASES;
  }
}

function persist(releases: Release[]): boolean {
  for (let attempt = 0; attempt < MAX_RETRIES; attempt += 1) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(releases));
      return true;
    } catch {
      try {
        const idx = releases.findIndex((r) => JSON.stringify(r).length > 0);
        if (idx >= 0) releases.splice(idx, 1);
      } catch {
        return false;
      }
    }
  }
  return false;
}

export interface UseReleases {
  releases: Release[];
  addRelease: (input: NewReleaseInput) => Release;
  updateRelease: (id: string, patch: Partial<Release>) => void;
  deleteRelease: (id: string) => void;
  resetToSeed: () => void;
  persistFailed: boolean;
}

export function useReleases(): UseReleases {
  const [releases, setReleases] = useState<Release[]>(() => loadReleases());
  const [persistFailed, setPersistFailed] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    // Defer initial write until after mount so we never overwrite storage
    // before the browser has restored prior state.
    if (!hydrated.current) {
      hydrated.current = true;
      setPersistFailed(!persist(releases));
      return;
    }
    setPersistFailed(!persist(releases));
  }, [releases]);

  const addRelease = useCallback((input: NewReleaseInput) => {
    const now = new Date().toISOString();
    const release: Release = {
      ...input,
      id: makeId(),
      notes: input.notes,
      checklist: emptyChecklist(),
      seed: randomSeed(),
      createdAt: now,
      updatedAt: now,
    };
    setReleases((prev) => [release, ...prev]);
    return release;
  }, []);

  const updateRelease = useCallback((id: string, patch: Partial<Release>) => {
    setReleases((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              ...patch,
              updatedAt: new Date().toISOString(),
            }
          : r,
      ),
    );
  }, []);

  const deleteRelease = useCallback((id: string) => {
    setReleases((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const resetToSeed = useCallback(() => {
    setReleases(SEED_RELEASES);
  }, []);

  return useMemo(
    () => ({
      releases,
      addRelease,
      updateRelease,
      deleteRelease,
      resetToSeed,
      persistFailed,
    }),
    [releases, addRelease, updateRelease, deleteRelease, resetToSeed, persistFailed],
  );
}
