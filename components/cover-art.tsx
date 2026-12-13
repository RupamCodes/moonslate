import { type CSSProperties } from "react";
import { TYPE_META } from "@/lib/meta";
import type { ReleaseType } from "@/lib/types";

// Deterministic mapping from seed values to unique artwork files
// ensures each sample release gets distinct artwork.
const SEED_TO_ARTWORK: Record<number, string> = {
  // short-films
  0x4b21: "/artwork/short-film-01.svg", // Lunar Drift
  0xa1f0: "/artwork/short-film-02.svg", // After the Signal
  0x1f9e: "/artwork/short-film-03.svg", // The Quiet Engine
  // music-videos
  0x9c77: "/artwork/music-video-01.svg", // Static Bloom
  0x5c1b: "/artwork/music-video-02.svg", // Meridian
  0x8b3d: "/artwork/music-video-03.svg", // Night Ferry
  // singles
  0x33aa: "/artwork/single-01.svg", // Hollow Orbit
  0x2e66: "/artwork/single-02.svg", // Glasshouse
  // soundtracks
  0x7d02: "/artwork/soundtrack-01.svg", // Terraform
  0xd04c: "/artwork/soundtrack-02.svg", // Pale Comets
};

// Default mapping by type for new releases
const TYPE_ARTWORK: Record<ReleaseType, readonly string[]> = {
  "short-film": [
    "/artwork/short-film-01.svg",
    "/artwork/short-film-02.svg",
    "/artwork/short-film-03.svg",
    "/artwork/short-film-04.svg",
    "/artwork/short-film-05.svg",
  ],
  "music-video": [
    "/artwork/music-video-01.svg",
    "/artwork/music-video-02.svg",
    "/artwork/music-video-03.svg",
    "/artwork/music-video-04.svg",
    "/artwork/music-video-05.svg",
    "/artwork/music-video-06.svg",
  ],
  single: [
    "/artwork/single-01.svg",
    "/artwork/single-02.svg",
    "/artwork/single-03.svg",
    "/artwork/single-04.svg",
    "/artwork/single-05.svg",
  ],
  soundtrack: [
    "/artwork/soundtrack-01.svg",
    "/artwork/soundtrack-02.svg",
    "/artwork/soundtrack-03.svg",
    "/artwork/soundtrack-04.svg",
    "/artwork/soundtrack-05.svg",
  ],
};

export function resolveArtworkSrc(seed: number, type: ReleaseType): string {
  const artworkPaths = TYPE_ARTWORK[type];
  return (
    SEED_TO_ARTWORK[seed] ??
    artworkPaths[Math.abs(seed) % artworkPaths.length]
  );
}

export interface CoverArtProps {
  seed: number;
  type: ReleaseType;
  title: string;
  className?: string;
  style?: CSSProperties;
}

export function CoverArt({
  seed,
  type,
  title,
  className = "",
  style,
}: CoverArtProps) {
  const meta = TYPE_META[type];
  const src = resolveArtworkSrc(seed, type);

  return (
    <img
      src={src}
      alt={`${title} — ${meta.label} cover artwork`}
      className={`object-cover ${className}`}
      style={style}
      decoding="async"
    />
  );
}
