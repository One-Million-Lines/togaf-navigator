import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { usePreferences } from "@/store/usePreferences";
import { CONCEPTS } from "@/data/concepts";
import { ADM_PHASES } from "@/data/admPhases";
import { DOMAIN_DEEP_DIVES } from "@/data/domains";
import { TECHNIQUES } from "@/data/techniques";
import { SCENARIOS } from "@/data/scenarios";
import type { ItemKind } from "@/types";

interface Track {
  kind: ItemKind;
  label: string;
  to: string;
  total: number;
  tone: "primary" | "accent" | "success" | "warning" | "danger";
}

export function ProgressTracker() {
  const { completed } = usePreferences();

  const tracks: Track[] = [
    { kind: "concept", label: "Core concepts", to: "/concepts", total: CONCEPTS.length, tone: "accent" },
    { kind: "phase", label: "ADM phases", to: "/adm", total: ADM_PHASES.length, tone: "primary" },
    { kind: "domain", label: "BDAT domains", to: "/domains", total: DOMAIN_DEEP_DIVES.length, tone: "success" },
    { kind: "technique", label: "Techniques", to: "/techniques", total: TECHNIQUES.length, tone: "warning" },
    { kind: "scenario", label: "Scenarios", to: "/scenarios", total: SCENARIOS.length, tone: "accent" },
  ];

  const countFor = (kind: ItemKind) => completed.filter((k) => k.startsWith(`${kind}:`)).length;
  const totalItems = tracks.reduce((a, t) => a + t.total, 0);
  const totalDone = tracks.reduce((a, t) => a + Math.min(countFor(t.kind), t.total), 0);
  const pct = totalItems ? Math.round((totalDone / totalItems) * 100) : 0;

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1.5 flex items-end justify-between">
          <span className="text-sm font-semibold text-foreground">Overall learning path</span>
          <span className="text-sm font-semibold tabular-nums text-accent">{pct}%</span>
        </div>
        <Progress value={pct} tone="accent" className="h-2.5" />
        <p className="mt-1 text-[11px] text-muted-foreground">
          {totalDone} of {totalItems} items marked as learned. Mark items as you go — it's saved on this device.
        </p>
      </div>

      <div className="space-y-2.5">
        {tracks.map((t) => {
          const done = Math.min(countFor(t.kind), t.total);
          const p = t.total ? Math.round((done / t.total) * 100) : 0;
          return (
            <Link key={t.kind} to={t.to} className="block rounded-md p-1.5 transition-colors hover:bg-secondary/50">
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{t.label}</span>
                <span className="tabular-nums text-muted-foreground">
                  {done}/{t.total}
                </span>
              </div>
              <Progress value={p} tone={t.tone} className={cn("h-1.5")} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
