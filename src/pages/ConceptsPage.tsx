import { useMemo, useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { FilterBar } from "@/components/common/FilterBar";
import { ConceptCard } from "@/components/sections/ConceptCard";
import { EmptyState } from "@/components/common/EmptyState";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { CONCEPTS } from "@/data/concepts";
import type { Domain, Difficulty } from "@/types";

export function ConceptsPage() {
  const [q, setQ] = useState("");
  const [domain, setDomain] = useState<Domain | "all">("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");

  useSetContextPanel({
    title: "Core Concepts",
    domain: "governance",
    keyIdea:
      "Master a dozen words and TOGAF stops being jargon. Baseline, target, gap, roadmap, ABB, SBB, viewpoint, view — these carry most of the meaning.",
    analogy: "Like learning the core nouns of a new codebase before reading any function.",
    mistake: "Skipping vocabulary and then arguing about words that mean different things to each person.",
    artifact: "A shared glossary in the Architecture Repository so everyone uses terms the same way.",
    interview: "Define each concept in one sentence, then give a real example — that's exactly what interviewers want.",
  });

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return CONCEPTS.filter((c) => {
      if (domain !== "all" && c.domain !== domain) return false;
      if (difficulty !== "all" && c.difficulty !== difficulty) return false;
      if (term && !`${c.name} ${c.simple} ${c.oneSentence} ${c.example}`.toLowerCase().includes(term))
        return false;
      return true;
    });
  }, [q, domain, difficulty]);

  return (
    <div>
      <PageHeader
        kicker="Section 2"
        title="Core Concepts"
        domain="governance"
        description="The vocabulary that makes everything else click. Each concept has a one-sentence definition, a technical analogy, a real example, and the confusion to avoid."
      />

      <FilterBar
        query={q}
        onQuery={setQ}
        placeholder="Filter concepts…"
        domain={domain}
        onDomain={setDomain}
        difficulty={difficulty}
        onDifficulty={setDifficulty}
        showDifficulty
        count={filtered.length}
      />

      {filtered.length === 0 ? (
        <EmptyState message="No concepts match your filters." />
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((c) => (
            <ConceptCard key={c.id} concept={c} />
          ))}
        </div>
      )}
    </div>
  );
}
