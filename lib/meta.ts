import type {
  ChecklistKey,
  ReleaseStatus,
  ReleaseType,
} from "./types";

export interface MetaEntry {
  label: string;
  /** Tailwind-friendly accent color (hex). */
  color: string;
}

export const STATUS_META: Record<ReleaseStatus, MetaEntry> = {
  "in-production": { label: "In Production", color: "#98A0AD" },
  "in-review": { label: "In Review", color: "#6FBDB5" },
  ready: { label: "Ready", color: "#D8B268" },
  scheduled: { label: "Scheduled", color: "#E68859" },
  released: { label: "Released", color: "#8CC27A" },
};

export const TYPE_META: Record<ReleaseType, MetaEntry> = {
  "short-film": { label: "Short Film", color: "#E2AE52" },
  "music-video": { label: "Music Video", color: "#D4847A" },
  single: { label: "Single", color: "#6FBDB5" },
  soundtrack: { label: "Soundtrack", color: "#9CA7E6" },
};

export const CHECKLIST_META: Record<ChecklistKey, string> = {
  "final-master": "Final master",
  artwork: "Artwork",
  metadata: "Metadata",
  distribution: "Distribution",
  "promotional-assets": "Promotional assets",
};

export const CHECKLIST_SHORT: Record<ChecklistKey, string> = {
  "final-master": "Master",
  artwork: "Art",
  metadata: "Meta",
  distribution: "Dist",
  "promotional-assets": "Promo",
};
