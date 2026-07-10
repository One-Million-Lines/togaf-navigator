import { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { ScenarioWalkthrough } from "@/components/sections/ScenarioWalkthrough";
import { DifficultyBadge } from "@/components/common/DifficultyBadge";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { cn } from "@/lib/utils";
import { SCENARIOS } from "@/data/scenarios";

export function ScenariosPage() {
  const [activeId, setActiveId] = useState(SCENARIOS[0].id);
  const scenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  useSetContextPanel(
    {
      title: scenario.title,
      domain: "business",
      keyIdea: scenario.problem,
      analogy: "Every real programme is just the ADM applied end to end — vision, domains, gaps, roadmap, governance.",
      mistake: scenario.risks[0],
      artifact: scenario.artifacts[0],
      interview: scenario.story,
    },
    [scenario.id],
  );

  return (
    <div>
      <PageHeader
        kicker="Section 9"
        title="Real Scenarios"
        domain="business"
        description="TOGAF made concrete. Six end-to-end walkthroughs showing how the ADM, BDAT domains, artifacts, roadmap and governance come together on real programmes."
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,300px)_1fr]">
        {/* Scenario list */}
        <div className="space-y-2">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className={cn(
                "w-full rounded-lg border border-l-2 border-l-business p-3 text-left transition-colors",
                activeId === s.id ? "bg-secondary shadow-sm" : "bg-card hover:bg-secondary/50",
              )}
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <DifficultyBadge level={s.difficulty} />
              </div>
              <h3 className="text-sm font-semibold leading-tight text-foreground">{s.title}</h3>
              <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{s.tagline}</p>
            </button>
          ))}
        </div>

        {/* Walkthrough */}
        <Card className="p-5">
          <ScenarioWalkthrough scenario={scenario} />
        </Card>
      </div>
    </div>
  );
}
