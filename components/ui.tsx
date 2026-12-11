import type { ReactNode } from "react";
import { ArrowUpRight, Circle } from "lucide-react";

export function StatusDots({ label = "Live note" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={label}>
      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
    </span>
  );
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <a
      href="/"
      className={`inline-flex max-w-[260px] items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[.12em] ${light ? "text-white" : "text-ink"}`}
    >
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-current text-[10px]">
        WD
      </span>
      <span>
        Why did the design change<span className="text-signal">?</span>
      </span>
    </a>
  );
}

export function SectionKicker({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={`mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.18em] ${dark ? "text-white/50" : "text-slate"}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      {children}
    </div>
  );
}

export function ModuleHeader({
  label,
  aside = "",
}: {
  label: string;
  aside?: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-line bg-mist/60 px-5 py-3">
      <span className="font-mono text-[11px] font-semibold uppercase tracking-[.12em] text-slate">
        {label}
      </span>
      <span className="flex items-center gap-3 text-[11px] text-slate">
        {aside}
        <StatusDots />
      </span>
    </div>
  );
}

export function ModuleCard({
  label,
  aside,
  children,
  className = "",
}: {
  label: string;
  aside?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`overflow-hidden rounded-2xl border border-line bg-white card-lift ${className}`}
    >
      <ModuleHeader label={label} aside={aside} />
      {children}
    </article>
  );
}

export function ArrowLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-semibold transition-colors ${light ? "text-white" : "text-ink"}`}
    >
      <span className="border-b border-current pb-1">{children}</span>
      <ArrowUpRight
        size={16}
        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

export function DotGrid({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 opacity-30 dot-matrix ${className}`}
    />
  );
}

export function SignalMark() {
  return (
    <span aria-hidden="true" className="relative inline-flex h-2.5 w-2.5">
      <Circle size={10} className="absolute text-slate-200" strokeWidth={1.5} />
      <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-signal" />
    </span>
  );
}
