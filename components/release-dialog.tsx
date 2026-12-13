"use client";

import { Dialog } from "./primitives";
import { ReleaseForm } from "./release-form";
import type { NewReleaseInput } from "@/lib/types";

export function ReleaseDialog({
  mode,
  initial,
  onSubmit,
  onCancel,
}: {
  mode: "add" | "edit";
  initial?: NewReleaseInput;
  onSubmit: (input: NewReleaseInput) => void;
  onCancel: () => void;
}) {
  return (
    <Dialog
      title={mode === "add" ? "New release" : "Edit release"}
      onClose={onCancel}
      wide
    >
      <ReleaseForm
        initial={initial}
        submitLabel={mode === "add" ? "Add release" : "Save changes"}
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
    </Dialog>
  );
}
