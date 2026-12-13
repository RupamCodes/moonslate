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
  "in-production": { label: "In Production", color: "#8A9099" },
  "in-review": { label: "In Review", color: "#6FA9A3" },
  ready: { label: "Ready", color: "#C6A15B" },
  scheduled: { label: "Scheduled", color: "#D97A4C" },
  released: { label: "Released", color: "#86B073" },
};

export const TYPE_META: Record<ReleaseType, MetaEntry> = {
  "short-film": { label: "Short Film", color: "#D6A34D" },
  "music-video": { label: "Music Video", color: "#B5736A" },
  single: { label: "Single", color: "#6FA9A3" },
  soundtrack: { label: "Soundtrack", color: "#8A8FB0" },
};

export const CHECKLIST_META: Record<ChecklistKey, string> = {
  "final-master": "Final master",
  artwork: "Artwork",
  metadata: "Metadata",
  distribution: "Distribution",
  "promotional-assets": "Promotional assets",
};
