# MOONSLATE — Studio Release Tracker

> From production to premiere.

A studio release-management dashboard for an AI film and music studio, built as the capstone creative assessment for **The Moon Devs — Vibe Coder** role (Option 3 — Release Tracker).

## Project Summary

**Live demo**: [https://moonslate.vercel.app](https://moonslate.vercel.app)

MOONSLATE is a release-management dashboard that tracks creative works across short films, music videos, singles, and soundtracks. From production through premiere, manage your entire release pipeline in one browser workspace.

## Purpose

MOONSLATE visualizes and manages the lifecycle of creative works—from early production through final premiere—across short films, music videos, singles, and soundtracks. Every release tracks its premiere date, production stage, five-step deliverable readiness checklist, and production notes in a fast, zero-backend browser workspace.

## Final Design Direction: DI Suite / Mastering Console

Modeled after professional creative production software (Linear's precision hierarchy, Frame.io's production workflow, Raycast's keyboard responsiveness, Apple Music's editorial artwork presence, and Vercel's interface craftsmanship):

- **Brand Identity**: Custom MOONSLATE studio clapper-and-eclipse mark paired with `Plus Jakarta Sans` UI typography and `JetBrains Mono` tabular numerals/timecodes (self-hosted via `next/font/google`).
- **Studio Command Deck (Above the Fold)**:
  - **Next Premiere Card**: Highlights the earliest upcoming release with full-bleed `object-cover` cover artwork, slate code (`SL-xxxx`), premiere countdown, and a 5-segment deliverable readiness breakdown showing exact missing deliverables.
  - **Interactive Pipeline Telemetry**: Live 2×2 studio counters (`Upcoming`, `Ready`, `Attention`, `Released`) with quick-filter toggles, a direct `overdue` jump link, and a stacked `Release Pipeline` stage distribution bar.
- **Bespoke Cinematic SVG Artwork**: 21 locally hosted, title- and media-specific SVG compositions under `public/artwork/` (`short-film-01..05`, `music-video-01..06`, `single-01..05`, `soundtrack-01..05`) designed with `preserveAspectRatio="xMidYMid slice"` so every cover holds up at both 52px list thumbnails and hero scale.
- **Production Release Slate**:
  - Chronological list with zero nested interactive controls, `All / Upcoming / Past` date-consistent tabs with live counts, instant `/` title search, and combined multi-select `Type` and `Status` filters.
  - Responsive layouts engineered per breakpoint (`1440×900`, `1280×800`, `768×1024`, and `390×844` mobile with collapsible filters, visible date/readiness metadata on mobile cards, and accessible touch targets).
- **Right-Anchored Workspace Drawer**:
  - Compact cinematic header, single-row production status selector, dark-scheme premiere date input, inline 5-deliverable checklist (`Complete all` + individual toggles), production notes, `Edit` modal trigger, and two-step destructive delete confirmation.
  - Full `Tab` / `Shift+Tab` focus trapping, layered `Escape` dismissal, and non-occluding bottom-left confirmation toasts.
- **Forms & Safe Reset**:
  - Live artwork & metadata preview inside the Add/Edit modal, inline validation with error focus routing, and a confirmation dialog before resetting the slate back to the 10 sample releases.
- **Accessibility & Motion**:
  - WCAG AA contrast tuning (`--color-ink: #0b0c0f`, `--color-surface: #13151a`, `--color-muted: #a49e90`, `--color-faint: #8b867a`), visible amber `:focus-visible` indicators, keyboard shortcuts (`/` to search, `N` for new release, `Escape` to dismiss`), and `@media (prefers-reduced-motion: reduce)` guards.

## Technology Stack

| Layer | Choice |
|-------|--------|
| Framework | [Next.js 16.5.1](https://nextjs.org) (App Router, Turbopack, Cache Components) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 with custom `@theme` tokens |
| Typography | `Plus Jakarta Sans` & `JetBrains Mono` (`next/font/google`) |
| Icons | Lucide React |
| Persistence | Web Storage API (`localStorage`, key `moonslate.releases.v1`) |
| Hosting | Vercel Hobby |

## Local Development

```bash
git clone https://github.com/RupamCodes/moonslate.git
cd moonslate

# Install dependencies
npm install

# Start development server
npm run dev

# Or build and run production preview on port 3020
npm run build
npx next start -p 3020
```

Open [http://localhost:3020](http://localhost:3020) (or [http://localhost:3000](http://localhost:3000) in `npm run dev`).

## Startup & Data Model

1. **First load**: Seeds 10 fictional releases (`lib/seed.ts`) spanning `-40` to `+90` days from today so `All`, `Upcoming`, `Past`, and `Overdue` states are immediately populated.
2. **Persistence**: Edits persist locally in `localStorage` (`moonslate.releases.v1`) with validation and fallback recovery on corrupt payloads.
3. **Reset**: `Reset slate` in the header prompts for confirmation and restores the 10 seeded studio releases.

```typescript
interface Release {
  id: string;
  title: string;
  type: "short-film" | "music-video" | "single" | "soundtrack";
  status: "in-production" | "in-review" | "ready" | "scheduled" | "released";
  date: string; // ISO date, yyyy-mm-dd
  notes: string;
  checklist: {
    "final-master": boolean;
    artwork: boolean;
    metadata: boolean;
    distribution: boolean;
    "promotional-assets": boolean;
  };
  seed: number; // deterministic artwork assignment
  createdAt: string;
  updatedAt: string;
}
```

## AI Tools Disclosure

This project was developed using **Claude Code** (Anthropic), **ChatGPT** (OpenAI), and **Antigravity** (Google DeepMind):

- **Claude Code**: Initial application architecture, core data model, persistence hooks, and foundational release-tracker components.
- **ChatGPT**: AI-assisted planning, design research, and independent testing/validation.
- **Antigravity**: Competitive design direction, bespoke SVG cover artwork suite, layout and accessibility overhaul (focus trapping, WCAG AA contrast, nested-button remediation, responsive mobile/tablet refinement), multi-viewport browser verification, and documentation updates.

All SVG artwork assets are self-hosted vector compositions in `public/artwork/`.

---

**Live demo**: [https://moonslate.vercel.app](https://moonslate.vercel.app)

**Repository**: [github.com/RupamCodes/moonslate](https://github.com/RupamCodes/moonslate)

**Built by**: Rupam Dolui (@RupamCodes)