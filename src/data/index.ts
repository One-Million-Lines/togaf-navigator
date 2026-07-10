import type { SearchDoc } from "@/types";
import { CONCEPTS } from "./concepts";
import { ADM_PHASES } from "./admPhases";
import { DOMAIN_DEEP_DIVES } from "./domains";
import { TECHNIQUES } from "./techniques";
import { SCENARIOS } from "./scenarios";
import { COMPARISONS } from "./comparisons";
import { TEMPLATES } from "./templates";
import { ROLES } from "./roles";
import { FLASHCARDS } from "./quizzes";

// Re-export everything so pages can import from "@/data".
export * from "./concepts";
export * from "./admPhases";
export * from "./domains";
export * from "./techniques";
export * from "./scenarios";
export * from "./comparisons";
export * from "./templates";
export * from "./roles";
export * from "./governance";
export * from "./content";
export * from "./applying";
export * from "./memoryAids";
export * from "./quizzes";
export * from "./togafMap";

/** Unified search index across every section (spec: global search). */
export const SEARCH_DOCS: SearchDoc[] = [
  ...CONCEPTS.map((c) => ({
    id: c.id,
    kind: "concept" as const,
    title: c.name,
    subtitle: "Core concept",
    keywords: `${c.simple} ${c.oneSentence} ${c.analogy} ${c.example}`,
    to: "/concepts",
  })),
  ...ADM_PHASES.map((p) => ({
    id: p.id,
    kind: "phase" as const,
    title: p.name,
    subtitle: `ADM phase ${p.code}`,
    keywords: `${p.purpose} ${p.shortcut} ${p.interview} ${p.activities.join(" ")}`,
    to: `/adm?phase=${p.code}`,
  })),
  ...DOMAIN_DEEP_DIVES.map((d) => ({
    id: d.id,
    kind: "domain" as const,
    title: d.name,
    subtitle: "BDAT domain",
    keywords: `${d.whatItMeans} ${d.cityAnalogy} ${d.models.join(" ")}`,
    to: `/domains?d=${d.domain}`,
  })),
  ...TECHNIQUES.map((t) => ({
    id: t.id,
    kind: "technique" as const,
    title: t.name,
    subtitle: "Technique",
    keywords: `${t.whenToUse} ${t.example} ${t.output}`,
    to: "/techniques",
  })),
  ...SCENARIOS.map((s) => ({
    id: s.id,
    kind: "scenario" as const,
    title: s.title,
    subtitle: "Real scenario",
    keywords: `${s.tagline} ${s.problem} ${s.story}`,
    to: `/scenarios?s=${s.id}`,
  })),
  ...COMPARISONS.map((c) => ({
    id: c.id,
    kind: "comparison" as const,
    title: c.title,
    subtitle: "Comparison",
    keywords: `${c.aGoodFor} ${c.bGoodFor} ${c.overlap} ${c.together}`,
    to: "/comparisons",
  })),
  ...TEMPLATES.map((t) => ({
    id: t.id,
    kind: "template" as const,
    title: t.name,
    subtitle: "Template",
    keywords: `${t.purpose} ${t.whenToUse}`,
    to: "/templates",
  })),
  ...ROLES.map((r) => ({
    id: r.id,
    kind: "role" as const,
    title: r.name,
    subtitle: "Role lens",
    keywords: `${r.focus} ${r.usesTogaf} ${r.cares.join(" ")}`,
    to: "/governance",
  })),
  ...FLASHCARDS.map((f) => ({
    id: f.id,
    kind: "quiz" as const,
    title: f.front,
    subtitle: `Flashcard · ${f.topic}`,
    keywords: `${f.back} ${f.topic}`,
    to: "/quiz",
  })),
];
