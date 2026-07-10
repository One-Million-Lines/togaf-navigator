import { cn } from "@/lib/utils";
import { DIFFICULTY } from "@/lib/domains";
import type { Difficulty } from "@/types";

/** Beginner / Practitioner / Advanced chip. */
export function DifficultyBadge({ level, className }: { level: Difficulty; className?: string }) {
  const meta = DIFFICULTY[level];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium leading-none whitespace-nowrap",
        meta.chip,
        className,
      )}
    >
      {meta.label}
    </span>
  );
}
