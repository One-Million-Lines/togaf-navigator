import {
  Target,
  HelpCircle,
  LogIn,
  Activity,
  LogOut,
  Users,
  FileText,
  TriangleAlert,
  Building,
  Zap,
  Mic,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DomainBadge } from "@/components/common/DomainBadge";
import { DifficultyBadge } from "@/components/common/DifficultyBadge";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import { InfoBlock, BulletList, CompleteToggle, Callout } from "@/components/common/Blocks";
import { DOMAINS } from "@/lib/domains";
import { usePreferences } from "@/store/usePreferences";
import type { AdmPhase } from "@/types";

export function AdmPhaseDetail({ phase }: { phase: AdmPhase }) {
  const { explainSimply, practicalMode } = usePreferences();
  const meta = DOMAINS[phase.domain];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 text-lg font-bold",
              meta.surface,
              meta.text,
            )}
            style={{ borderColor: `hsl(var(--${phase.domain}) / 0.4)` }}
          >
            {phase.code}
          </div>
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <DomainBadge domain={phase.domain} />
              <DifficultyBadge level={phase.difficulty} />
            </div>
            <h2 className="text-base font-semibold leading-tight text-foreground">{phase.name}</h2>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <BookmarkButton kind="phase" id={phase.id} />
        </div>
      </div>

      <Callout label="Purpose">{phase.purpose}</Callout>

      <div className="grid gap-2 sm:grid-cols-2">
        <Callout label="Shortcut — remember it like this" tone="accent">
          {phase.shortcut}
        </Callout>
        <Callout label="Interview answer" tone="info">
          {phase.interview}
        </Callout>
      </div>

      {!explainSimply && (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            <InfoBlock title="Questions answered" icon={<HelpCircle className="h-3.5 w-3.5" />} accent="border-l-requirements">
              <BulletList items={phase.questions} />
            </InfoBlock>
            <InfoBlock title="Activities" icon={<Activity className="h-3.5 w-3.5" />} accent="border-l-business">
              <BulletList items={phase.activities} />
            </InfoBlock>
            <InfoBlock title="Inputs" icon={<LogIn className="h-3.5 w-3.5" />}>
              <BulletList items={phase.inputs} />
            </InfoBlock>
            <InfoBlock title="Outputs" icon={<LogOut className="h-3.5 w-3.5" />} accent="border-l-application">
              <BulletList items={phase.outputs} />
            </InfoBlock>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <InfoBlock title="Stakeholders involved" icon={<Users className="h-3.5 w-3.5" />}>
              <div className="flex flex-wrap gap-1.5">
                {phase.stakeholders.map((s) => (
                  <span key={s} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </InfoBlock>
            <InfoBlock
              title="Common artifacts"
              icon={<FileText className="h-3.5 w-3.5" />}
              accent={practicalMode ? "border-l-business" : "border-l-border"}
              className={practicalMode ? "bg-business/5" : ""}
            >
              <div className="flex flex-wrap gap-1.5">
                {phase.artifacts.map((a) => (
                  <span key={a} className="rounded-md border bg-card px-2 py-0.5 text-xs text-foreground/80">
                    {a}
                  </span>
                ))}
              </div>
            </InfoBlock>
          </div>
        </>
      )}

      <InfoBlock
        title="Practical example"
        icon={<Building className="h-3.5 w-3.5" />}
        accent="border-l-business"
        className={practicalMode ? "ring-1 ring-business/20" : ""}
      >
        {phase.example}
      </InfoBlock>

      {!explainSimply && (
        <InfoBlock title="Common mistakes" icon={<TriangleAlert className="h-3.5 w-3.5 text-destructive" />} accent="border-l-destructive">
          <BulletList items={phase.mistakes} />
        </InfoBlock>
      )}

      <div className="flex items-center justify-between border-t pt-3">
        <CompleteToggle kind="phase" id={phase.id} />
        <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
          <Zap className="h-3 w-3" /> Phase {phase.code}
        </span>
      </div>
    </div>
  );
}
