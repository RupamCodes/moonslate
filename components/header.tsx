"use client";

import { Plus, RotateCcw, AlertTriangle } from "lucide-react";
import { Button, IconButton } from "./primitives";

export function Header({
  totalCount,
  overdueCount,
  onNew,
  onReset,
  onInspectOverdue,
}: {
  totalCount: number;
  overdueCount: number;
  onNew: () => void;
  onReset: () => void;
  onInspectOverdue?: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-hairline-strong bg-ink/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          {/* Custom MOONSLATE studio slate & lunar aperture mark */}
          <div
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-amber/35 bg-surface-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none">
              <path
                d="M4 7.5V5.5C4 4.95 4.45 4.5 5 4.5H19C19.55 4.5 20 4.95 20 5.5V7.5"
                stroke="#E2AE52"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M7 4.5L9.2 7.5M12 4.5L14.2 7.5M17 4.5L18.5 6.5"
                stroke="#E2AE52"
                strokeOpacity="0.65"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <rect
                x="4"
                y="7.5"
                width="16"
                height="12"
                rx="2"
                stroke="#F4F0E8"
                strokeOpacity="0.28"
                strokeWidth="1.2"
              />
              <path
                d="M14.2 10.6C12.3 10.9 11 12.6 11.3 14.5C11.6 16.1 13 17.3 14.6 17.4C13.3 17.8 11.8 17.4 10.8 16.4C9.5 15 9.6 12.7 11 11.4C11.9 10.6 13.1 10.3 14.2 10.6Z"
                fill="#E2AE52"
              />
              <circle cx="16.2" cy="12" r="1" fill="#F4F0E8" fillOpacity="0.7" />
            </svg>
          </div>

          <div className="min-w-0 leading-none">
            <div className="flex items-center gap-2">
              <h1 className="font-mono text-[15px] font-semibold tracking-[0.22em] text-paper">
                MOONSLATE
              </h1>
              <span className="hidden rounded border border-hairline-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted md:inline-block">
                Studio
              </span>
            </div>
            <p className="mt-1 hidden truncate text-[11px] text-muted sm:block">
              From production to premiere · Release tracker
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {overdueCount > 0 && onInspectOverdue ? (
            <button
              type="button"
              onClick={onInspectOverdue}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-[#eb6e60]/40 bg-[#eb6e60]/12 px-2.5 py-1 font-mono text-[11px] text-[#f5978d] transition-colors hover:bg-[#eb6e60]/20 lg:inline-flex"
              title="Open overdue release"
            >
              <AlertTriangle className="size-3" aria-hidden />
              <span className="tabular">{overdueCount} overdue</span>
            </button>
          ) : (
            <span className="hidden rounded-full border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] tabular text-muted lg:inline-flex">
              {totalCount} in slate
            </span>
          )}

          {/* Reset slate — isolated responsive wrappers avoid inline-flex/hidden specificity collision */}
          <span className="sm:hidden">
            <IconButton
              label="Reset sample slate"
              icon={RotateCcw}
              variant="subtle"
              onClick={onReset}
              className="size-10"
            />
          </span>
          <span className="hidden sm:inline-flex">
            <Button
              variant="ghost"
              size="md"
              icon={RotateCcw}
              onClick={onReset}
            >
              Reset slate
            </Button>
          </span>

          <Button
            variant="primary"
            icon={Plus}
            size="md"
            onClick={onNew}
            aria-label="New release"
            className="h-10 sm:h-9"
          >
            <span>New release</span>
            <kbd className="hidden rounded bg-black/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#151107] md:inline-block">
              N
            </kbd>
          </Button>
        </div>
      </div>
    </header>
  );
}
