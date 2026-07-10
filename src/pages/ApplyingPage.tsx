import { useState } from "react";
import { ArrowUpRight, ArrowDownRight, TriangleAlert, Sparkle, RefreshCw } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/common/Icon";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import { Callout } from "@/components/common/Blocks";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { cn } from "@/lib/utils";
import { DOMAINS } from "@/lib/domains";
import { APPLY_CONTEXTS } from "@/data/applying";
import { ADM_PHASES } from "@/data/admPhases";

export function ApplyingPage() {
  const [activeId, setActiveId] = useState(APPLY_CONTEXTS[0].id);
  const ctx = APPLY_CONTEXTS.find((c) => c.id === activeId) ?? APPLY_CONTEXTS[0];

  useSetContextPanel(
    {
      title: `Applying the ADM — ${ctx.name}`,
      domain: "technology",
      keyIdea: ctx.admShift,
      analogy: "The ADM is a method, not a script — you re-weight the phases to fit the situation.",
      mistake: ctx.watchOut[0],
      artifact: "A one-page 'tailoring note' saying which phases you emphasised and why.",
      interview: ctx.recommendation,
    },
    [ctx.id],
  );

  return (
    <div>
      <PageHeader
        kicker="Section 6"
        title="Applying the ADM"
        domain="technology"
        description="The ADM is the same method everywhere, but you re-weight it by context. Pick your situation to see what to emphasise, what to lighten, and what to watch out for."
      />

      {/* Context selector */}
      <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {APPLY_CONTEXTS.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveId(c.id)}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center transition-all hover:-translate-y-0.5 hover:shadow-sm",
              activeId === c.id ? "border-accent/40 bg-accent/5 shadow-sm" : "bg-card",
            )}
          >
            <Icon name={c.icon} className={cn("h-5 w-5", activeId === c.id ? "text-accent" : "text-muted-foreground")} />
            <span className={cn("text-[11px] font-medium leading-tight", activeId === c.id ? "text-accent" : "text-foreground")}>
              {c.name}
            </span>
          </button>
        ))}
      </div>

      {/* Recommendations */}
      <Card className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Icon name={ctx.icon} className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">{ctx.name}</h2>
              <p className="mt-0.5 max-w-2xl text-sm text-muted-foreground">{ctx.summary}</p>
            </div>
          </div>
          <BookmarkButton kind="technique" id={`apply-${ctx.id}`} />
        </div>

        <div className="mt-4">
          <Callout label="How the ADM shifts" tone="accent">
            <span className="inline-flex items-start gap-1.5">
              <RefreshCw className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
              {ctx.admShift}
            </span>
          </Callout>
        </div>

        {/* Affected phases */}
        <div className="mt-4">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Phases most affected
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ADM_PHASES.map((p) => {
              const on = ctx.keyPhases.includes(p.code);
              return (
                <span
                  key={p.code}
                  title={p.name}
                  className={cn(
                    "flex h-7 min-w-7 items-center justify-center rounded-md border px-1.5 text-xs font-bold transition-colors",
                    on
                      ? cn(DOMAINS[p.domain].surface, DOMAINS[p.domain].text)
                      : "border-dashed text-muted-foreground/40",
                  )}
                  style={on ? { borderColor: `hsl(var(--${p.domain}) / 0.4)` } : undefined}
                >
                  {p.code}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-md border border-l-2 border-l-success bg-success/5 p-3">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-success">
              <ArrowUpRight className="h-3.5 w-3.5" /> Emphasise
            </div>
            <ul className="space-y-1">
              {ctx.emphasise.map((e, i) => (
                <li key={i} className="flex gap-2 text-sm text-foreground/90">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-success" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border border-l-2 border-l-muted-foreground/40 bg-muted/30 p-3">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              <ArrowDownRight className="h-3.5 w-3.5" /> Lighten / de-emphasise
            </div>
            <ul className="space-y-1">
              {ctx.deEmphasise.map((e, i) => (
                <li key={i} className="flex gap-2 text-sm text-foreground/90">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/50" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-3 rounded-md border border-l-2 border-l-warning bg-warning/10 p-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-warning-foreground">
            <TriangleAlert className="h-3.5 w-3.5" /> Watch out for
          </div>
          <ul className="grid gap-1 sm:grid-cols-2">
            {ctx.watchOut.map((w, i) => (
              <li key={i} className="flex gap-2 text-sm text-foreground/90">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-warning" />
                {w}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3 flex items-start gap-2 rounded-md bg-primary/5 p-3">
          <Sparkle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="text-sm font-medium text-foreground">
            <span className="text-primary">Recommendation: </span>
            {ctx.recommendation}
          </p>
        </div>
      </Card>
    </div>
  );
}
