import { useState } from "react";
import { LayoutGrid, CircleDot } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { AdmWheel } from "@/components/sections/AdmWheel";
import { AdmPhaseDetail } from "@/components/sections/AdmPhaseDetail";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { cn } from "@/lib/utils";
import { DOMAINS } from "@/lib/domains";
import { ADM_PHASES } from "@/data/admPhases";

export function AdmPage() {
  const [activeCode, setActiveCode] = useState("A");
  const [view, setView] = useState<"wheel" | "flow">("wheel");
  const phase = ADM_PHASES.find((p) => p.code === activeCode) ?? ADM_PHASES[1];

  useSetContextPanel(
    {
      title: `Phase ${phase.code} — ${phase.name.replace(/^Phase [A-Z] — /, "").replace(/^Phase [A-Z]: /, "")}`,
      domain: phase.domain,
      keyIdea: phase.purpose,
      analogy: phase.shortcut,
      mistake: phase.mistakes[0],
      artifact: phase.artifacts[0],
      interview: phase.interview,
    },
    [phase.id],
  );

  return (
    <div>
      <PageHeader
        kicker="Section 3"
        title="ADM Explorer"
        domain="requirements"
        description="The Architecture Development Method is TOGAF's engine — a repeatable cycle. Click any phase to see what it's for, what goes in and out, and how to explain it."
        actions={
          <div className="flex items-center gap-1 rounded-md border bg-card p-0.5">
            <ViewToggle active={view === "wheel"} onClick={() => setView("wheel")} icon={<CircleDot className="h-3.5 w-3.5" />} label="Wheel" />
            <ViewToggle active={view === "flow"} onClick={() => setView("flow")} icon={<LayoutGrid className="h-3.5 w-3.5" />} label="Flow" />
          </div>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,380px)_1fr]">
        {/* Navigator */}
        <div className="space-y-3">
          <Card className="p-4">
            {view === "wheel" ? (
              <AdmWheel activeCode={activeCode} onSelect={setActiveCode} size={340} />
            ) : (
              <div className="space-y-1.5">
                {ADM_PHASES.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveCode(p.code)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-md border border-l-2 px-3 py-2 text-left transition-colors",
                      DOMAINS[p.domain].border,
                      activeCode === p.code ? "bg-secondary" : "hover:bg-secondary/50",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold",
                        DOMAINS[p.domain].surface,
                        DOMAINS[p.domain].text,
                      )}
                    >
                      {p.code}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-xs font-medium text-foreground">
                      {p.name.replace(/^Phase [A-Z] — /, "")}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </Card>

          <div className="rounded-md border border-dashed bg-muted/30 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
            The ADM is a cycle, not a straight line. You loop back as you learn, and{" "}
            <span className="font-medium text-requirements">Requirements Management</span> sits in the
            middle feeding every phase.
          </div>
        </div>

        {/* Detail */}
        <Card className="p-5">
          <AdmPhaseDetail phase={phase} />
        </Card>
      </div>
    </div>
  );
}

function ViewToggle({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors",
        active ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {icon}
      {label}
    </button>
  );
}
