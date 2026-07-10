import { useMemo, useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { FilterBar } from "@/components/common/FilterBar";
import { TechniqueCard } from "@/components/sections/TechniqueCard";
import { EmptyState } from "@/components/common/EmptyState";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { TECHNIQUES } from "@/data/techniques";
import type { Domain, Difficulty } from "@/types";

export function TechniquesPage() {
  const [q, setQ] = useState("");
  const [domain, setDomain] = useState<Domain | "all">("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");

  useSetContextPanel({
    title: "ADM Techniques",
    domain: "governance",
    keyIdea:
      "Techniques are the reusable moves you apply inside phases — gap analysis, stakeholder management, trade-offs. Learn the move once, use it everywhere.",
    analogy: "Like design patterns or algorithms: named, reusable solutions you reach for when the situation fits.",
    mistake: "Applying a technique as a ritual instead of because the situation calls for it.",
    artifact: "A short 'plays' cheat-sheet mapping each technique to the trigger that should make you reach for it.",
    interview: "Name the technique, say when you'd use it, and give one concrete example — that shows real experience.",
  });

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return TECHNIQUES.filter((t) => {
      if (domain !== "all" && t.domain !== domain) return false;
      if (difficulty !== "all" && t.difficulty !== difficulty) return false;
      if (term && !`${t.name} ${t.whenToUse} ${t.example} ${t.output}`.toLowerCase().includes(term)) return false;
      return true;
    });
  }, [q, domain, difficulty]);

  return (
    <div>
      <PageHeader
        kicker="Section 5"
        title="Techniques"
        domain="governance"
        description="The practical toolkit used across the ADM. Each technique answers: when to use it, how to use it, an example, its output, and the mistake to avoid."
      />

      <FilterBar
        query={q}
        onQuery={setQ}
        placeholder="Filter techniques…"
        domain={domain}
        onDomain={setDomain}
        difficulty={difficulty}
        onDifficulty={setDifficulty}
        showDifficulty
        count={filtered.length}
      />

      {filtered.length === 0 ? (
        <EmptyState message="No techniques match your filters." />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((t) => (
            <TechniqueCard key={t.id} technique={t} />
          ))}
        </div>
      )}
    </div>
  );
}
