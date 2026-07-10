import { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { ComparisonMatrix } from "@/components/sections/ComparisonMatrix";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { cn } from "@/lib/utils";
import { COMPARISONS } from "@/data/comparisons";

export function ComparisonsPage() {
  const [activeId, setActiveId] = useState(COMPARISONS[0].id);
  const comparison = COMPARISONS.find((c) => c.id === activeId) ?? COMPARISONS[0];

  useSetContextPanel(
    {
      title: comparison.title,
      domain: "governance",
      keyIdea: `${comparison.overlap}`,
      analogy: "These aren't rivals — they operate at different altitudes and complement each other.",
      mistake: `Treating ${comparison.a} and ${comparison.b} as either/or when most orgs use both.`,
      artifact: "A one-slide 'how our frameworks fit together' picture for leadership.",
      interview: comparison.together,
    },
    [comparison.id],
  );

  return (
    <div>
      <PageHeader
        kicker="Section 10"
        title="Comparisons"
        domain="governance"
        description="TOGAF next to the other frameworks people ask about. Where each is strong, where they overlap, and how they actually work together — because it's rarely either/or."
      />

      {/* Selector */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        {COMPARISONS.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveId(c.id)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
              activeId === c.id
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-input bg-card text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            {c.title}
          </button>
        ))}
      </div>

      <Card className="p-5">
        <ComparisonMatrix comparison={comparison} />
      </Card>
    </div>
  );
}
