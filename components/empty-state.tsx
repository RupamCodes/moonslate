import { SearchX, Clapperboard, type LucideIcon } from "lucide-react";

export function EmptyState({
  kind,
  title,
  body,
  icon: Icon = Clapperboard,
  action,
}: {
  kind: "filter" | "search" | "none";
  title: string;
  body: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-hairline-strong bg-surface px-6 py-14 text-center">
      <div className="flex size-12 items-center justify-center rounded-full border border-hairline-strong bg-surface-2 text-amber">
        {kind === "search" || kind === "filter" ? (
          <SearchX className="size-5" aria-hidden />
        ) : (
          <Icon className="size-5" aria-hidden />
        )}
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <h3 className="text-[15px] font-semibold text-paper">{title}</h3>
        <p className="max-w-xs text-[13px] leading-relaxed text-muted">
          {body}
        </p>
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
