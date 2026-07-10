import {
  Building2,
  PencilRuler,
  HelpCircle,
  Package,
  Ban,
  Link2,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DomainBadge } from "@/components/common/DomainBadge";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import { InfoBlock, BulletList, CompleteToggle, Callout } from "@/components/common/Blocks";
import { DOMAINS } from "@/lib/domains";
import { usePreferences } from "@/store/usePreferences";
import type { DomainDeepDiveData } from "@/types";

export function DomainDeepDive({ data }: { data: DomainDeepDiveData }) {
  const { explainSimply, practicalMode } = usePreferences();

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <DomainBadge domain={data.domain} className="mb-1.5" />
          <h2 className="text-base font-semibold text-foreground">{data.name}</h2>
        </div>
        <BookmarkButton kind="domain" id={data.id} />
      </div>

      <Callout label="City-planning analogy" tone="accent">
        <span className="inline-flex items-start gap-1.5">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
          {data.cityAnalogy}
        </span>
      </Callout>

      <p className="text-sm leading-relaxed text-foreground/90">{data.whatItMeans}</p>

      {!explainSimply && (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            <InfoBlock title="What architects model" icon={<Building2 className="h-3.5 w-3.5" />} accent={DOMAINS[data.domain].border}>
              <BulletList items={data.models} />
            </InfoBlock>
            <InfoBlock title="Typical diagrams" icon={<PencilRuler className="h-3.5 w-3.5" />}>
              <BulletList items={data.diagrams} />
            </InfoBlock>
            <InfoBlock title="Example questions" icon={<HelpCircle className="h-3.5 w-3.5" />}>
              <BulletList items={data.questions} />
            </InfoBlock>
            <InfoBlock
              title="Example deliverables"
              icon={<Package className="h-3.5 w-3.5" />}
              accent={practicalMode ? DOMAINS[data.domain].border : "border-l-border"}
              className={practicalMode ? DOMAINS[data.domain].surface : ""}
            >
              <BulletList items={data.deliverables} />
            </InfoBlock>
          </div>

          <InfoBlock title="Anti-patterns to avoid" icon={<Ban className="h-3.5 w-3.5 text-destructive" />} accent="border-l-destructive">
            <BulletList items={data.antiPatterns} />
          </InfoBlock>
        </>
      )}

      <InfoBlock title="How it connects to the other domains" icon={<Link2 className="h-3.5 w-3.5" />}>
        <div className="space-y-1.5">
          {data.connections.map((c) => (
            <div key={c.to} className="flex items-start gap-2 text-sm">
              <span className={cn("mt-0.5 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase", DOMAINS[c.to].chip)}>
                {c.label} {DOMAINS[c.to].label}
              </span>
              <span className="flex-1 text-foreground/90">{c.note}</span>
            </div>
          ))}
        </div>
      </InfoBlock>

      <div className="border-t pt-3">
        <CompleteToggle kind="domain" id={data.id} />
      </div>
    </div>
  );
}
