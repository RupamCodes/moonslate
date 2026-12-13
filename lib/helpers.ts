import {
  CHECKLIST_ORDER,
  RELEASE_STATUS_ORDER,
  type ChecklistKey,
  type ChecklistState,
  type Release,
  type ReleaseStatus,
} from "./types";
import { CHECKLIST_META, STATUS_META } from "./meta";

/** Deterministic PRNG (mulberry32). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function isoDaysFromNow(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return toIso(d);
}

export function toIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function parseIso(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function todayIso(): string {
  return toIso(new Date());
}

export function formatDate(iso: string): string {
  const d = parseIso(iso);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(d);
}

export function formatShortDate(iso: string): string {
  const d = parseIso(iso);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(d);
}

export function relativeLabel(iso: string): string {
  const today = parseIso(todayIso());
  const target = parseIso(iso);
  const dayMs = 86_400_000;
  const diff = Math.round((target.getTime() - today.getTime()) / dayMs);

  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";

  if (diff > 0) {
    return `In ${diff} days`;
  }

  const past = -diff;
  if (past < 14) return `${past} days ago`;
  const weeks = Math.round(past / 7);
  if (past < 45) return `${weeks} wk ago`;
  const months = Math.round(past / 30);
  if (months < 12) return `${months} mo ago`;
  const years = Math.round(past / 365);
  return `${years} yr ago`;
}

/** Status is considered "upcoming" when not yet released. */
export function isUpcomingStatus(s: ReleaseStatus): boolean {
  return s !== "released";
}

/**
 * Date-based view classification — the single source of truth shared by the
 * metrics and the Upcoming/Past filter tabs so their counts always agree:
 * upcoming = dated today or later, past = dated before today.
 */
export function isFutureDated(r: Release): boolean {
  return r.date >= todayIso();
}

export function isPastDated(r: Release): boolean {
  return r.date < todayIso();
}

/** Unreleased but its date has passed — clearly distinct from merely "past". */
export function isOverdue(r: Release): boolean {
  return r.status !== "released" && isPastDated(r);
}

export function checklistDone(c: ChecklistState): number {
  return CHECKLIST_ORDER.filter((k) => c[k]).length;
}

export function missingChecklistItems(c: ChecklistState): ChecklistKey[] {
  return CHECKLIST_ORDER.filter((k) => !c[k]);
}

export function missingDeliverableSummary(c: ChecklistState): string {
  const missing = missingChecklistItems(c);
  if (missing.length === 0) return "All deliverables cleared";
  if (missing.length === 1) return `Missing ${CHECKLIST_META[missing[0]].toLowerCase()}`;
  if (missing.length === 2) {
    return `Missing ${CHECKLIST_META[missing[0]].toLowerCase()} & ${CHECKLIST_META[missing[1]].toLowerCase()}`;
  }
  return `${missing.length} deliverables pending`;
}

export function readinessPct(c: ChecklistState): number {
  return Math.round((checklistDone(c) / CHECKLIST_ORDER.length) * 100);
}

export function needsAttention(r: Release): boolean {
  if (r.status === "released") return false;
  if (isOverdue(r)) return true;
  if (r.status === "in-production") return checklistDone(r.checklist) < 1;
  // in-review / ready / scheduled: flag if less than fully ready
  return readinessPct(r.checklist) < 100;
}

export function upcomingRelease(releases: Release[]): Release | null {
  const candidates = releases.filter((r) => r.status !== "released");
  if (candidates.length === 0) return null;
  const sorted = [...candidates].sort(
    (a, b) => parseIso(a.date).getTime() - parseIso(b.date).getTime(),
  );
  const next = sorted.find((r) => isFutureDated(r));
  return next ?? sorted[0] ?? null;
}

export function statusRank(s: ReleaseStatus): number {
  return RELEASE_STATUS_ORDER.indexOf(s);
}

export function sortedReleases(releases: Release[]): Release[] {
  return [...releases].sort((a, b) => {
    const da = parseIso(a.date).getTime();
    const db = parseIso(b.date).getTime();
    if (da !== db) return da - db;
    // Earlier status rank first (in-production -> released)
    const ra = statusRank(a.status);
    const rb = statusRank(b.status);
    if (ra !== rb) return ra - rb;
    return a.title.localeCompare(b.title);
  });
}

export function slateCode(seed: number): string {
  const hex = Math.abs(Math.floor(seed))
    .toString(16)
    .toUpperCase()
    .padStart(4, "0")
    .slice(-4);
  return `SL-${hex}`;
}

export interface Metrics {
  total: number;
  upcoming: number;
  past: number;
  ready: number;
  attention: number;
  overdue: number;
  missingDeliverables: number;
  released: number;
  byStatus: Record<ReleaseStatus, number>;
}

export function computeMetrics(releases: Release[]): Metrics {
  let upcoming = 0;
  let past = 0;
  let ready = 0;
  let attention = 0;
  let overdue = 0;
  let missingDeliverables = 0;
  let released = 0;
  const byStatus: Record<ReleaseStatus, number> = {
    "in-production": 0,
    "in-review": 0,
    ready: 0,
    scheduled: 0,
    released: 0,
  };

  for (const r of releases) {
    byStatus[r.status] += 1;
    // Same date-based predicates as the Upcoming/Past tabs so counts always agree.
    if (isFutureDated(r)) upcoming += 1;
    else past += 1;

    if (r.status === "released") {
      released += 1;
      continue;
    }
    if (r.status === "ready") ready += 1;
    if (isOverdue(r)) overdue += 1;
    if (needsAttention(r)) attention += 1;
    missingDeliverables += missingChecklistItems(r.checklist).length;
  }

  return {
    total: releases.length,
    upcoming,
    past,
    ready,
    attention,
    overdue,
    missingDeliverables,
    released,
    byStatus,
  };
}

export function makeId(): string {
  return `rel_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function randomSeed(): number {
  return Math.floor(Math.random() * 0xffffff);
}

export function emptyChecklist(): ChecklistState {
  return {
    "final-master": false,
    artwork: false,
    metadata: false,
    distribution: false,
    "promotional-assets": false,
  };
}

export const STATUS_LABEL = STATUS_META;
