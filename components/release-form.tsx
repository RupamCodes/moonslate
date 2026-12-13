"use client";

import { useState } from "react";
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
import { Button, Field, Select, TextArea, TextInput } from "./primitives";

interface Props {
  initial?: NewReleaseInput;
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

  function set<K extends keyof NewReleaseInput>(key: K, value: NewReleaseInput[K]) {
    setF((prev) => ({ ...prev, [key]: value }));
    if (key === "title" || key === "date") {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  }

  function validate(): boolean {
    const next: Errors = {};
    if (f.title.trim().length < 1) next.title = "Title is required.";
    if (!f.date) next.date = "Release date is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handle(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...f, title: f.title.trim() });
  }

  return (
    <form onSubmit={handle} noValidate className="flex flex-col gap-4">
      <Field label="Title" htmlFor="rf-title" error={errors.title}>
        <TextInput
          id="rf-title"
          value={f.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="e.g. Lunar Drift"
          aria-invalid={!!errors.title}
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

      <Field label="Release date" htmlFor="rf-date" error={errors.date}>
        <TextInput
          id="rf-date"
          type="date"
          value={f.date}
          onChange={(e) => set("date", e.target.value)}
          aria-invalid={!!errors.date}
        />
      </Field>

      <Field label="Notes" htmlFor="rf-notes" hint="Optional">
        <TextArea
          id="rf-notes"
          value={f.notes}
          onChange={(e) => set("notes", e.target.value)}
          placeholder="Production notes, credits, context…"
        />
      </Field>

      <div className="mt-2 flex items-center justify-end gap-2.5">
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
