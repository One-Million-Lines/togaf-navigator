import { useState } from "react";
import { ChevronDown, Lightbulb, Repeat, Building, TriangleAlert, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { DomainBadge } from "@/components/common/DomainBadge";
import { DifficultyBadge } from "@/components/common/DifficultyBadge";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import { CompleteToggle } from "@/components/common/Blocks";
import { DOMAINS } from "@/lib/domains";
import { usePreferences } from "@/store/usePreferences";
import type { Concept } from "@/types";

export function ConceptCard({ concept }: { concept: Concept }) {
  const [open, setOpen] = useState(false);
  const { explainSimply, practicalMode } = usePreferences();

  return (
    <Card className={cn("overflow-hidden border-l-2", DOMAINS[concept.domain].border)}>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
              <DomainBadge domain={concept.domain} />
              <DifficultyBadge level={concept.difficulty} />
            </div>
            <h3 className="text-sm font-semibold leading-tight text-foreground">{concept.name}</h3>
          </div>
          <BookmarkButton kind="concept" id={concept.id} />
        </div>

        {/* Always-visible one-liner */}
        <div className="mt-2 flex items-start gap-2 rounded-md bg-accent/5 px-2.5 py-2">
          <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
          <p className="text-sm font-medium leading-snug text-foreground/90">{concept.oneSentence}</p>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{concept.simple}</p>

        {!explainSimply && (
          <>
            <button
              onClick={() => setOpen((v) => !v)}
              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              {open ? "Hide detail" : "Analogy, example & pitfalls"}
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
            </button>

            {open && (
              <div className="mt-3 space-y-2.5">
                <Facet
                  icon={<Repeat className="h-3.5 w-3.5 text-accent" />}
                  label="Technical analogy"
                >
                  {concept.analogy}
                </Facet>
                <Facet
                  icon={<Building className="h-3.5 w-3.5 text-business" />}
                  label="Real-world example"
                  highlight={practicalMode}
                >
                  {concept.example}
                </Facet>
                <Facet
                  icon={<TriangleAlert className="h-3.5 w-3.5 text-destructive" />}
                  label="Common confusion"
                >
                  {concept.confusion}
                </Facet>
              </div>
            )}
          </>
        )}

        <div className="mt-3 flex items-center justify-between border-t pt-3">
          <CompleteToggle kind="concept" id={concept.id} />
          {explainSimply && (
            <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <Lightbulb className="h-3 w-3" /> Simplified view
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}

function Facet({
  icon,
  label,
  children,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div className={cn("rounded-md border p-2.5", highlight ? "border-business/30 bg-business/5" : "bg-muted/30")}>
      <div className="mb-0.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {icon}
        {label}
      </div>
      <p className="text-sm leading-relaxed text-foreground/90">{children}</p>
    </div>
  );
}
