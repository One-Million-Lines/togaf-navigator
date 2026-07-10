import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/common/Icon";
import { RoleLens } from "@/components/sections/RoleLens";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { GOVERNANCE_CONCEPTS } from "@/data/governance";
import { ROLES } from "@/data/roles";

export function GovernancePage() {
  useSetContextPanel({
    title: "EA Capability & Governance",
    domain: "governance",
    keyIdea:
      "Governance is how architecture stays real: a board makes decisions, compliance checks keep delivery aligned, and contracts + a decision log make trade-offs explicit.",
    analogy: "Like code review, CI gates and RFCs for the whole organisation's technical direction.",
    mistake: "Setting up a governance board that only says 'no' and slows everyone down, instead of enabling teams.",
    artifact: "A lightweight governance log + architecture contract template teams actually use.",
    interview:
      "I'd describe the architecture board, compliance reviews, architecture contracts and decision rights — and stress that good governance enables delivery rather than blocking it.",
  });

  return (
    <div>
      <PageHeader
        kicker="Section 8"
        title="EA Capability & Governance"
        domain="governance"
        description="How to run architecture as a function, not a one-off project — the board, compliance, contracts, decision rights and maturity. Plus who does what."
      />

      {/* Governance concepts */}
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">The governance operating model</h2>
      </div>
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {GOVERNANCE_CONCEPTS.map((g) => (
          <Card key={g.id} className="border-l-2 border-l-governance p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-governance/10 text-governance">
                <Icon name={g.icon} className="h-4 w-4" />
              </span>
              <h3 className="text-sm font-semibold leading-tight text-foreground">{g.name}</h3>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">{g.what}</p>
            <div className="mt-2 rounded-md bg-muted/30 p-2">
              <p className="text-[11px] leading-relaxed text-foreground/80">
                <span className="font-semibold text-governance">Why it matters: </span>
                {g.why}
              </p>
            </div>
            <p className="mt-1.5 text-[11px] italic text-foreground/70">e.g. {g.example}</p>
          </Card>
        ))}
      </div>

      {/* Role cards */}
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">Role cards — who does what</h2>
        <span className="text-xs text-muted-foreground">Set a role in the top bar to spotlight it</span>
      </div>
      <RoleLens roles={ROLES} />
    </div>
  );
}
