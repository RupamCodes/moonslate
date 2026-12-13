export type ReleaseType = "short-film" | "music-video" | "single" | "soundtrack";

export type ReleaseStatus =
  | "in-production"
  | "in-review"
  | "ready"
  | "scheduled"
  | "released";

export const RELEASE_TYPE_ORDER: ReleaseType[] = [
  "short-film",
  "music-video",
  "single",
  "soundtrack",
];

export const RELEASE_STATUS_ORDER: ReleaseStatus[] = [
  "in-production",
  "in-review",
  "ready",
  "scheduled",
  "released",
];

export type ChecklistKey =
  | "final-master"
  | "artwork"
  | "metadata"
  | "distribution"
  | "promotional-assets";

export const CHECKLIST_ORDER: ChecklistKey[] = [
  "final-master",
  "artwork",
  "metadata",
  "distribution",
  "promotional-assets",
];

export type ChecklistState = Record<ChecklistKey, boolean>;

export interface Release {
  id: string;
  title: string;
  type: ReleaseType;
  status: ReleaseStatus;
  /** ISO date, yyyy-mm-dd (local). */
  date: string;
  notes: string;
  checklist: ChecklistState;
  /** Deterministic seed for generated cover artwork. */
  seed: number;
  createdAt: string;
  updatedAt: string;
}

export type NewReleaseInput = Pick<
  Release,
  "title" | "type" | "status" | "date" | "notes"
>;
