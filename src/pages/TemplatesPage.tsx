import { useMemo, useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { FilterBar } from "@/components/common/FilterBar";
import { TemplateLibrary } from "@/components/sections/TemplateLibrary";
import { DomainBadge } from "@/components/common/DomainBadge";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { cn } from "@/lib/utils";
import { TEMPLATES } from "@/data/templates";
import type { Domain } from "@/types";

export function TemplatesPage() {
  const [q, setQ] = useState("");
  const [domain, setDomain] = useState<Domain | "all">("all");
  const [activeId, setActiveId] = useState(TEMPLATES[0].id);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return TEMPLATES.filter((t) => {
      if (domain !== "all" && t.domain !== domain) return false;
      if (term && !`${t.name} ${t.purpose} ${t.whenToUse}`.toLowerCase().includes(term)) return false;
      return true;
    });
  }, [q, domain]);

  const template = TEMPLATES.find((t) => t.id === activeId) ?? filtered[0] ?? TEMPLATES[0];

  useSetContextPanel(
    {
      title: template.name,
      domain: template.domain,
      keyIdea: template.purpose,
      analogy: "Templates are starter files — copy, fill in, and you're 80% of the way to a usable artifact.",
      mistake: "Filling a template for its own sake. Only produce the artifact if it drives a decision.",
      artifact: template.name,
      interview: `I keep a small kit of reusable artifacts — like a ${template.name.toLowerCase()} — so I'm not starting from a blank page.`,
    },
    [template.id],
  );

  return (
    <div>
      <PageHeader
        kicker="Section 11"
        title="Templates"
        domain="application"
        description="Steal these. Reusable, frontend-only templates with example values filled in — vision one-pagers, maps, gap tables, ADRs, checklists and registers."
      />

      <FilterBar query={q} onQuery={setQ} placeholder="Filter templates…" domain={domain} onDomain={setDomain} count={filtered.length} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,260px)_1fr]">
        <div className="space-y-1.5">
          {filtered.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveId(t.id)}
              className={cn(
                "w-full rounded-md border border-l-2 p-2.5 text-left transition-colors",
                activeId === t.id ? "bg-secondary shadow-sm" : "bg-card hover:bg-secondary/50",
              )}
              style={{ borderLeftColor: `hsl(var(--${t.domain}))` }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">{t.name}</span>
              </div>
              <DomainBadge domain={t.domain} className="mt-1" showDot={false} />
            </button>
          ))}
        </div>

        <Card className="p-5">
          <TemplateLibrary template={template} />
        </Card>
      </div>
    </div>
  );
}
