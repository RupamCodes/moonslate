"use client";

import { Plus, Moon, RotateCcw } from "lucide-react";
import { Button, IconButton } from "./primitives";

export function Header({
  onNew,
  onReset,
}: {
  onNew: () => void;
  onReset: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-hairline-strong bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-md border border-hairline-strong bg-surface text-amber">
            <Moon className="size-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-[15px] font-semibold tracking-[0.28em] text-paper">
              MOONSLATE
            </span>
            <span className="mt-0.5 hidden text-[11px] text-faint sm:block">
              From production to premiere
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <IconButton
            label="Reset sample data"
            icon={RotateCcw}
            variant="ghost"
            onClick={onReset}
            className="hidden sm:inline-flex"
          />
          <Button variant="primary" icon={Plus} size="md" onClick={onNew} aria-label="New release">
            <span className="hidden sm:inline">New release</span>
            <span className="sm:hidden">New release</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
