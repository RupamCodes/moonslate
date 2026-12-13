"use client";

import { RotateCcw } from "lucide-react";
import { Button, Dialog } from "./primitives";

export function ConfirmDialog({
  title,
  subtitle,
  description,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  title: string;
  subtitle?: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <Dialog title={title} subtitle={subtitle} onClose={onCancel}>
      <div className="flex flex-col gap-5">
        <p className="text-[13px] leading-relaxed text-paper-dim">
          {description}
        </p>
        <div className="flex items-center justify-end gap-2.5">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            icon={RotateCcw}
            data-autofocus
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
