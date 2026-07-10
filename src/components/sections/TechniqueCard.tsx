import { useState } from "react";
import { ChevronDown, Clock, ListChecks, Building, Package, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { DomainBadge } from "@/components/common/DomainBadge";
import { DifficultyBadge } from "@/components/common/DifficultyBadge";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import { CompleteToggle } from "@/components/common/Blocks";
import { DOMAINS } from "@/lib/domains";
import { usePreferences } from "@/store/usePreferences";
import type { Technique } from "@/types";

export function TechniqueCard({ technique }: { technique: Technique }) {
  const [open, setOpen] = useState(false);
  const { explainSimply, practicalMode } = usePreferences();

  return (
    <Card className={cn("border-l-2", DOMAINS[technique.domain].border)}>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
              <DomainBadge domain={technique.domain} />
              <DifficultyBadge level={technique.difficulty} />
            </div>
            <h3 className="text-sm font-semibold leading-tight text-foreground">{technique.name}</h3>
          </div>
          <BookmarkButton kind="technique" id={technique.id} />
        </div>

        <div className="mt-2 flex items-start gap-2">
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
          <p className="text-sm leading-relaxed text-foreground/90">
            <span className="font-medium text-foreground">When: </span>
            {technique.whenToUse}
          </p>
        </div>

        {!explainSimply && (
          <button
            onClick={() => setOpen((v) => !v)}
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
          >
            {open ? "Hide how-to" : "How to use it, example & output"}
            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
          </button>
        )}

        {open && !explainSimply && (
          <div className="mt-3 space-y-3">
            <div className="rounded-md border bg-muted/30 p-2.5">
              <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                <ListChecks className="h-3.5 w-3.5" /> How to use it
              </div>
              <ol className="space-y-1">
                {technique.howToUse.map((step, i) => (
                  <li key={i} className="flex gap-2 text-sm text-foreground/90">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[10px] font-bold text-accent">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className={cn("rounded-md border p-2.5", practicalMode ? "border-business/30 bg-business/5" : "bg-muted/30")}>
              <div className="mb-0.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                <Building className="h-3.5 w-3.5 text-business" /> Example
              </div>
              <p className="text-sm leading-relaxed text-foreground/90">{technique.example}</p>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-md border border-l-2 border-l-application bg-application/5 p-2.5">
                <div className="mb-0.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  <Package className="h-3.5 w-3.5 text-application" /> Output
                </div>
                <p className="text-sm text-foreground/90">{technique.output}</p>
              </div>
              <div className="rounded-md border border-l-2 border-l-destructive bg-destructive/5 p-2.5">
                <div className="mb-0.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  <TriangleAlert className="h-3.5 w-3.5 text-destructive" /> Mistake to avoid
                </div>
                <p className="text-sm text-foreground/90">{technique.mistake}</p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-3 border-t pt-3">
          <CompleteToggle kind="technique" id={technique.id} />
        </div>
      </div>
    </Card>
  );
}
