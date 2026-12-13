# MOONSLATE — From Production to Premiere

A fictional AI film and music studio's release management dashboard, built as the capstone creative challenge for The Moon Devs.

## Purpose

MOONSLATE is a release tracker designed to visualize and manage the lifecycle of creative works—from early production through final distribution. It provides a unified view of short films, music videos, singles, and soundtracks, each with their own progress checklists, status tracking, and release dates.

The dashboard surface:
- **Overview metrics**: counts of upcoming releases, ready items, attention-needed alerts, and released works
- **Featured release**: highlights the next upcoming item with cover artwork
- **Release list**: sortable, filterable table of all releases with status badges and checklist progress
- **Detail view**: expandable drawer for editing, checklist toggles, and notes
- **Date classification**: Upcoming vs Past tabs, with overdue indication for missed releases

## Core Design Decisions

- **LocalStorage persistence**: All data lives in the browser. No backend, no authentication—changes persist locally and are seeded on first use.
- **Static SVG artwork**: Deterministic seed-to-artwork mapping ensures each release gets distinct cover artwork from a curated set.
- **Date-based classification**: Releases are classified as Upcoming (today or later) or Past (before today) by release date, with overdue flags for unreleased items whose dates have passed.
- **Dark theme with custom CSS variables**: A production-software aesthetic using a monospace UI language, amber accent, and hairline scrollbar styling.
- **Accessible focus rings**: High-contrast amber focus rings for keyboard navigation.

## Technology Stack

| Layer | Choice |
|-------|--------|
| Framework | [Next.js 16.5.1](https://nextjs.org) (App Router, Server Components) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 with CSS Variables |
| Icons | Lucide React |
| Animations | CSS keyframes (prefers-reduced-motion respected) |
| Persistence | Web Storage API (localStorage) |
| Hosting | Vercel Hobby |

## Local Installation

```bash
git clone https://github.com/RupamCodes/moonslate.git
cd moonslate

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Startup Flow

1. First load: Seed data loads from `lib/seed.ts` (10 fictional releases)
2. Subsequent loads: Local storage restores any edits made
3. Reset: "Reset slate" in the header clears local storage and restores seeds

## Sample Data

The seeded releases span various types (short films, music videos, singles, soundtracks) and statuses (in production, in review, ready, scheduled, released). Dates range from -90 days to +90 days from today, allowing the dashboard to demonstrate:
- Upcoming vs Past classification
- Overdue flags (unreleased items with past dates)
- Checklist progress (artwork, metadata, distribution, etc.)
- Status color coding

## LocalStorage Structure

```
moonslate.releases.v1 → JSON array of Release objects
```

Data schema:
```typescript
{
  id: string;
  title: string;
  type: "short-film" | "music-video" | "single" | "soundtrack";
  status: "in-production" | "in-review" | "ready" | "scheduled" | "released";
  date: string;  // ISO date, yyyy-mm-dd
  notes: string;
  checklist: { final-master: boolean; artwork: boolean; metadata: boolean; distribution: boolean; promotional-assets: boolean };
  seed: number;  // for deterministic artwork
  createdAt: string;  // ISO timestamp
  updatedAt: string;  // ISO timestamp
}
```

## AI Tools Disclosure

This project was developed with assistance from [Claude Code](https://claude.ai/code) by Anthropic, used for:
- Architectural guidance and code organization
- Component implementation and refactoring
- Type safety improvements
- Design system implementation

All creative assets (SVG artwork) are hand-crafted fictional designs. No AI-generated images were used.

---

**Live demo**: [https://moonslate.vercel.app](https://moonslate.vercel.app)

**Repository**: [github.com/RupamCodes/moonslate](https://github.com/RupamCodes/moonslate)

**Built by**: Rupam Dolui (@RupamCodes)