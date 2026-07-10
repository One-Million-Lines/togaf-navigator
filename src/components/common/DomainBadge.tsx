import { cn } from "@/lib/utils";
import { DOMAINS } from "@/lib/domains";
import type { Domain } from "@/types";

interface DomainBadgeProps {
  domain: Domain;
  className?: string;
  showDot?: boolean;
  label?: string;
}

/** Small colour-coded chip identifying a TOGAF domain/lens. */
export function DomainBadge({ domain, className, showDot = true, label }: DomainBadgeProps) {
  const meta = DOMAINS[domain];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-none whitespace-nowrap",
        meta.chip,
        className,
      )}
    >
      {showDot && <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />}
      {label ?? meta.label}
    </span>
  );
}

/** Just the coloured swatch dot. */
export function DomainDot({ domain, className }: { domain: Domain; className?: string }) {
  return <span className={cn("inline-block h-2.5 w-2.5 rounded-full", DOMAINS[domain].dot, className)} />;
}
