import { cn } from "@/lib/utils";

/** ProofWork mark: a located point inside a verification frame. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7", className)} aria-hidden>
      <rect x="1.5" y="1.5" width="29" height="29" rx="7" className="fill-navy stroke-teal" strokeWidth="1.5" />
      <path d="M9 16.5l4.5 4.5L23 11" className="stroke-teal" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className={cn("text-[1.05rem] font-semibold tracking-tight", tone === "light" ? "text-navy-foreground" : "text-foreground")}>
        ProofWork
      </span>
    </span>
  );
}
