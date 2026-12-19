
import { cn } from "@/lib/utils";

/** Official ProofWork brand mark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
  src="/proofwork_header_logo.png"
  alt="ProofWork — Plan, Collaborate, Get It Done"
  className="h-12 w-auto max-w-[260px] object-contain"
/>
  );
}

/** Official ProofWork logo. */
export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={cn("inline-flex items-center", className)}
      data-tone={tone}
    >
      <img
        src="/proofwork_logo_1024x1024.png"
        alt="ProofWork — Plan, Collaborate, Get It Done"
        className="h-12 w-auto max-w-[220px] object-contain"
      />
    </span>
  );
}
