"use client";

import { Dialog } from "./primitives";
import { ReleaseForm } from "./release-form";
import type { NewReleaseInput } from "@/lib/types";

export function ReleaseDialog({
  mode,
  initial,
  previewSeed,
  onSubmit,
  onCancel,
}: {
  mode: "add" | "edit";
  initial?: NewReleaseInput;
  previewSeed?: number;
  onSubmit: (input: NewReleaseInput) => void;
  onCancel: () => void;
}) {
  return (
    <Dialog
      title={mode === "add" ? "New release" : "Edit release"}
      subtitle={
        mode === "add"
          ? "Add a project to the MOONSLATE release pipeline."
          : "Update release metadata, premiere date, or notes."
      }
      onClose={onCancel}
      wide
    >
      <ReleaseForm
        initial={initial}
        previewSeed={previewSeed}
        submitLabel={mode === "add" ? "Add release" : "Save changes"}
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
    </Dialog>
  );
}
