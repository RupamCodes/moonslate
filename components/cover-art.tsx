import { type CSSProperties } from "react";
import { TYPE_META } from "@/lib/meta";
import type { ReleaseType } from "@/lib/types";

const ARTWORK_MAP: Record<ReleaseType, string[]> = {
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
  ],
  single: [
    "/artwork/single-01.svg",
    "/artwork/single-02.svg",
    "/artwork/single-03.svg",
    "/artwork/single-04.svg",
  ],
  soundtrack: [
    "/artwork/soundtrack-01.svg",
    "/artwork/soundtrack-02.svg",
    "/artwork/soundtrack-03.svg",
    "/artwork/soundtrack-04.svg",
  ],
};

export interface CoverArtProps {
  seed: number;
  type: ReleaseType;
  title: string;
  className?: string;
  style?: CSSProperties;
}

export function CoverArt({ seed, type, title, className, style }: CoverArtProps) {
  const artworkPaths = ARTWORK_MAP[type];
  const index = Math.abs(seed) % artworkPaths.length;
  const src = artworkPaths[index];
  const meta = TYPE_META[type];

  return (
    <img
      src={src}
      alt={`${title} — ${meta.label} cover artwork`}
      className={className}
      style={style}
      loading="lazy"
    />
  );
}