"use client";

import {
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
  useEffect,
  useId,
  useRef,
} from "react";
import { X, type LucideIcon } from "lucide-react";

type Variant = "primary" | "subtle" | "ghost" | "danger";

const BTN: Record<Variant, string> = {
  primary:
    "bg-amber text-[#181408] hover:bg-amber-deep font-medium shadow-[0_1px_0_0_rgba(0,0,0,0.4)]",
  subtle:
    "border border-hairline-strong bg-surface text-paper hover:bg-surface-2",
  ghost:
    "text-paper-dim hover:text-paper hover:bg-surface-2",
  danger:
    "border border-[#5a3030] bg-[#2a1a1a] text-[#e0a0a0] hover:bg-[#3a2020]",
};

const SIZE = {
  sm: "h-8 px-3 text-[12px]",
  md: "h-9 px-3.5 text-[13px]",
  lg: "h-10 px-4 text-[14px]",
};

export function Button({
  variant = "subtle",
  size = "md",
  icon: Icon,
  children,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: keyof typeof SIZE;
  icon?: LucideIcon;
}) {
  return (
    <button
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-md ${SIZE[size]} ${BTN[variant]} transition-colors disabled:opacity-40 disabled:pointer-events-none select-none ${className}`}
    >
      {Icon ? <Icon className="size-4" /> : null}
      {children}
    </button>
  );
}

export function IconButton({
  label,
  icon: Icon,
  variant = "ghost",
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon: LucideIcon;
  variant?: Variant;
}) {
  return (
    <button
      {...rest}
      aria-label={label}
      title={label}
      className={`inline-flex size-8 items-center justify-center rounded-md transition-colors disabled:opacity-40 disabled:pointer-events-none ${BTN[variant]} ${className}`}
    >
      <Icon className="size-4" />
    </button>
  );
}

export function Chip({
  children,
  active = false,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      {...rest}
      aria-pressed={active}
      className={`inline-flex h-9 min-w-[56px] items-center justify-center rounded-full border px-3 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
        active
          ? "border-amber/70 bg-amber/15 text-amber"
          : "border-hairline-strong bg-surface text-paper-dim hover:bg-surface-2 hover:text-paper"
      }`}
    >
      {children}
    </button>
  );
}

export function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label
          htmlFor={htmlFor}
          className="text-[11px] font-medium tracking-[0.02em] text-paper-dim"
        >
          {label}
        </label>
        {hint ? <span className="text-[11px] text-muted">{hint}</span> : null}
      </div>
      {children}
      {error ? (
        <p className="text-[12px] text-[#eba7a7]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputBase =
  "w-full rounded-md border border-hairline-strong bg-surface-2 px-3 text-[13px] text-paper placeholder:text-faint focus:border-amber/70 focus:outline-none";

export function TextInput({
  className = "",
  ...rest
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...rest} className={`${inputBase} h-10 ${className}`} />;
}

export function TextArea({
  className = "",
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...rest}
      className={`${inputBase} min-h-[76px] resize-y py-2 leading-relaxed ${className}`}
    />
  );
}

export function Select({
  className = "",
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...rest}
        className={`${inputBase} h-10 appearance-none pr-8 ${className}`}
      >
        {children}
      </select>
      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-muted">
        ▾
      </span>
    </div>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex rounded-md border border-hairline-strong bg-surface p-0.5"
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={`h-9 min-w-[64px] rounded-[5px] px-3 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
              active
                ? "bg-surface-3 text-paper"
                : "text-muted hover:text-paper"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Dialog({
  title,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const node = panelRef.current;
    node?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
      if (e.key === "Tab" && node) {
        const focusables = Array.from(
          node.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => !el.hasAttribute("disabled"));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-8">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
        aria-hidden
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        tabIndex={-1}
        className={`rise relative w-full ${
          wide ? "max-w-2xl" : "max-w-lg"
        } overflow-hidden rounded-lg border border-hairline-strong bg-surface shadow-2xl outline-none focus:outline-none focus-visible:outline-none`}
      >
        <div className="hairline-b flex items-center justify-between px-5 py-4">
          <h2
            id={id}
            className="text-[15px] font-semibold tracking-tight text-paper"
          >
            {title}
          </h2>
          <IconButton label="Close" icon={X} onClick={onClose} />
        </div>
        <div className="px-5 py-5">{children}</div>
      </div>
    </div>
  );
}
