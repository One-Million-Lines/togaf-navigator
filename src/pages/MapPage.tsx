import { useNavigate } from "react-router-dom";
import { ArrowRight, Layers } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/common/Icon";
import { DomainBadge } from "@/components/common/DomainBadge";
import { AdmWheel } from "@/components/sections/AdmWheel";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { DOMAINS } from "@/lib/domains";
import { TOGAF_PARTS, MAP_BDAT } from "@/data/togafMap";
import { cn } from "@/lib/utils";

export function MapPage() {
  const navigate = useNavigate();

  useSetContextPanel({
    title: "The TOGAF Map",
    domain: "governance",
    keyIdea:
      "TOGAF is modular. The ADM is the method in the middle; everything else — concepts, techniques, content, governance and guides — supports it.",
    analogy:
      "Like a framework's docs: a 'getting started' method (ADM), an API reference (content), recipes (guides) and contribution rules (governance).",
    mistake:
      "Thinking you must use all of TOGAF. You tailor it — take the ADM and the parts you need, drop the rest.",
    artifact: "A one-page framework overview you can show a new architect on day one.",
    interview:
      "I'd describe TOGAF as a modular EA framework whose core is the ADM, with Requirements Management at the centre, working across the four BDAT domains and wrapped in governance.",
  });

  return (
    <div>
      <PageHeader
        kicker="Section 1"
        title="TOGAF Map"
        domain="governance"
        description="The whole framework on one screen. Start here, then dive into any part. TOGAF is modular — the ADM is the engine, everything else supports it."
      />

      {/* The engine: ADM wheel + BDAT + governance framing */}
      <Card className="mb-5 overflow-hidden">
        <div className="grid gap-6 p-5 lg:grid-cols-[minmax(0,360px)_1fr]">
          <div className="flex flex-col items-center">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              The ADM — the method at the centre
            </p>
            <AdmWheel onSelect={() => navigate("/adm")} />
            <button
              onClick={() => navigate("/adm")}
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              Open the ADM Explorer <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="flex flex-col justify-center gap-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">How to read this framework</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                The <span className="font-medium text-requirements">ADM</span> is a repeatable cycle
                for developing architecture. <span className="font-medium text-requirements">Requirements Management</span>{" "}
                sits at its centre, feeding every phase. Each phase works across the four{" "}
                <span className="font-medium">BDAT</span> domains, and the whole thing is kept honest
                by <span className="font-medium text-governance">governance</span>.
              </p>
            </div>

            {/* BDAT pillars */}
            <div>
              <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Layers className="h-3.5 w-3.5" /> The four domains every phase touches
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {MAP_BDAT.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => navigate("/domains")}
                    className={cn(
                      "rounded-md border border-l-2 p-2.5 text-left transition-colors hover:bg-secondary/50",
                      DOMAINS[p.domain].border,
                    )}
                  >
                    <DomainBadge domain={p.domain} />
                    <p className="mt-1.5 text-[11px] leading-tight text-muted-foreground">{p.note}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* cross-cutting bands */}
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-md border border-l-2 border-l-requirements bg-requirements/5 p-2.5">
                <DomainBadge domain="requirements" />
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Central hub — every phase reads and writes requirements.
                </p>
              </div>
              <div className="rounded-md border border-l-2 border-l-governance bg-governance/5 p-2.5">
                <DomainBadge domain="governance" />
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Wraps everything — keeps delivery aligned to decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* The modular library: 7 parts */}
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">The modular framework — 7 parts</h2>
        <span className="text-xs text-muted-foreground">Click any part to explore it</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {TOGAF_PARTS.map((part) => (
          <button
            key={part.id}
            onClick={() => navigate(part.to)}
            className={cn(
              "group flex flex-col rounded-lg border border-l-2 bg-card p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md",
              DOMAINS[part.domain].border,
            )}
          >
            <div className="mb-2 flex items-center justify-between">
              <div className={cn("flex h-8 w-8 items-center justify-center rounded-md", DOMAINS[part.domain].surface)}>
                <Icon name={part.icon} className={cn("h-4 w-4", DOMAINS[part.domain].text)} />
              </div>
              <span className="text-lg font-bold tabular-nums text-muted-foreground/40">{part.n}</span>
            </div>
            <h3 className="text-sm font-semibold leading-tight text-foreground group-hover:text-accent">
              {part.title}
            </h3>
            <p className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground">{part.blurb}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
              Explore <ArrowRight className="h-3 w-3" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
