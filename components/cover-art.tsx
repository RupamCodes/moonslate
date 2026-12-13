import { useId, type CSSProperties } from "react";
import { mulberry32 } from "@/lib/helpers";
import { TYPE_META } from "@/lib/meta";
import type { ReleaseType } from "@/lib/types";

const W = 1200;
const H = 800;

/** Base hue families per release type (muted, cinematic). */
const TYPE_HUE: Record<ReleaseType, number> = {
  "short-film": 33, // amber dusk
  "music-video": 322, // magenta
  single: 172, // teal
  soundtrack: 258, // violet
};

function hsl(h: number, s: number, l: number, a = 1): string {
  return `hsl(${Math.round(h)} ${Math.round(s)}% ${Math.round(l)}% / ${a})`;
}

function motifHorizon(rnd: () => number, accent: number): string {
  const horizon = H * (0.44 + rnd() * 0.2);
  const cx = W * (0.3 + rnd() * 0.4);
  const cy = horizon - 40 - rnd() * 160;
  const bodyR = 70 + rnd() * 130;
  const rings = 3 + Math.floor(rnd() * 4);
  let ring = "";
  for (let i = 1; i <= rings; i += 1) {
    ring += `<circle cx="${cx}" cy="${cy}" r="${bodyR + i * 62}" fill="none" stroke="${hsl(
      accent,
      42,
      34,
      0.12 + 0.06 * (rings - i),
    )}" stroke-width="1"/>`;
  }
  const peaks = 5 + Math.floor(rnd() * 4);
  let ridge = `M0 ${H}`;
  for (let i = 0; i <= peaks; i += 1) {
    const x = (W / peaks) * i;
    const y = horizon + (i % 2 === 0 ? -10 - rnd() * 60 : 10 + rnd() * 20);
    ridge += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  ridge += ` L${W} ${H} Z`;
  return `
    <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${bodyR.toFixed(1)}" fill="${hsl(
      accent,
      58,
      40,
      0.92,
    )}"/>
    <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${bodyR.toFixed(1)}" fill="${hsl(
      accent,
      70,
      30,
      0.55,
    )}" clip-path="inset(0 0 50% 0)"/>
    ${ring}
    <path d="${ridge}" fill="${hsl(accent, 30, 9)}"/>
    <rect x="0" y="${horizon.toFixed(1)}" width="${W}" height="${(
      H - horizon
    ).toFixed(1)}" fill="${hsl(accent, 26, 12)}" opacity="0.55"/>
    <line x1="0" y1="${horizon.toFixed(1)}" x2="${W}" y2="${horizon.toFixed(1)}" stroke="${hsl(
      accent,
      55,
      45,
      0.5,
    )}" stroke-width="1.5"/>
  `;
}

function motifWaves(rnd: () => number, accent: number): string {
  const bands = 6 + Math.floor(rnd() * 4);
  const amp = 26 + rnd() * 40;
  let out = "";
  for (let b = 0; b < bands; b += 1) {
    const yBase = H * 0.3 + (b / bands) * (H * 0.62);
    const freq = 2 + rnd() * 2;
    let d = `M-20 ${yBase.toFixed(1)}`;
    for (let i = 0; i <= 24; i += 1) {
      const x = -20 + (W + 40) * (i / 24);
      const y =
        yBase +
        Math.sin((i / 24) * Math.PI * 2 * freq + b * 0.7) * amp * (0.5 + b / 10);
      d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    out += `<path d="${d}" fill="none" stroke="${hsl(
      accent,
      45,
      30 + b * 3,
      0.16 + b * 0.04,
    )}" stroke-width="${1 + b * 0.5}"/>`;
  }
  const cx = W * (0.4 + rnd() * 0.2);
  out += `<circle cx="${cx.toFixed(1)}" cy="${(H * 0.34).toFixed(1)}" r="${(
    90 + rnd() * 80
  ).toFixed(1)}" fill="${hsl(accent, 60, 46, 0.85)}"/>`;
  return out;
}

function motifOrbit(rnd: () => number, accent: number): string {
  const cx = W * 0.5;
  const cy = H * 0.5;
  let out = `<circle cx="${cx}" cy="${cy}" r="${(120 + rnd() * 80).toFixed(
    0,
  )}" fill="${hsl(accent, 55, 44)}"/>`;
  const rings = 3 + Math.floor(rnd() * 3);
  for (let i = 1; i <= rings; i += 1) {
    const rx = 180 + i * (90 + rnd() * 40);
    const ry = rx * (0.34 + rnd() * 0.12);
    const rot = -18 + rnd() * 36;
    const sat = rnd();
    out += `<g transform="rotate(${rot.toFixed(0)} ${cx} ${cy})">
      <ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(
      0,
    )}" fill="none" stroke="${hsl(accent, 40, 36, 0.22 + i * 0.05)}" stroke-width="1.2"/>
      <circle cx="${(cx + rx).toFixed(0)}" cy="${cy}" r="${(4 + sat * 6).toFixed(
      0,
    )}" fill="${hsl(accent, 70, 55, 0.9)}"/>
    </g>`;
  }
  // starfield
  let stars = "";
  for (let i = 0; i < 40; i += 1) {
    stars += `<circle cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * H).toFixed(
      0,
    )}" r="${(0.6 + rnd() * 1.6).toFixed(1)}" fill="${hsl(
      accent,
      30,
      70,
      0.25 + rnd() * 0.4,
    )}"/>`;
  }
  return stars + out;
}

function motifBeam(rnd: () => number, accent: number): string {
  const angle = -30 + rnd() * 60;
  const cx = W * 0.5;
  const cy = H * 0.5;
  let out = `<circle cx="${(W * 0.5 + (rnd() - 0.5) * W * 0.2).toFixed(0)}" cy="${(
    H * 0.5 + (rnd() - 0.5) * H * 0.2
  ).toFixed(0)}" r="${(160 + rnd() * 120).toFixed(0)}" fill="${hsl(
    accent,
    40,
    26,
  )}"/>`;
  for (let i = 0; i < 5; i += 1) {
    out += `<rect x="-40" y="${cy - 140 + i * 58}" width="${W + 80}" height="${
      20 + rnd() * 30
    }" fill="${hsl(accent, 55, 38, 0.1 + i * 0.06)}" transform="rotate(${angle} ${cx} ${cy})"/>`;
  }
  return out;
}

const MOTIFS = [motifHorizon, motifWaves, motifOrbit, motifBeam];

export interface CoverArtProps {
  seed: number;
  type: ReleaseType;
  title: string;
  /** Render with or without the wordmark caption. */
  caption?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function CoverArt({ seed, type, title, caption = true, className, style }: CoverArtProps) {
  const uid = useId().replace(/[:]/g, "");
  const rnd = mulberry32(seed * 2654435761 + 0x9e3779b9);
  const accent = TYPE_HUE[type] + (rnd() - 0.5) * 24;
  const motif = MOTIFS[Math.floor(rnd() * MOTIFS.length)];
  const meta = TYPE_META[type];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      style={style}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${title} — ${meta.label} cover artwork`}
      shapeRendering="geometricPrecision"
    >
      <defs>
        <filter id={`grain${uid}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves={2}
            seed={seed % 1000}
            stitchTiles="stitch"
            result="n"
          />
          <feColorMatrix
            in="n"
            type="saturate"
            values="0"
            result="mono"
          />
          <feComponentTransfer in="mono">
            <feFuncA type="linear" slope="0.06" intercept="0" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="over" />
        </filter>
        <radialGradient id={`vignette${uid}`} cx="50%" cy="42%" r="78%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
        <linearGradient id={`field${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={hsl(accent, 30, 12)} />
          <stop offset="100%" stopColor={hsl(accent, 34, 6)} />
        </linearGradient>
      </defs>

      <rect width={W} height={H} fill={`url(#field${uid})`} />
      <g filter={`url(#grain${uid})`}>
        <rect width={W} height={H} fill={hsl(accent, 24, 16)} />
      </g>
      <g>{motif(rnd, accent)}</g>
      <rect width={W} height={H} fill={`url(#vignette${uid})`} />

      {/* Fine frame */}
      <rect
        x="18"
        y="18"
        width={W - 36}
        height={H - 36}
        fill="none"
        stroke={hsl(accent, 20, 60, 0.28)}
        strokeWidth="1"
      />

      {caption && (
        <g>
          <rect x="34" y={H - 96} width="4" height="56" fill={meta.color} />
          <text
            x="56"
            y={H - 70}
            fill="rgba(242,239,232,0.55)"
            fontFamily="ui-monospace, monospace"
            fontSize="16"
            letterSpacing="3"
          >
            {meta.label.toUpperCase()}
          </text>
          <text
            x="56"
            y={H - 44}
            fill="#f2efe8"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="30"
            fontWeight="600"
            letterSpacing="0.5"
          >
            {title.length > 22 ? `${title.slice(0, 22)}…` : title}
          </text>
        </g>
      )}
    </svg>
  );
}
