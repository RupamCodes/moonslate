"use client";

import { CheckCircle2, AlertCircle, X } from "lucide-react";

export interface ToastMessage {
  id: number;
  text: string;
  tone?: "success" | "warning";
}

export function Toast({
  toast,
  onDismiss,
}: {
  toast: ToastMessage | null;
  onDismiss: () => void;
}) {
  if (!toast) return null;

  const isWarning = toast.tone === "warning";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`toast-in fixed bottom-4 left-4 right-4 z-[60] mx-auto flex max-w-sm items-center gap-2.5 rounded-lg border px-3.5 py-2.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.85)] backdrop-blur-md sm:left-6 sm:right-auto sm:mx-0 ${
        isWarning
          ? "border-[#eb6e60]/45 bg-[#1f1314]/95 text-[#f7aba3]"
          : "border-amber/35 bg-surface-2/95 text-paper"
      }`}
    >
      {isWarning ? (
        <AlertCircle className="size-4 shrink-0 text-[#eb6e60]" aria-hidden />
      ) : (
        <CheckCircle2 className="size-4 shrink-0 text-amber" aria-hidden />
      )}
      <span className="flex-1 text-[13px] font-medium leading-snug">
        {toast.text}
      </span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="inline-flex size-7 cursor-pointer items-center justify-center rounded text-muted transition-colors hover:bg-surface-3 hover:text-paper"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
