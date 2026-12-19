
import { cn } from "@/lib/utils";

/** Official ProofWork brand mark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/proofwork_header_logo.png"
      alt=""
      aria-hidden="true"
      width={679}
      height={176}
      className={cn("block h-12 w-auto max-w-full object-contain", className)}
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
      className={cn(
        "inline-flex shrink-0 items-center",
        className
      )}
      data-tone={tone}
    >
      <img
        src="/proofwork_header_logo.png"
        alt="ProofWork — Plan, Collaborate, Get It Done"
        width={679}
        height={176}
        loading="eager"
        className="block h-12 w-[220px] max-w-full shrink-0 object-contain"
      />
    </span>
  );
}
