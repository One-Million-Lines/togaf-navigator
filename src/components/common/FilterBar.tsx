import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { DOMAINS, DOMAIN_ORDER, DIFFICULTY, DIFFICULTY_ORDER } from "@/lib/domains";
import type { Domain, Difficulty } from "@/types";

interface FilterBarProps {
  query: string;
  onQuery: (v: string) => void;
  placeholder?: string;
  domain?: Domain | "all";
  onDomain?: (d: Domain | "all") => void;
  domains?: Domain[];
  difficulty?: Difficulty | "all";
  onDifficulty?: (d: Difficulty | "all") => void;
  showDifficulty?: boolean;
  count?: number;
}

export function FilterBar({
  query,
  onQuery,
  placeholder = "Filter…",
  domain,
  onDomain,
  domains = DOMAIN_ORDER,
  difficulty,
  onDifficulty,
  showDifficulty = false,
  count,
}: FilterBarProps) {
  return (
    <div className="mb-4 space-y-2.5">
      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={placeholder}
          className="h-8 pl-8 pr-8 text-xs"
        />
        {query && (
          <button
            onClick={() => onQuery("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {onDomain && (
          <>
            <Chip active={domain === "all"} onClick={() => onDomain("all")}>
              All
            </Chip>
            {domains.map((d) => (
              <Chip
                key={d}
                active={domain === d}
                onClick={() => onDomain(d)}
                className={domain === d ? DOMAINS[d].chip : undefined}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", DOMAINS[d].dot)} />
                {DOMAINS[d].label}
              </Chip>
            ))}
          </>
        )}

        {showDifficulty && onDifficulty && (
          <>
            <span className="mx-1 h-4 w-px bg-border" />
            <Chip active={difficulty === "all"} onClick={() => onDifficulty("all")}>
              Any level
            </Chip>
            {DIFFICULTY_ORDER.map((d) => (
              <Chip key={d} active={difficulty === d} onClick={() => onDifficulty(d)}>
                {DIFFICULTY[d].label}
              </Chip>
            ))}
          </>
        )}

        {typeof count === "number" && (
          <span className="ml-auto text-[11px] text-muted-foreground">{count} shown</span>
        )}
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
        active
          ? className ?? "border-primary/30 bg-primary/10 text-primary"
          : "border-input bg-background text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
