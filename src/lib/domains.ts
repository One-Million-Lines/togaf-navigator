import type { Domain, Difficulty } from "@/types";

export interface DomainMeta {
  key: Domain;
  label: string;
  short: string;
  /** Tailwind classes for a soft badge/chip. */
  chip: string;
  /** Tailwind classes for a left accent border. */
  border: string;
  /** Tailwind text colour. */
  text: string;
  /** Solid dot / swatch background. */
  dot: string;
  /** Soft tinted surface. */
  surface: string;
}

export const DOMAINS: Record<Domain, DomainMeta> = {
  business: {
    key: "business",
    label: "Business",
    short: "B",
    chip: "bg-business/10 text-business border-business/30",
    border: "border-l-business",
    text: "text-business",
    dot: "bg-business",
    surface: "bg-business/5",
  },
  data: {
    key: "data",
    label: "Data",
    short: "D",
    chip: "bg-data/10 text-data border-data/30",
    border: "border-l-data",
    text: "text-data",
    dot: "bg-data",
    surface: "bg-data/5",
  },
  application: {
    key: "application",
    label: "Application",
    short: "A",
    chip: "bg-application/10 text-application border-application/30",
    border: "border-l-application",
    text: "text-application",
    dot: "bg-application",
    surface: "bg-application/5",
  },
  technology: {
    key: "technology",
    label: "Technology",
    short: "T",
    chip: "bg-technology/10 text-technology border-technology/30",
    border: "border-l-technology",
    text: "text-technology",
    dot: "bg-technology",
    surface: "bg-technology/5",
  },
  governance: {
    key: "governance",
    label: "Governance",
    short: "G",
    chip: "bg-governance/10 text-governance border-governance/30",
    border: "border-l-governance",
    text: "text-governance",
    dot: "bg-governance",
    surface: "bg-governance/5",
  },
  requirements: {
    key: "requirements",
    label: "Requirements",
    short: "R",
    chip: "bg-requirements/10 text-requirements border-requirements/30",
    border: "border-l-requirements",
    text: "text-requirements",
    dot: "bg-requirements",
    surface: "bg-requirements/5",
  },
};

export const DOMAIN_ORDER: Domain[] = [
  "business",
  "data",
  "application",
  "technology",
  "governance",
  "requirements",
];

export interface DifficultyMeta {
  key: Difficulty;
  label: string;
  chip: string;
}

export const DIFFICULTY: Record<Difficulty, DifficultyMeta> = {
  beginner: {
    key: "beginner",
    label: "Beginner",
    chip: "bg-success/10 text-success border-success/30",
  },
  practitioner: {
    key: "practitioner",
    label: "Practitioner",
    chip: "bg-info/10 text-info border-info/30",
  },
  advanced: {
    key: "advanced",
    label: "Advanced",
    chip: "bg-warning/15 text-warning-foreground border-warning/40",
  },
};

export const DIFFICULTY_ORDER: Difficulty[] = ["beginner", "practitioner", "advanced"];
