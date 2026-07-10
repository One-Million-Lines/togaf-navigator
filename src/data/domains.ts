import type { DomainDeepDiveData } from "@/types";

export const DOMAIN_DEEP_DIVES: DomainDeepDiveData[] = [
  {
    id: "business-architecture",
    domain: "business",
    name: "Business Architecture",
    cityAnalogy: "Business = the city's needs and zoning — what the city is for, who lives there, and what's allowed where.",
    whatItMeans:
      "Business Architecture describes what the organisation does and how it's organised to create value — its capabilities, value streams, processes, and the people and units that run them. It's the layer everything technical must ultimately serve.",
    models: [
      "Business capabilities (what the business is able to do)",
      "Value streams (how value is created end to end)",
      "Business processes and their owners",
      "Organisation units, roles and responsibilities",
      "Business services and the products they support",
    ],
    diagrams: [
      "Capability map (nested capabilities with heat/maturity)",
      "Value stream map",
      "Business process model (BPMN-style flows)",
      "Organisation / functional decomposition",
    ],
    questions: [
      "What capabilities do we need to deliver this strategy?",
      "Where does value get created, and where does it stall?",
      "Which processes are we standardising, and who owns them?",
      "What business change must happen before any system change?",
    ],
    deliverables: [
      "Target Business Architecture",
      "Capability map with gaps and maturity",
      "Value streams and process models",
      "Business gap analysis and requirements",
    ],
    antiPatterns: [
      "Modelling the org chart instead of capabilities",
      "Jumping to applications before agreeing the business need",
      "'Boiling the ocean' — mapping every process instead of the ones that change",
      "Capability maps that are never used to make a decision",
    ],
    connections: [
      { to: "data", label: "needs", note: "Capabilities and processes define what information the business must know and govern." },
      { to: "application", label: "drives", note: "Business services set what applications must enable." },
      { to: "requirements", label: "sources", note: "Business scenarios are a primary source of requirements." },
    ],
  },
  {
    id: "data-architecture",
    domain: "data",
    name: "Data Architecture",
    cityAnalogy: "Data = the city's maps, land registry and records — who owns what, where things are, and the single source of truth.",
    whatItMeans:
      "Data Architecture describes the information the organisation needs, its structure, ownership, quality and how it flows and is governed. It leads Application Architecture: agree the data and its owners before deciding which systems manage it.",
    models: [
      "Data entities and their relationships",
      "Data ownership and stewardship (who governs each entity)",
      "Data flows and lifecycle (create, use, archive, delete)",
      "Data classification and quality rules",
      "Master and reference data",
    ],
    diagrams: [
      "Conceptual / logical data model (entities and relationships)",
      "Data flow diagram",
      "Data lifecycle diagram",
      "Data ownership / stewardship matrix",
    ],
    questions: [
      "What are the core data entities, and who owns each?",
      "Where is data mastered, and where is it duplicated?",
      "How is sensitive data classified and protected?",
      "How does data flow between systems, and where does quality break?",
    ],
    deliverables: [
      "Target Data Architecture",
      "Data entity model and ownership matrix",
      "Data flow and lifecycle diagrams",
      "Data classification and governance rules",
    ],
    antiPatterns: [
      "Treating data as an afterthought of application design",
      "No single owner for key entities like 'Customer'",
      "Copying data everywhere with no system of record",
      "Modelling data in perfect detail no one will maintain",
    ],
    connections: [
      { to: "business", label: "serves", note: "Data exists to answer business capabilities' information needs." },
      { to: "application", label: "constrains", note: "Data ownership and models shape how applications integrate." },
      { to: "technology", label: "runs on", note: "Data platforms and stores are provided by the technology layer." },
    ],
  },
  {
    id: "application-architecture",
    domain: "application",
    name: "Application Architecture",
    cityAnalogy: "Applications = the city's buildings and public services — the schools, hospitals and shops where things actually get done.",
    whatItMeans:
      "Application Architecture describes the applications and services that support the business and manage its data, plus how they integrate. It's about logical components and interfaces, not just a list of products.",
    models: [
      "Application components and services",
      "Application-to-capability mapping (what supports what)",
      "Integration and interfaces between applications",
      "Application lifecycle and disposition (invest/tolerate/migrate/eliminate)",
      "APIs and events",
    ],
    diagrams: [
      "Application landscape / portfolio",
      "Application component and interaction diagram",
      "Integration / interface catalogue",
      "Application-to-capability matrix",
    ],
    questions: [
      "Which applications support each capability, and where do they overlap?",
      "How do applications integrate — clean interfaces or point-to-point sprawl?",
      "What do we invest in, tolerate, migrate or eliminate?",
      "Build, buy or reuse for this capability?",
    ],
    deliverables: [
      "Target Application Architecture",
      "Application landscape with dispositions",
      "Integration model and interface catalogue",
      "Application gap analysis",
    ],
    antiPatterns: [
      "Point-to-point integration spaghetti",
      "Naming products before agreeing the required capability (skipping ABBs)",
      "Overlapping apps doing the same job with no rationalisation",
      "Ignoring lifecycle, so end-of-life systems linger unmanaged",
    ],
    connections: [
      { to: "data", label: "manages", note: "Applications create and consume the data entities and must respect ownership." },
      { to: "business", label: "enables", note: "Applications exist to enable business capabilities and processes." },
      { to: "technology", label: "deploys to", note: "Applications run on the platforms defined in Technology Architecture." },
    ],
  },
  {
    id: "technology-architecture",
    domain: "technology",
    name: "Technology Architecture",
    cityAnalogy: "Technology = the city's roads, power, water and utilities — invisible when it works, catastrophic when it doesn't.",
    whatItMeans:
      "Technology Architecture describes the platforms, infrastructure, networks and standards that applications and data run on. It's where non-functional requirements — performance, resilience, security, cost — are actually met.",
    models: [
      "Compute, storage and network platforms",
      "Technology standards and reference architectures",
      "Environments and deployment topology",
      "Non-functional requirements (performance, resilience, security)",
      "Cloud landing zones and infrastructure patterns",
    ],
    diagrams: [
      "Technology standards catalogue",
      "Platform / environments diagram",
      "Network and deployment topology",
      "Infrastructure reference architecture",
    ],
    questions: [
      "What platforms and infrastructure do our applications need?",
      "What standards keep the estate supportable rather than a zoo?",
      "How do we meet resilience, performance, security and cost targets?",
      "What's our target hosting model — cloud, hybrid, on-prem?",
    ],
    deliverables: [
      "Target Technology Architecture",
      "Technology standards catalogue",
      "Platform and network topology",
      "Non-functional requirements and technology gap analysis",
    ],
    antiPatterns: [
      "Choosing technology by hype rather than requirements",
      "Every team on its own stack, creating an unsupportable estate",
      "Retrofitting security and resilience after the fact",
      "Ignoring run cost until the bill arrives",
    ],
    connections: [
      { to: "application", label: "hosts", note: "Technology provides the runtime for applications." },
      { to: "data", label: "stores", note: "Data platforms and stores live in the technology layer." },
      { to: "governance", label: "standardised by", note: "Technology standards are set and enforced through governance." },
    ],
  },
];
