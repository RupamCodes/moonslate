"use client";

import {
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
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
    "bg-amber text-[#151107] hover:bg-[#ebb95e] active:bg-amber-deep font-semibold shadow-[0_1px_0_0_rgba(0,0,0,0.4),inset_0_1px_0_0_rgba(255,255,255,0.22)]",
  subtle:
    "border border-hairline-strong bg-surface-2 text-paper hover:bg-surface-3 hover:border-white/20",
  ghost:
    "text-paper-dim hover:text-paper hover:bg-surface-2",
  danger:
    "border border-[#eb6e60]/40 bg-[#eb6e60]/15 text-[#f7aba3] hover:bg-[#eb6e60]/25 hover:text-white",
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
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md ${SIZE[size]} ${BTN[variant]} transition-all duration-150 disabled:pointer-events-none disabled:opacity-40 select-none ${className}`}
    >
      {Icon ? <Icon className="size-4 shrink-0" /> : null}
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
      className={`inline-flex size-9 cursor-pointer items-center justify-center rounded-md transition-colors disabled:pointer-events-none disabled:opacity-40 ${BTN[variant]} ${className}`}
    >
      <Icon className="size-4" />
    </button>
  );
}

export function Chip({
  children,
  active = false,
  dotColor,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
  dotColor?: string;
}) {
  return (
    <button
      {...rest}
      aria-pressed={active}
      className={`inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-2.5 font-mono text-[11px] tracking-[0.04em] transition-colors ${
        active
          ? "border-amber/70 bg-amber/15 text-amber"
          : "border-hairline-strong bg-surface-2/70 text-paper-dim hover:border-white/25 hover:bg-surface-3 hover:text-paper"
      } ${className}`}
    >
      {dotColor ? (
        <span
          className="size-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: dotColor }}
          aria-hidden
        />
      ) : null}
      {children}
    </button>
  );
}

export function Field({
  label,
  hint,
  error,
  errorId,
  required = false,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  errorId?: string;
  required?: boolean;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label
          htmlFor={htmlFor}
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
        >
          {label}
          {required ? (
            <span className="ml-1 text-amber" aria-hidden>
              *
            </span>
          ) : null}
        </label>
        {hint ? <span className="text-[11px] text-faint">{hint}</span> : null}
      </div>
      {children}
      {error ? (
        <p id={errorId} className="text-[12px] text-[#f49a90]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputBase =
  "w-full rounded-md border border-hairline-strong bg-surface-2 px-3 text-[13px] text-paper placeholder:text-faint transition-colors focus:border-amber/80 focus:outline-none";

export function TextInput({
  className = "",
  ref,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & {
  ref?: Ref<HTMLInputElement>;
}) {
  return <input ref={ref} {...rest} className={`${inputBase} h-10 ${className}`} />;
}

export function TextArea({
  className = "",
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...rest}
      className={`${inputBase} min-h-[84px] resize-y py-2.5 leading-relaxed ${className}`}
    />
  );
}

export function Select({
  className = "",
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...rest}
      className={`${inputBase} h-10 cursor-pointer pr-3 ${className}`}
    >
      {children}
    </select>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (v: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex rounded-md border border-hairline-strong bg-ink p-0.5"
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={`inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[5px] px-3 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
              active
                ? "bg-surface-3 text-paper shadow-sm"
                : "text-muted hover:text-paper"
            }`}
          >
            <span>{o.label}</span>
            {typeof o.count === "number" ? (
              <span
                className={`tabular text-[10px] ${
                  active ? "text-amber" : "text-faint"
                }`}
              >
                {o.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function trapFocusKeyDown(
  e: KeyboardEvent,
  container: HTMLElement | null,
) {
  if (e.key !== "Tab" || !container) return;
  const focusables = Array.from(
    container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter(
    (el) => el.offsetParent !== null || el === document.activeElement,
  );
  if (focusables.length === 0) {
    e.preventDefault();
    container.focus();
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  if (e.shiftKey) {
    if (active === first || active === container) {
      e.preventDefault();
      last.focus();
    }
  } else if (active === last) {
    e.preventDefault();
    first.focus();
  }
}

export function Dialog({
  title,
  subtitle,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const node = panelRef.current;
    // Focus the first interactive element inside the dialog if present, else the panel
    const firstInput = node?.querySelector<HTMLElement>(
      "input:not([disabled]), textarea:not([disabled]), select:not([disabled]), button[data-autofocus]",
    );
    if (firstInput) {
      firstInput.focus();
    } else {
      node?.focus();
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      trapFocusKeyDown(e, node);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prev?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-xs"
        aria-hidden
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        tabIndex={-1}
        className={`rise relative max-h-[92vh] w-full ${
          wide ? "max-w-xl" : "max-w-md"
        } overflow-y-auto rounded-xl border border-hairline-strong bg-surface shadow-[0_24px_80px_-16px_rgba(0,0,0,0.85)] outline-none focus:outline-none focus-visible:outline-none`}
      >
        <div className="hairline-b flex items-center justify-between gap-4 px-5 py-4">
          <div>
            <h2
              id={id}
              className="text-[16px] font-semibold tracking-tight text-paper"
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-0.5 text-[12px] text-muted">{subtitle}</p>
            ) : null}
          </div>
          <IconButton label="Close dialog" icon={X} onClick={onClose} />
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
