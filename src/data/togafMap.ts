import type { Domain } from "@/types";

export interface TogafPart {
  id: string;
  n: string;
  title: string;
  blurb: string;
  domain: Domain;
  to: string;
  icon: string;
}

/** The modular structure of the TOGAF 10 library, explained plainly. */
export const TOGAF_PARTS: TogafPart[] = [
  {
    id: "fundamentals",
    n: "01",
    title: "Introduction & Core Concepts",
    blurb: "The vocabulary and ideas everything else builds on — what EA is and why it exists.",
    domain: "governance",
    to: "/concepts",
    icon: "Boxes",
  },
  {
    id: "adm",
    n: "02",
    title: "The ADM",
    blurb: "The step-by-step method at the heart of TOGAF — how you actually develop architecture.",
    domain: "requirements",
    to: "/adm",
    icon: "Workflow",
  },
  {
    id: "techniques",
    n: "03",
    title: "ADM Techniques",
    blurb: "Reusable techniques — gap analysis, stakeholder management, principles — used across phases.",
    domain: "governance",
    to: "/techniques",
    icon: "Wrench",
  },
  {
    id: "applying",
    n: "04",
    title: "Applying the ADM",
    blurb: "How to adapt the method to context: agile, cloud, security, small vs large enterprise.",
    domain: "technology",
    to: "/applying",
    icon: "SlidersHorizontal",
  },
  {
    id: "content",
    n: "05",
    title: "Architecture Content",
    blurb: "What you produce — deliverables, artifacts, building blocks — and the metamodel tying them together.",
    domain: "application",
    to: "/content",
    icon: "Package",
  },
  {
    id: "capability",
    n: "06",
    title: "EA Capability & Governance",
    blurb: "How to run architecture as a function: the board, compliance, contracts and maturity.",
    domain: "governance",
    to: "/governance",
    icon: "Landmark",
  },
  {
    id: "guides",
    n: "07",
    title: "Series Guides / Practical Application",
    blurb: "Practical guides for real situations — the 'how do I actually do this' material.",
    domain: "business",
    to: "/scenarios",
    icon: "Route",
  },
];

/** ADM phases arranged for the circular visual (codes match admPhases.ts). */
export const ADM_RING: { code: string; short: string; domain: Domain }[] = [
  { code: "P", short: "Preliminary", domain: "governance" },
  { code: "A", short: "Vision", domain: "business" },
  { code: "B", short: "Business", domain: "business" },
  { code: "C", short: "Info Systems", domain: "application" },
  { code: "D", short: "Technology", domain: "technology" },
  { code: "E", short: "Opportunities", domain: "requirements" },
  { code: "F", short: "Migration", domain: "technology" },
  { code: "G", short: "Impl. Gov.", domain: "governance" },
  { code: "H", short: "Change Mgmt", domain: "governance" },
];

export interface MapPillar {
  id: string;
  title: string;
  domain: Domain;
  note: string;
}

/** The four BDAT domains as the pillars the ADM works through. */
export const MAP_BDAT: MapPillar[] = [
  { id: "b", title: "Business", domain: "business", note: "Capabilities, value streams, processes" },
  { id: "d", title: "Data", domain: "data", note: "Entities, ownership, flows" },
  { id: "a", title: "Application", domain: "application", note: "Components, services, integration" },
  { id: "t", title: "Technology", domain: "technology", note: "Platforms, infra, standards" },
];
