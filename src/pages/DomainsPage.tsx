import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { DomainDeepDive } from "@/components/sections/DomainDeepDive";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { cn } from "@/lib/utils";
import { DOMAINS } from "@/lib/domains";
import { DOMAIN_DEEP_DIVES } from "@/data/domains";
import type { Domain } from "@/types";

const CITY_LAYER: Record<string, string> = {
  business: "Needs & zoning",
  data: "Maps & records",
  application: "Buildings & services",
  technology: "Roads & utilities",
};

export function DomainsPage() {
  const [active, setActive] = useState<Domain>("business");
  const data = DOMAIN_DEEP_DIVES.find((d) => d.domain === active) ?? DOMAIN_DEEP_DIVES[0];

  useSetContextPanel(
    {
      title: `${data.name}`,
      domain: data.domain,
      keyIdea: data.whatItMeans,
      analogy: data.cityAnalogy,
      mistake: data.antiPatterns[0],
      artifact: data.deliverables[0],
      interview: `${data.name} is one of the four BDAT domains — ${data.cityAnalogy.toLowerCase()}`,
    },
    [data.id],
  );

  return (
    <div>
      <PageHeader
        kicker="Section 4"
        title="BDAT Domains"
        domain="business"
        description="Business, Data, Application, Technology — the four layers every architecture works through. Think of an enterprise like a city being planned."
      />

      {/* City analogy overview — four stacked layers */}
      <Card className="mb-5 p-4">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          The enterprise as a city — pick a layer
        </p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {DOMAIN_DEEP_DIVES.map((d) => (
            <button
              key={d.id}
              onClick={() => setActive(d.domain)}
              className={cn(
                "group rounded-lg border border-l-2 p-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-md",
                DOMAINS[d.domain].border,
                active === d.domain ? "bg-secondary shadow-sm" : "bg-card",
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn("text-sm font-semibold", DOMAINS[d.domain].text)}>
                  {DOMAINS[d.domain].label}
                </span>
                <span className={cn("h-2.5 w-2.5 rounded-full", DOMAINS[d.domain].dot)} />
              </div>
              <p className="mt-0.5 text-[11px] font-medium text-muted-foreground">{CITY_LAYER[d.domain]}</p>
              <p className="mt-1.5 line-clamp-2 text-xs leading-snug text-muted-foreground">
                {d.cityAnalogy.split("—")[1]?.trim() ?? d.cityAnalogy}
              </p>
              <span
                className={cn(
                  "mt-2 inline-flex items-center gap-1 text-[11px] font-medium",
                  active === d.domain ? DOMAINS[d.domain].text : "text-muted-foreground opacity-0 group-hover:opacity-100",
                )}
              >
                {active === d.domain ? "Viewing" : "View"} <ArrowRight className="h-3 w-3" />
              </span>
            </button>
          ))}
        </div>
        <p className="mt-3 rounded-md bg-muted/40 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">Trick:</span> Business decides, Data informs,
          Applications enable, Technology supports. The order matters — you plan the city's needs
          before you pour the roads.
        </p>
      </Card>

      <Card className="p-5">
        <DomainDeepDive data={data} />
      </Card>
    </div>
  );
}
