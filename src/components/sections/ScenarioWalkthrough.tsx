import {
  Users,
  Workflow,
  Package,
  Map as MapIcon,
  TriangleAlert,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DifficultyBadge } from "@/components/common/DifficultyBadge";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import { CompleteToggle, Callout } from "@/components/common/Blocks";
import { DomainBadge } from "@/components/common/DomainBadge";
import { DOMAINS } from "@/lib/domains";
import { ADM_PHASES } from "@/data/admPhases";
import type { Scenario, Domain } from "@/types";

const phaseByCode = Object.fromEntries(ADM_PHASES.map((p) => [p.code, p]));
const BDAT: Domain[] = ["business", "data", "application", "technology"];

export function ScenarioWalkthrough({ scenario }: { scenario: Scenario }) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <DifficultyBadge level={scenario.difficulty} />
          <h2 className="mt-1.5 text-base font-semibold text-foreground">{scenario.title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{scenario.tagline}</p>
        </div>
        <BookmarkButton kind="scenario" id={scenario.id} />
      </div>

      <Callout label="Business problem">{scenario.problem}</Callout>

      {/* Stakeholders */}
      <Section icon={<Users className="h-3.5 w-3.5" />} title="Stakeholders">
        <div className="flex flex-wrap gap-1.5">
          {scenario.stakeholders.map((s) => (
            <span key={s} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
              {s}
            </span>
          ))}
        </div>
      </Section>

      {/* ADM phases used */}
      <Section icon={<Workflow className="h-3.5 w-3.5" />} title="ADM phases used">
        <div className="space-y-1.5">
          {scenario.phases.map((ph) => {
            const meta = phaseByCode[ph.code];
            const domain = (meta?.domain ?? "governance") as Domain;
            return (
              <div key={ph.code} className="flex items-start gap-2.5">
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded text-[11px] font-bold",
                    DOMAINS[domain].surface,
                    DOMAINS[domain].text,
                  )}
                >
                  {ph.code}
                </span>
                <p className="text-sm text-foreground/90">
                  <span className="font-medium">{meta?.name.replace(/^Phase [A-Z] — /, "") ?? ph.code}: </span>
                  {ph.note}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* BDAT impact */}
      <Section icon={<span className="text-[11px] font-bold">BDAT</span>} title="BDAT impact">
        <div className="grid gap-2 sm:grid-cols-2">
          {BDAT.map((d) => (
            <div key={d} className={cn("rounded-md border border-l-2 p-2.5", DOMAINS[d].border, DOMAINS[d].surface)}>
              <DomainBadge domain={d} />
              <p className="mt-1 text-xs leading-relaxed text-foreground/90">{scenario.bdat[d]}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Roadmap */}
      <Section icon={<MapIcon className="h-3.5 w-3.5" />} title="Roadmap">
        <div className="grid gap-2 sm:grid-cols-3">
          {scenario.roadmap.map((w, i) => (
            <div key={i} className="rounded-md border bg-card p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-foreground">{w.wave}</span>
              </div>
              <span className="text-[10px] font-medium uppercase tracking-wide text-accent">{w.horizon}</span>
              <ul className="mt-1.5 space-y-1">
                {w.items.map((it, j) => (
                  <li key={j} className="flex gap-1.5 text-xs text-foreground/90">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Artifacts */}
      <Section icon={<Package className="h-3.5 w-3.5" />} title="Key artifacts">
        <div className="flex flex-wrap gap-1.5">
          {scenario.artifacts.map((a) => (
            <span key={a} className="rounded-md border bg-card px-2 py-0.5 text-xs text-foreground/80">
              {a}
            </span>
          ))}
        </div>
      </Section>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-md border border-l-2 border-l-destructive bg-destructive/5 p-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-destructive">
            <TriangleAlert className="h-3.5 w-3.5" /> Risks
          </div>
          <ul className="space-y-1">
            {scenario.risks.map((r, i) => (
              <li key={i} className="flex gap-2 text-sm text-foreground/90">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-destructive" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-md border border-l-2 border-l-governance bg-governance/5 p-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-governance">
            <ShieldCheck className="h-3.5 w-3.5" /> Governance points
          </div>
          <ul className="space-y-1">
            {scenario.governance.map((g, i) => (
              <li key={i} className="flex gap-2 text-sm text-foreground/90">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-governance" />
                {g}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-md border border-l-2 border-l-accent bg-accent/5 p-3">
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-accent">
          <BookOpen className="h-3.5 w-3.5" /> Final architecture story
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">{scenario.story}</p>
      </div>

      <div className="border-t pt-3">
        <CompleteToggle kind="scenario" id={scenario.id} />
      </div>
    </div>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {icon}
        {title}
      </div>
      {children}
    </div>
  );
}
