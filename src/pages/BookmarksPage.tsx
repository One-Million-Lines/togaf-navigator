import { useNavigate } from "react-router-dom";
import { Bookmark, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/common/EmptyState";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { usePreferences } from "@/store/usePreferences";
import { CONCEPTS } from "@/data/concepts";
import { ADM_PHASES } from "@/data/admPhases";
import { DOMAIN_DEEP_DIVES } from "@/data/domains";
import { TECHNIQUES } from "@/data/techniques";
import { SCENARIOS } from "@/data/scenarios";
import { COMPARISONS } from "@/data/comparisons";
import { TEMPLATES } from "@/data/templates";
import { ROLES } from "@/data/roles";
import { FLASHCARDS } from "@/data/quizzes";
import { MEMORY_AIDS } from "@/data/memoryAids";
import { APPLY_CONTEXTS } from "@/data/applying";
import type { ItemKind } from "@/types";

const KIND_LABEL: Record<string, string> = {
  concept: "Concept",
  phase: "ADM Phase",
  domain: "Domain",
  technique: "Technique",
  scenario: "Scenario",
  comparison: "Comparison",
  template: "Template",
  role: "Role",
  quiz: "Quiz",
};

interface Resolved {
  kind: ItemKind;
  id: string;
  title: string;
  to: string;
  label: string;
}

function resolve(key: string): Resolved | null {
  const [kind, ...rest] = key.split(":");
  const id = rest.join(":");
  const k = kind as ItemKind;
  const find = <T extends { id: string }>(arr: T[], get: (t: T) => string, to: string) => {
    const hit = arr.find((x) => x.id === id);
    return hit ? { kind: k, id, title: get(hit), to, label: KIND_LABEL[kind] ?? kind } : null;
  };

  switch (k) {
    case "concept":
      return find(CONCEPTS, (c) => c.name, "/concepts");
    case "phase":
      return find(ADM_PHASES, (p) => p.name, "/adm");
    case "domain":
      return find(DOMAIN_DEEP_DIVES, (d) => d.name, "/domains");
    case "technique": {
      if (id.startsWith("apply-")) {
        const ctx = APPLY_CONTEXTS.find((c) => `apply-${c.id}` === id);
        return ctx ? { kind: k, id, title: `Applying: ${ctx.name}`, to: "/applying", label: "Applying" } : null;
      }
      return find(TECHNIQUES, (t) => t.name, "/techniques");
    }
    case "scenario":
      return find(SCENARIOS, (s) => s.title, "/scenarios");
    case "comparison":
      return find(COMPARISONS, (c) => c.title, "/comparisons");
    case "template":
      return find(TEMPLATES, (t) => t.name, "/templates");
    case "role":
      return find(ROLES, (r) => r.name, "/governance");
    case "quiz": {
      if (id.startsWith("aid-")) {
        const aid = MEMORY_AIDS.find((m) => `aid-${m.id}` === id);
        return aid ? { kind: k, id, title: aid.title, to: "/tricks", label: "Memory aid" } : null;
      }
      const card = FLASHCARDS.find((f) => f.id === id);
      return card ? { kind: k, id, title: card.front, to: "/quiz", label: "Flashcard" } : null;
    }
    default:
      return null;
  }
}

export function BookmarksPage() {
  const navigate = useNavigate();
  const { bookmarks } = usePreferences();

  useSetContextPanel({
    title: "Bookmarks",
    domain: "requirements",
    keyIdea: "Your personal revision list. Star anything across the app and it collects here — saved on this device.",
    analogy: "Like starring files in a repo you want to come back to.",
    mistake: "Bookmarking everything. Be selective — this works best as a focused revision set.",
    artifact: "A tight list of the 15-20 items you personally find hardest to remember.",
    interview: "Right before an interview, skim your bookmarks — they're the things you flagged as worth reviewing.",
  });

  const resolved = bookmarks.map(resolve).filter(Boolean) as Resolved[];

  const grouped = resolved.reduce<Record<string, Resolved[]>>((acc, r) => {
    (acc[r.label] ??= []).push(r);
    return acc;
  }, {});

  return (
    <div>
      <PageHeader
        kicker="Your workspace"
        title="Bookmarks"
        domain="requirements"
        description="Everything you've starred, in one place. Saved locally in your browser — no account, no backend."
      />

      {resolved.length === 0 ? (
        <EmptyState
          message="No bookmarks yet."
          hint="Tap the bookmark icon on any concept, phase, technique, scenario or template to save it here."
        />
      ) : (
        <div className="space-y-5">
          {Object.entries(grouped).map(([label, items]) => (
            <div key={label}>
              <div className="mb-2 flex items-center gap-2">
                <Bookmark className="h-3.5 w-3.5 text-accent" />
                <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {label} ({items.length})
                </h2>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((r) => (
                  <Card
                    key={`${r.kind}:${r.id}`}
                    className="flex items-center gap-2 p-3 transition-colors hover:bg-secondary/40"
                  >
                    <button onClick={() => navigate(r.to)} className="min-w-0 flex-1 text-left">
                      <p className="truncate text-sm font-medium text-foreground">{r.title}</p>
                      <p className="text-[11px] text-muted-foreground">{r.label}</p>
                    </button>
                    <BookmarkButton kind={r.kind} id={r.id} />
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
