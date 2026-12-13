import { useId, type CSSProperties } from "react";
import { mulberry32 } from "@/lib/helpers";
import { TYPE_META } from "@/lib/meta";
import type { ReleaseType } from "@/lib/types";

const W = 1200;
const H = 800;

/** Base hue per release type — the palette identity of each discipline. */
const TYPE_HUE: Record<ReleaseType, number> = {
  "short-film": 34, // amber dusk
  "music-video": 324, // magenta
  single: 174, // teal
  soundtrack: 258, // violet
};

function hsl(h: number, s: number, l: number, a = 1): string {
  const hh = Math.round((((h % 360) + 360) % 360));
  return `hsl(${hh} ${Math.round(s)}% ${Math.round(l)}% / ${a})`;
}

/** Seeded uniform in [min, max]. */
function jr(rnd: () => number, min: number, max: number): number {
  return min + rnd() * (max - min);
}

interface MotifResult {
  defs: string;
  back: string; // stars, grid, ambient
  main: string; // strong subjects
  front: string; // light accents, scope lines
}

/* ——— Eclipse: planet on a horizon over still water ——— */
function motifEclipse(rnd: () => number, hue: number, uid: string): MotifResult {
  const horizon = H * 0.56;
  const cx = W * jr(rnd, 0.36, 0.64);
  const R = W * 0.21 * jr(rnd, 0.85, 1.15);

  let stars = "";
  for (let i = 0; i < 6; i += 1) {
    stars += `<circle cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * horizon * 0.7).toFixed(0)}" r="${jr(rnd, 1.5, 3.5).toFixed(1)}" fill="${hsl(hue, 30, 88, 0.25 + rnd() * 0.5)}"/>`;
  }

  const bright = hsl(hue, 62, 58, 0.9);
  let reflections = "";
  for (let i = 0; i < 5; i += 1) {
    const w = R * 2 * (0.62 - i * 0.11);
    const y = horizon + 26 + i * 34;
    reflections += `<rect x="${(cx - w / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="5" rx="2.5" fill="${hsl(
      hue,
      60,
      62,
      0.34 - i * 0.055,
    )}"/>`;
  }

  const px = jr(rnd, 0.86, 1.04);
  const py = jr(rnd, 0.86, 1.04);
  // Foreground ridge silhouette
  const peaks = 9;
  let ridge = `M0 ${H}`;
  for (let i = 0; i <= peaks; i += 1) {
    const x = (W / peaks) * i;
    const y = H - (i % 2 === 0 ? jr(rnd, 40, 90) : jr(rnd, 8, 26));
    ridge += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  ridge += ` L${W} ${H} Z`;

  return {
    defs: `
      <radialGradient id="disc${uid}" cx="${(0.5 * px).toFixed(3)}" cy="${(0.5 * py).toFixed(3)}" r="0.72">
        <stop offset="0%" stop-color="${hsl(hue, 44, 50)}"/>
        <stop offset="62%" stop-color="${hsl(hue, 48, 32)}"/>
        <stop offset="100%" stop-color="${hsl(hue, 56, 16)}"/>
      </radialGradient>
      <linearGradient id="sea${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${hsl(hue, 34, 9)}"/>
        <stop offset="100%" stop-color="${hsl(hue, 40, 5)}"/>
      </linearGradient>`,
    back: stars,
    main: `
      <circle cx="${cx.toFixed(1)}" cy="${(horizon - R * 0.28).toFixed(1)}" r="${R.toFixed(1)}" fill="url(#disc${uid})"/>
      <path d="M ${cx - R * 0.74} ${(horizon - R * 0.28 - R * 0.4).toFixed(1)} A ${R} ${R} 0 0 1 ${cx + R * 0.28} ${(horizon - R * 0.28 - R * 0.96).toFixed(1)}" fill="none" stroke="${bright}" stroke-width="7" stroke-linecap="round" opacity="0.75"/>
      <rect x="0" y="${horizon.toFixed(1)}" width="${W}" height="${(H - horizon).toFixed(1)}" fill="url(#sea${uid})"/>
      <line x1="0" y1="${horizon.toFixed(1)}" x2="${W}" y2="${horizon.toFixed(1)}" stroke="${bright}" stroke-width="2" opacity="0.55"/>
      ${reflections}
      <path d="${ridge}" fill="${hsl(hue, 24, 5)}"/>`,
    front: "",
  };
}

/* ——— Signal: light over layered waveforms ——— */
function motifSignal(rnd: () => number, hue: number, uid: string): MotifResult {
  const moonX = W * jr(rnd, 0.6, 0.74);
  const moonY = H * jr(rnd, 0.22, 0.3);
  const moonR = jr(rnd, 56, 84);
  const bands = 5;
  const freq = jr(rnd, 1.2, 2.1);
  const phase0 = rnd() * Math.PI * 2;
  const amp = jr(rnd, 26, 42);

  let ribbons = "";
  for (let b = 0; b < bands; b += 1) {
    const yBase = H * 0.44 + (b / (bands - 1)) * (H * 0.3);
    const phase = phase0 + b * 0.85;
    const thick = 20 + b * 3;
    const light = 62 - b * 9;
    let top = "";
    let bottom = "";
    const step = 28;
    for (let i = 0; i <= step; i += 1) {
      const x = (W / step) * i;
      const y = yBase + Math.sin((i / step) * Math.PI * 2 * freq + phase) * amp;
      top += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
      const y2 = y + thick;
      bottom = `L${x.toFixed(1)} ${y2.toFixed(1)} ${bottom}`;
    }
    ribbons += `<path d="${top} ${bottom}Z" fill="${hsl(
      hue,
      52,
      light,
      0.95 - b * 0.08,
    )}"/>`;
  }

  // Equalizer ticks along the base — a quiet technical signature
  let ticks = "";
  const tickCount = 24;
  for (let i = 0; i < tickCount; i += 1) {
    const x = 60 + (i * (W - 120)) / (tickCount - 1);
    const th = 10 + Math.abs(Math.sin((i / tickCount) * Math.PI * 2 * freq + phase0)) * 30;
    ticks += `<line x1="${x.toFixed(1)}" y1="${H - 56}" x2="${x.toFixed(1)}" y2="${(H - 56 - th).toFixed(1)}" stroke="${hsl(
      hue,
      30,
      82,
      0.3,
    )}" stroke-width="3"/>`;
  }

  return {
    defs: `
      <radialGradient id="disc${uid}" cx="0.42" cy="0.38" r="0.8">
        <stop offset="0%" stop-color="${hsl(hue, 66, 66)}"/>
        <stop offset="70%" stop-color="${hsl(hue, 58, 48)}"/>
        <stop offset="100%" stop-color="${hsl(hue, 56, 30)}"/>
      </radialGradient>`,
    back: "",
    main: `
      <circle cx="${moonX.toFixed(1)}" cy="${moonY.toFixed(1)}" r="${moonR.toFixed(1)}" fill="url(#disc${uid})"/>
      ${ribbons}
      ${ticks}`,
    front: `<circle cx="${moonX.toFixed(1)}" cy="${moonY.toFixed(1)}" r="${(moonR + 22).toFixed(1)}" fill="none" stroke="${hsl(
      hue,
      60,
      62,
      0.28,
    )}" stroke-width="2"/>`,
  };
}

/* ——— Orbit: star system ——— */
function motifOrbit(rnd: () => number, hue: number, uid: string): MotifResult {
  const cx = W * 0.5;
  const cy = H * 0.48;
  const tilt = jr(rnd, -20, -8);
  const orbitN = 3;
  let rings = "";
  let planets = "";
  for (let i = 0; i < orbitN; i += 1) {
    const rx = 190 + i * 120 + jr(rnd, -20, 40);
    const ry = rx * jr(rnd, 0.26, 0.34);
    rings += `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="none" stroke="${
      i === 0 ? hsl(hue, 50, 60, 0.55) : "rgba(242,239,232,0.2)"
    }" stroke-width="${i === 0 ? 4 : 2.5}" transform="rotate(${tilt.toFixed(0)} ${cx} ${cy})"/>`;
    // A planet on the ring
    const ang = rnd() * Math.PI * 2;
    const px = cx + Math.cos(ang) * rx;
    const py = cy + Math.sin(ang) * ry;
    const dark = i % 2 === 0;
    const pr = jr(rnd, 12, 30);
    planets += `<circle cx="${(px * Math.cos((tilt * Math.PI) / 180) + 0).toFixed(0)}" cy="${py.toFixed(0)}" r="${pr.toFixed(0)}" fill="${
      dark ? hsl(hue, 26, 8) : hsl(hue, 62, 58)
    }" transform="rotate(${tilt.toFixed(0)} ${cx} ${cy})"/>`;
  }

  let stars = "";
  for (let i = 0; i < 26; i += 1) {
    stars += `<circle cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * H * 0.7).toFixed(0)}" r="${jr(rnd, 1.2, 3.2).toFixed(1)}" fill="${hsl(
      hue,
      20,
      90,
      0.2 + rnd() * 0.5,
    )}"/>`;
  }

  return {
    defs: `
      <radialGradient id="disc${uid}" cx="0.4" cy="0.35" r="0.9">
        <stop offset="0%" stop-color="${hsl(hue, 70, 78)}"/>
        <stop offset="55%" stop-color="${hsl(hue, 62, 58)}"/>
        <stop offset="100%" stop-color="${hsl(hue, 58, 40)}"/>
      </radialGradient>`,
    back: stars,
    main: `
      ${rings}
      <circle cx="${cx}" cy="${cy}" r="52" fill="url(#disc${uid})"/>
      ${planets}`,
    front: `<circle cx="${cx}" cy="${cy}" r="86" fill="none" stroke="${hsl(
      hue,
      60,
      66,
      0.35,
    )}" stroke-width="2"/>`,
  };
}

/* ——— Aperture: light through a dark lens ——— */
function motifAperture(rnd: () => number, hue: number, uid: string): MotifResult {
  const angle = jr(rnd, -36, -16);
  const cx = W * 0.5;
  const cy = H * 0.5;
  const discR = W * jr(rnd, 0.14, 0.19);
  const discX = W * jr(rnd, 0.42, 0.58);
  const discY = H * jr(rnd, 0.42, 0.55);

  let grid = "";
  for (let x = 100; x < W; x += 100) {
    grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="rgba(242,239,232,0.045)" stroke-width="1"/>`;
  }
  for (let y = 100; y < H; y += 100) {
    grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="rgba(242,239,232,0.035)" stroke-width="1"/>`;
  }

  const bars = [
    { h: jr(rnd, 60, 90), a: 0.5, off: -260 },
    { h: jr(rnd, 44, 70), a: 0.32, off: -120 },
    { h: jr(rnd, 34, 54), a: 0.2, off: 40 },
    { h: jr(rnd, 24, 40), a: 0.14, off: 170 },
  ];
  let beams = "";
  for (const b of bars) {
    beams += `<rect x="-160" y="${(cy + b.off - b.h / 2).toFixed(1)}" width="${W + 320}" height="${b.h.toFixed(1)}" fill="${hsl(
      hue,
      72,
      74,
      b.a,
    )}" transform="rotate(${angle.toFixed(1)} ${cx} ${cy})"/>`;
  }

  return {
    defs: `
      <radialGradient id="disc${uid}" cx="0.38" cy="0.34" r="0.85">
        <stop offset="0%" stop-color="${hsl(hue, 26, 13)}"/>
        <stop offset="100%" stop-color="${hsl(hue, 30, 6)}"/>
      </radialGradient>`,
    back: grid,
    main: `
      ${beams}
      <circle cx="${discX.toFixed(0)}" cy="${discY.toFixed(0)}" r="${discR.toFixed(0)}" fill="url(#disc${uid})" stroke="${hsl(
      hue,
      50,
      55,
      0.4,
    )}" stroke-width="3"/>`,
    front: `
      <circle cx="${discX.toFixed(0)}" cy="${discY.toFixed(0)}" r="${(discR + 30).toFixed(0)}" fill="none" stroke="${hsl(
      hue,
      60,
      62,
      0.3,
    )}" stroke-width="2"/>
      <line x1="0" y1="${cy}" x2="${W}" y2="${cy}" stroke="rgba(242,239,232,0.14)" stroke-width="1"/>
      <line x1="${cx}" y1="0" x2="${cx}" y2="${H}" stroke="rgba(242,239,232,0.14)" stroke-width="1"/>`,
  };
}

const MOTIFS = [motifEclipse, motifSignal, motifOrbit, motifAperture];

export interface CoverArtProps {
  seed: number;
  type: ReleaseType;
  title: string;
  className?: string;
  style?: CSSProperties;
}

export function CoverArt({ seed, type, title, className, style }: CoverArtProps) {
  const uid = useId().replace(/[:]/g, "");
  const rnd = mulberry32(seed * 2654435761 + 0x9e3779b9);
  const hue = TYPE_HUE[type] + (rnd() - 0.5) * 18;
  const meta = TYPE_META[type];
  const motif = MOTIFS[Math.floor(rnd() * MOTIFS.length)](rnd, hue, uid);
  const accent = hsl(hue, 58, 58, 0.3);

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
        <linearGradient id={`field${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={hsl(hue, 32, 12)} />
          <stop offset="100%" stopColor={hsl(hue + 22, 36, 6)} />
        </linearGradient>
        <radialGradient id={`glow${uid}`} cx="0.5" cy="0.42" r="0.75">
          <stop offset="0%" stopColor={hsl(hue, 66, 52, 0.3)} />
          <stop offset="55%" stopColor={hsl(hue, 60, 42, 0.1)} />
          <stop offset="100%" stopColor="hsl(0 0% 0% / 0)" />
        </radialGradient>
        <radialGradient id={`vig${uid}`} cx="0.5" cy="0.46" r="0.85">
          <stop offset="60%" stopColor="hsl(0 0% 0% / 0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.5)" />
        </radialGradient>
        <pattern id={`dot${uid}`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.8" fill="rgba(242,239,232,0.05)" />
        </pattern>
        {motif.defs}
      </defs>

      <rect width={W} height={H} fill={`url(#field${uid})`} />
      <rect width={W} height={H} fill={`url(#glow${uid})`} />
      <g>{motif.back}</g>
      <g>{motif.main}</g>
      <g>{motif.front}</g>
      {/* restrained texture */}
      <rect width={W} height={H} fill={`url(#dot${uid})`} />
      <rect width={W} height={H} fill={`url(#vig${uid})`} />

      {/* fine frame */}
      <rect
        x="18"
        y="18"
        width={W - 36}
        height={H - 36}
        fill="none"
        stroke={accent}
        strokeWidth="1.5"
      />
    </svg>
  );
}
