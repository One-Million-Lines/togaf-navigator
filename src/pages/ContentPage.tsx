import { FileText, Boxes, Package, Database, Library, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { DomainBadge } from "@/components/common/DomainBadge";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { cn } from "@/lib/utils";
import { DOMAINS } from "@/lib/domains";
import { CONTENT_ITEMS, METAMODEL } from "@/data/content";
import type { ContentItem } from "@/types";

const GROUPS: { key: ContentItem["group"]; label: string; icon: React.ReactNode; blurb: string }[] = [
  { key: "deliverable", label: "Deliverables", icon: <FileText className="h-4 w-4" />, blurb: "Formal, signed-off outputs of a project — the contractual artifacts." },
  { key: "artifact", label: "Artifacts", icon: <Boxes className="h-4 w-4" />, blurb: "The models, diagrams and matrices that make up deliverables." },
  { key: "building-block", label: "Building blocks", icon: <Package className="h-4 w-4" />, blurb: "Reusable capabilities — ABBs (what) and SBBs (which product)." },
  { key: "repository", label: "Repository & landscape", icon: <Database className="h-4 w-4" />, blurb: "Where architecture knowledge and the current state live." },
  { key: "reference", label: "Reference library", icon: <Library className="h-4 w-4" />, blurb: "External and internal reference material and standards." },
];

const metaById = Object.fromEntries(METAMODEL.map((m) => [m.id, m]));

export function ContentPage() {
  useSetContextPanel({
    title: "Architecture Content",
    domain: "application",
    keyIdea:
      "TOGAF's content framework gives every output a place and a name — deliverables contain artifacts, artifacts describe building blocks, and the metamodel links them all.",
    analogy: "Like a type system for architecture documents: everything has a defined shape and relationships.",
    mistake: "Producing beautiful diagrams that live nowhere and connect to nothing — content with no metamodel.",
    artifact: "A populated Architecture Repository with a clear folder for standards, landscape and governance.",
    interview:
      "I'd explain the content metamodel: stakeholders have concerns, addressed by viewpoints and views, tracing through requirements to capabilities, processes, data, apps and technology.",
  });

  return (
    <div>
      <PageHeader
        kicker="Section 7"
        title="Architecture Content"
        domain="application"
        description="What architecture actually produces, and how the pieces fit. Deliverables contain artifacts; artifacts describe building blocks; the metamodel ties everything together."
      />

      {/* Content groups */}
      <div className="space-y-4">
        {GROUPS.map((g) => {
          const items = CONTENT_ITEMS.filter((c) => c.group === g.key);
          if (items.length === 0) return null;
          return (
            <Card key={g.key} className="p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-application/10 text-application">
                  {g.icon}
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">{g.label}</h2>
                  <p className="text-xs text-muted-foreground">{g.blurb}</p>
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((c) => (
                  <div key={c.id} className="rounded-md border bg-muted/20 p-3">
                    <h3 className="text-xs font-semibold text-foreground">{c.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{c.description}</p>
                    <p className="mt-1.5 text-[11px] italic text-foreground/70">e.g. {c.example}</p>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Content metamodel */}
      <div className="mt-6 mb-2">
        <h2 className="text-sm font-semibold text-foreground">Mini content metamodel</h2>
        <p className="text-xs text-muted-foreground">
          The core entities and how they connect. Follow the arrows — this is the backbone of traceability.
        </p>
      </div>
      <Card className="p-4">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {METAMODEL.map((m) => (
            <div
              key={m.id}
              className={cn("rounded-md border border-l-2 bg-card p-3", DOMAINS[m.domain].border)}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-foreground">{m.name}</h3>
                <DomainBadge domain={m.domain} showDot={false} />
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{m.description}</p>
              <p className="mt-1 text-[11px] italic text-foreground/70">e.g. {m.example}</p>
              {m.links.length > 0 && (
                <div className="mt-2 flex flex-wrap items-center gap-1">
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  {m.links.map((l) => (
                    <span
                      key={l}
                      className={cn(
                        "rounded px-1.5 py-0.5 text-[10px] font-medium",
                        metaById[l] ? DOMAINS[metaById[l].domain].chip : "bg-secondary text-secondary-foreground",
                      )}
                    >
                      {metaById[l]?.name ?? l}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
