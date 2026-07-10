import { Lightbulb, Brain } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { DomainBadge } from "@/components/common/DomainBadge";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { cn } from "@/lib/utils";
import { DOMAINS } from "@/lib/domains";
import { MEMORY_AIDS } from "@/data/memoryAids";

export function TricksPage() {
  useSetContextPanel({
    title: "Tricks & Memory Aids",
    domain: "application",
    keyIdea:
      "A handful of one-liners carry most of TOGAF. 'Business decides, Data informs, Applications enable, Technology supports' — and 'architecture is structured decision-making, not diagrams'.",
    analogy: "Like mnemonics for the OSI layers — the phrase sticks, the detail follows.",
    mistake: "Memorising phase letters but not what they're for. Learn the meaning, use the mnemonic to recall order.",
    artifact: "A single index card of mnemonics you can glance at before an interview or a board meeting.",
    interview: "Drop one of these lines and you sound like you actually get it — then back it with an example.",
  });

  return (
    <div>
      <PageHeader
        kicker="Section 12"
        title="Tricks & Memory Aids"
        domain="application"
        description="The shortcuts that make TOGAF stick. Memorable one-liners and mnemonics for the ideas you'll want to recall on demand."
      />

      <div className="mb-4 flex items-start gap-2 rounded-md border border-l-2 border-l-accent bg-accent/5 p-3">
        <Brain className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
        <p className="text-sm text-foreground/90">
          <span className="font-medium text-accent">The one that matters most: </span>
          Architecture is not diagrams — it's structured decision-making. Everything else is a way to
          make those decisions visible, connected and governable.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {MEMORY_AIDS.map((m) => (
          <Card key={m.id} className={cn("border-l-2", DOMAINS[m.domain].border)}>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <DomainBadge domain={m.domain} className="mb-1.5" />
                  <h3 className="text-sm font-semibold leading-tight text-foreground">{m.title}</h3>
                </div>
                <BookmarkButton kind="quiz" id={`aid-${m.id}`} />
              </div>

              <div className="mt-2 flex items-start gap-2 rounded-md bg-warning/10 px-2.5 py-2">
                <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning" />
                <p className="text-sm font-medium italic leading-snug text-foreground/90">“{m.mnemonic}”</p>
              </div>

              <dl className="mt-3 space-y-1">
                {m.expansion.map((e) => (
                  <div key={e.key} className="flex gap-2 text-xs">
                    <dt className={cn("shrink-0 font-bold", DOMAINS[m.domain].text)}>{e.key}</dt>
                    <dd className="text-muted-foreground">{e.meaning}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-3 border-t pt-2 text-[11px] leading-relaxed text-muted-foreground">{m.why}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
