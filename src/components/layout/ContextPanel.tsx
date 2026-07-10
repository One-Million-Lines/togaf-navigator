import { Lightbulb, Repeat, TriangleAlert, FileText, Mic, Info } from "lucide-react";
import { DomainBadge } from "@/components/common/DomainBadge";
import { useContextPanel } from "./context-panel-store";

/** The persistent right-hand context rail (spec: core layout §3). */
export function ContextPanel() {
  const { data } = useContextPanel();

  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-72 shrink-0 overflow-y-auto border-l bg-muted/30 px-4 py-5 xl:block">
      {data ? (
        <div className="space-y-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Context
            </p>
            <h2 className="mt-0.5 text-sm font-semibold leading-tight text-foreground">{data.title}</h2>
            {data.domain && <DomainBadge domain={data.domain} className="mt-1.5" />}
          </div>

          <PanelBlock icon={<Lightbulb className="h-3.5 w-3.5 text-warning" />} label="Key idea">
            {data.keyIdea}
          </PanelBlock>
          <PanelBlock icon={<Repeat className="h-3.5 w-3.5 text-accent" />} label="Real-life analogy">
            {data.analogy}
          </PanelBlock>
          <PanelBlock icon={<TriangleAlert className="h-3.5 w-3.5 text-destructive" />} label="Common mistake">
            {data.mistake}
          </PanelBlock>
          <PanelBlock icon={<FileText className="h-3.5 w-3.5 text-business" />} label="Useful artifact">
            {data.artifact}
          </PanelBlock>
          <PanelBlock icon={<Mic className="h-3.5 w-3.5 text-application" />} label="Interview explanation">
            {data.interview}
          </PanelBlock>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Info className="h-4 w-4 text-accent" />
            How to use this
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            This rail follows you around. Open any concept, ADM phase, domain or scenario and it fills
            with the five things that actually help you remember and explain it:
          </p>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li className="flex gap-2"><Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning" /> The single key idea</li>
            <li className="flex gap-2"><Repeat className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" /> A real-life analogy</li>
            <li className="flex gap-2"><TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destructive" /> The common mistake</li>
            <li className="flex gap-2"><FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-business" /> A useful artifact</li>
            <li className="flex gap-2"><Mic className="mt-0.5 h-3.5 w-3.5 shrink-0 text-application" /> How to say it in an interview</li>
          </ul>
          <div className="rounded-md border bg-card p-3 text-xs text-muted-foreground">
            Tip: press <kbd className="rounded border bg-muted px-1 py-0.5 text-[10px]">⌘K</kbd> to
            search across every concept, phase, template and scenario.
          </div>
        </div>
      )}
    </aside>
  );
}

function PanelBlock({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-md border bg-card p-3">
      <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        {icon}
        {label}
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
