"use client";

import { useState, useRef } from "react";
import { Save } from "lucide-react";
import {
  RELEASE_STATUS_ORDER,
  RELEASE_TYPE_ORDER,
  type NewReleaseInput,
  type ReleaseStatus,
  type ReleaseType,
} from "@/lib/types";
import { STATUS_META, TYPE_META } from "@/lib/meta";
import { todayIso } from "@/lib/helpers";
import { CoverArt } from "./cover-art";
import { Button, Field, Select, TextArea, TextInput } from "./primitives";

interface Props {
  initial?: NewReleaseInput;
  previewSeed?: number;
  onSubmit: (input: NewReleaseInput) => void;
  onCancel: () => void;
  submitLabel?: string;
}

interface Errors {
  title?: string;
  date?: string;
}

export function ReleaseForm({
  initial,
  previewSeed = 0,
  onSubmit,
  onCancel,
  submitLabel = "Save release",
}: Props) {
  const [f, setF] = useState<NewReleaseInput>(
    initial ?? {
      title: "",
      type: "short-film",
      status: "in-production",
      date: todayIso(),
      notes: "",
    },
  );
  const [errors, setErrors] = useState<Errors>({});
  const titleRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  function set<K extends keyof NewReleaseInput>(
    key: K,
    value: NewReleaseInput[K],
  ) {
    setF((prev) => ({ ...prev, [key]: value }));
    if (key === "title" || key === "date") {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  }

  function validate(): boolean {
    const next: Errors = {};
    if (f.title.trim().length < 1) next.title = "Release title is required.";
    if (!f.date) next.date = "Premiere date is required.";
    setErrors(next);
    if (next.title) {
      titleRef.current?.focus();
    } else if (next.date) {
      dateRef.current?.focus();
    }
    return Object.keys(next).length === 0;
  }

  function handle(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...f, title: f.title.trim(), notes: f.notes.trim() });
  }

  const displayTitle = f.title.trim() || "Untitled Release";

  return (
    <form onSubmit={handle} noValidate className="flex flex-col gap-4">
      {/* Live studio slate preview strip */}
      <div className="flex items-center gap-3.5 rounded-lg border border-hairline bg-ink/70 p-2.5">
        <div className="size-14 shrink-0 overflow-hidden rounded-md border border-white/10">
          <CoverArt
            seed={previewSeed}
            type={f.type}
            title={displayTitle}
            className="h-full w-full"
          />
        </div>
        <div className="min-w-0 flex-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber">
            {TYPE_META[f.type].label} · {STATUS_META[f.status].label}
          </span>
          <p className="mt-0.5 truncate text-[15px] font-semibold text-paper">
            {displayTitle}
          </p>
          <p className="mt-0.5 font-mono text-[11px] tabular text-muted">
            {f.date || "No premiere date"}
          </p>
        </div>
      </div>

      <Field
        label="Title"
        htmlFor="rf-title"
        required
        error={errors.title}
        errorId="rf-title-error"
      >
        <TextInput
          ref={titleRef}
          id="rf-title"
          value={f.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="e.g. Lunar Drift"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "rf-title-error" : undefined}
          className={errors.title ? "border-[#eb6e60]" : ""}
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Type" htmlFor="rf-type">
          <Select
            id="rf-type"
            value={f.type}
            onChange={(e) => set("type", e.target.value as ReleaseType)}
          >
            {RELEASE_TYPE_ORDER.map((t) => (
              <option key={t} value={t}>
                {TYPE_META[t].label}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Status" htmlFor="rf-status">
          <Select
            id="rf-status"
            value={f.status}
            onChange={(e) => set("status", e.target.value as ReleaseStatus)}
          >
            {RELEASE_STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {STATUS_META[s].label}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field
        label="Premiere date"
        htmlFor="rf-date"
        required
        error={errors.date}
        errorId="rf-date-error"
      >
        <TextInput
          ref={dateRef}
          id="rf-date"
          type="date"
          value={f.date}
          onChange={(e) => set("date", e.target.value)}
          aria-invalid={!!errors.date}
          aria-describedby={errors.date ? "rf-date-error" : undefined}
          className={`mono tabular ${errors.date ? "border-[#eb6e60]" : ""}`}
        />
      </Field>

      <Field label="Production notes" htmlFor="rf-notes" hint="Optional">
        <TextArea
          id="rf-notes"
          value={f.notes}
          onChange={(e) => set("notes", e.target.value)}
          placeholder="Deliverables, mix status, credits, distribution notes…"
        />
      </Field>

      <div className="mt-1 flex items-center justify-end gap-2.5 border-t border-hairline pt-4">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" icon={Save}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
