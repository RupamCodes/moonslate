import { isoDaysFromNow, emptyChecklist } from "./helpers";
import type { Release } from "./types";

function ts(offsetMinutes: number): string {
  return new Date(Date.now() + offsetMinutes * 60_000).toISOString();
}

function cl(partial: Partial<ReturnType<typeof emptyChecklist>>) {
  return { ...emptyChecklist(), ...partial };
}

export const SEED_RELEASES: Release[] = [
  {
    id: "rel_lunar_drift",
    title: "Lunar Drift",
    type: "short-film",
    status: "in-production",
    date: isoDaysFromNow(45),
    notes:
      "A 9-minute meditative feature about a solo astronaut adrift in low orbit. Awaiting final VFX pass and grade review.",
    checklist: cl({ "final-master": false, artwork: true, metadata: true }),
    seed: 0x4b21,
    createdAt: ts(-3000),
    updatedAt: ts(-60),
  },
  {
    id: "rel_static_bloom",
    title: "Static Bloom",
    type: "music-video",
    status: "in-review",
    date: isoDaysFromNow(12),
    notes:
      "Director's cut submitted to the label. Final review for color and sound mix before it clears for distribution.",
    checklist: cl({
      "final-master": true,
      artwork: true,
      metadata: true,
      distribution: true,
    }),
    seed: 0x9c77,
    createdAt: ts(-2200),
    updatedAt: ts(-30),
  },
  {
    id: "rel_hollow_orbit",
    title: "Hollow Orbit",
    type: "single",
    status: "ready",
    date: isoDaysFromNow(20),
    notes:
      "Lead single, fully mastered with cover art and metadata locked. Ready for the scheduled rollout.",
    checklist: cl({
      "final-master": true,
      artwork: true,
      metadata: true,
      distribution: true,
      "promotional-assets": true,
    }),
    seed: 0x33aa,
    createdAt: ts(-1500),
    updatedAt: ts(-120),
  },
  {
    id: "rel_terraform",
    title: "Terraform",
    type: "soundtrack",
    status: "scheduled",
    date: isoDaysFromNow(30),
    notes:
      "Original score for the documentary series. Full album scheduled; two cue sheets still pending from the composer.",
    checklist: cl({
      "final-master": true,
      artwork: true,
      metadata: true,
      distribution: true,
      "promotional-assets": false,
    }),
    seed: 0x7d02,
    createdAt: ts(-1200),
    updatedAt: ts(-45),
  },
  {
    id: "rel_after_the_signal",
    title: "After the Signal",
    type: "short-film",
    status: "in-production",
    date: isoDaysFromNow(60),
    notes:
      "A sci-fi micro-feature exploring first contact through interference. Mid-edit, sound design in progress.",
    checklist: cl({ artwork: true, metadata: false }),
    seed: 0xa1f0,
    createdAt: ts(-800),
    updatedAt: ts(-20),
  },
  {
    id: "rel_meridian",
    title: "Meridian",
    type: "music-video",
    status: "in-review",
    date: isoDaysFromNow(-3),
    notes:
      "Live-performance visualizer. Grade approved; awaiting final master and distribution sync before release.",
    checklist: cl({
      "final-master": false,
      artwork: true,
      metadata: true,
      distribution: false,
    }),
    seed: 0x5c1b,
    createdAt: ts(-600),
    updatedAt: ts(-15),
  },
  {
    id: "rel_glasshouse",
    title: "Glasshouse",
    type: "single",
    status: "released",
    date: isoDaysFromNow(-18),
    notes:
      "Debut single, shipped across all major platforms. Rolling out promotional playlist placements.",
    checklist: cl({
      "final-master": true,
      artwork: true,
      metadata: true,
      distribution: true,
      "promotional-assets": true,
    }),
    seed: 0x2e66,
    createdAt: ts(-4200),
    updatedAt: ts(-2400),
  },
  {
    id: "rel_pale_comets",
    title: "Pale Comets",
    type: "soundtrack",
    status: "scheduled",
    date: isoDaysFromNow(8),
    notes:
      "Ambient score collection. Mastered and scheduled; promotional assets being finalized this week.",
    checklist: cl({
      "final-master": true,
      artwork: true,
      metadata: true,
      distribution: true,
      "promotional-assets": false,
    }),
    seed: 0xd04c,
    createdAt: ts(-900),
    updatedAt: ts(-90),
  },
  {
    id: "rel_night_ferry",
    title: "Night Ferry",
    type: "music-video",
    status: "released",
    date: isoDaysFromNow(-40),
    notes:
      "Shipped last month. Post-release analytics reviewed; performance strong in key markets.",
    checklist: cl({
      "final-master": true,
      artwork: true,
      metadata: true,
      distribution: true,
      "promotional-assets": true,
    }),
    seed: 0x8b3d,
    createdAt: ts(-6000),
    updatedAt: ts(-3600),
  },
  {
    id: "rel_the_quiet_engine",
    title: "The Quiet Engine",
    type: "short-film",
    status: "in-production",
    date: isoDaysFromNow(90),
    notes:
      "Feature-length companion piece. In early post; principal photography wrapped, now in the grade and mix.",
    checklist: cl({ artwork: false, metadata: false }),
    seed: 0x1f9e,
    createdAt: ts(-400),
    updatedAt: ts(-5),
  },
];
