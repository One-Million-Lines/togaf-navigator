// ── Shared enums ──────────────────────────────────────────────────────────────

/** The six colour-coded lenses used across the whole app (spec: visual design). */
export type Domain =
  | "business"
  | "data"
  | "application"
  | "technology"
  | "governance"
  | "requirements";

/** Difficulty badges used on almost every card. */
export type Difficulty = "beginner" | "practitioner" | "advanced";

/** Audience/role filter used in the top bar and quiz mode. */
export type RoleKey =
  | "ea" // Enterprise Architect
  | "domain" // Domain Architect
  | "solution" // Solution Architect
  | "it" // IT Manager
  | "cto"; // CTO / exec

/** Learning-path buckets used to filter quiz content. */
export type LearnFilter = "beginner" | "practitioner" | "interview" | "real-work";

/** Every bookmarkable / progress-trackable item carries one of these kinds. */
export type ItemKind =
  | "concept"
  | "phase"
  | "domain"
  | "technique"
  | "scenario"
  | "comparison"
  | "template"
  | "role"
  | "quiz";

// ── 2. Core Concepts ──────────────────────────────────────────────────────────

export interface Concept {
  id: string;
  name: string;
  domain: Domain;
  difficulty: Difficulty;
  /** Plain-language definition. */
  simple: string;
  /** A technical analogy an engineer instantly gets. */
  analogy: string;
  /** A concrete real-world example. */
  example: string;
  /** The confusion people fall into. */
  confusion: string;
  /** "Say it in one sentence". */
  oneSentence: string;
  /** Optional cross-links to related concept ids. */
  related?: string[];
}

// ── 3. ADM Explorer ───────────────────────────────────────────────────────────

export interface AdmPhase {
  id: string;
  /** e.g. "A", "B", "RM", "P". */
  code: string;
  name: string;
  /** Which domain(s) this phase mainly touches, for colour coding. */
  domain: Domain;
  difficulty: Difficulty;
  purpose: string;
  questions: string[];
  inputs: string[];
  activities: string[];
  outputs: string[];
  stakeholders: string[];
  artifacts: string[];
  mistakes: string[];
  example: string;
  shortcut: string;
  interview: string;
}

// ── 4. BDAT Domains ───────────────────────────────────────────────────────────

export interface DomainDeepDiveData {
  id: string;
  domain: Domain;
  name: string;
  /** City-planning analogy line. */
  cityAnalogy: string;
  whatItMeans: string;
  models: string[];
  diagrams: string[];
  questions: string[];
  deliverables: string[];
  antiPatterns: string[];
  connections: { to: Domain; label: string; note: string }[];
}

// ── 5. Techniques ─────────────────────────────────────────────────────────────

export interface Technique {
  id: string;
  name: string;
  domain: Domain;
  difficulty: Difficulty;
  whenToUse: string;
  howToUse: string[];
  example: string;
  output: string;
  mistake: string;
}

// ── 6. Applying the ADM ───────────────────────────────────────────────────────

export interface ApplyContext {
  id: string;
  name: string;
  icon: string;
  summary: string;
  /** How the ADM shifts in this context. */
  admShift: string;
  emphasise: string[];
  deEmphasise: string[];
  keyPhases: string[]; // phase codes
  watchOut: string[];
  recommendation: string;
}

// ── 7. Architecture Content ───────────────────────────────────────────────────

export interface ContentItem {
  id: string;
  name: string;
  group:
    | "deliverable"
    | "artifact"
    | "building-block"
    | "repository"
    | "reference";
  description: string;
  example: string;
}

export interface MetamodelEntity {
  id: string;
  name: string;
  domain: Domain;
  description: string;
  /** ids of entities this one links to (directed). */
  links: string[];
  example: string;
}

// ── 8. EA Capability & Governance ─────────────────────────────────────────────

export interface GovernanceConcept {
  id: string;
  name: string;
  icon: string;
  what: string;
  why: string;
  example: string;
}

export interface Role {
  id: string;
  key: RoleKey | "business" | "data-arch" | "security" | "product";
  name: string;
  domain: Domain;
  focus: string;
  cares: string[];
  usesTogaf: string;
  artifacts: string[];
  questions: string[];
}

// ── 9. Real Scenarios ─────────────────────────────────────────────────────────

export interface Scenario {
  id: string;
  title: string;
  tagline: string;
  difficulty: Difficulty;
  problem: string;
  stakeholders: string[];
  phases: { code: string; note: string }[];
  bdat: Record<"business" | "data" | "application" | "technology", string>;
  artifacts: string[];
  roadmap: { wave: string; horizon: string; items: string[] }[];
  risks: string[];
  governance: string[];
  story: string;
}

// ── 10. Comparisons ───────────────────────────────────────────────────────────

export interface Comparison {
  id: string;
  title: string; // "TOGAF vs Agile"
  a: string;
  b: string;
  aGoodFor: string;
  bGoodFor: string;
  overlap: string;
  differences: { aspect: string; a: string; b: string }[];
  together: string;
  example: string;
}

// ── 11. Templates ─────────────────────────────────────────────────────────────

export type TemplateKind = "table" | "onepager" | "checklist" | "record";

export interface TemplateTable {
  columns: string[];
  rows: string[][];
}

export interface TemplateSection {
  label: string;
  value: string;
}

export interface Template {
  id: string;
  name: string;
  domain: Domain;
  difficulty: Difficulty;
  kind: TemplateKind;
  purpose: string;
  whenToUse: string;
  /** For kind === "table". */
  table?: TemplateTable;
  /** For kind === "onepager" | "record". */
  sections?: TemplateSection[];
  /** For kind === "checklist". */
  checklist?: { item: string; hint: string }[];
}

// ── 12. Tricks & Memory Aids ──────────────────────────────────────────────────

export interface MemoryAid {
  id: string;
  title: string;
  domain: Domain;
  mnemonic: string;
  expansion: { key: string; meaning: string }[];
  why: string;
}

// ── 13. Quiz / Interview Mode ─────────────────────────────────────────────────

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  difficulty: Difficulty;
  filters: LearnFilter[];
  topic: string;
}

export interface Mcq {
  id: string;
  question: string;
  options: string[];
  answer: number; // index into options
  explanation: string;
  difficulty: Difficulty;
  filters: LearnFilter[];
  topic: string;
}

export interface ScenarioQuestion {
  id: string;
  prompt: string;
  guidance: string; // model answer / what a good answer covers
  difficulty: Difficulty;
  filters: LearnFilter[];
  topic: string;
}

export interface Explain60 {
  id: string;
  term: string;
  answer: string; // a crisp 60-second spoken answer
  filters: LearnFilter[];
}

// ── 1. TOGAF Map ──────────────────────────────────────────────────────────────

export interface MapNode {
  id: string;
  label: string;
  domain: Domain;
  blurb: string;
  /** Optional deep-link route. */
  to?: string;
}

// ── Search index ──────────────────────────────────────────────────────────────

export interface SearchDoc {
  id: string;
  kind: ItemKind;
  title: string;
  subtitle: string;
  keywords: string;
  to: string;
}
