import type { Role } from "@/types";

export const ROLES: Role[] = [
  {
    id: "enterprise-architect",
    key: "ea",
    name: "Enterprise Architect",
    domain: "governance",
    focus: "Keeps strategy, portfolio choices and architecture standards moving in the same direction.",
    cares: [
      "Business capability investment priorities",
      "Cross-domain coherence and reuse",
      "Decision quality and traceability",
      "Architecture debt across the estate",
      "Roadmaps that executives can fund"
    ],
    usesTogaf:
      "Uses TOGAF as the operating model for architecture work across the enterprise. The ADM gives a repeatable change method, while principles, governance and repository practices keep many initiatives aligned without redesigning the discipline each time.",
    artifacts: [
      "Enterprise architecture principles",
      "Capability heatmaps",
      "Target-state roadmaps",
      "Architecture governance calendar",
      "Reference architectures"
    ],
    questions: [
      "Which strategic capabilities need architecture attention first?",
      "Where are teams solving the same problem three different ways?",
      "What standards should be mandatory versus advisory?",
      "Which transitions are worth funding in the next planning cycle?",
      "How do we prove architecture decisions improved outcomes?"
    ]
  },
  {
    id: "domain-architect",
    key: "domain",
    name: "Domain Architect",
    domain: "application",
    focus: "Shapes a coherent target architecture within one business or technology domain.",
    cares: [
      "Consistency inside the domain",
      "Clear boundaries with adjacent domains",
      "Domain-specific patterns and standards",
      "Sequencing of changes across products",
      "Keeping local solutions enterprise-compatible"
    ],
    usesTogaf:
      "Uses TOGAF to tailor enterprise-level method into a domain playbook. The architect leans on viewpoints, building blocks and roadmap thinking to connect domain decisions back to enterprise principles and forward into delivery work.",
    artifacts: [
      "Domain target architecture",
      "Domain standards catalog",
      "Integration context diagrams",
      "Domain building block model",
      "Domain transition roadmap"
    ],
    questions: [
      "What belongs inside this domain and what should stay outside it?",
      "Which shared services should domain teams consume rather than rebuild?",
      "What domain patterns should every new project follow?",
      "Where are the biggest overlaps or gaps across applications in this area?",
      "How does this domain evolve without breaking enterprise dependencies?"
    ]
  },
  {
    id: "solution-architect",
    key: "solution",
    name: "Solution Architect",
    domain: "application",
    focus: "Turns target architecture and constraints into a deliverable solution design for one initiative.",
    cares: [
      "End-to-end solution fit",
      "Delivery feasibility and sequencing",
      "Integration choices and dependencies",
      "Non-functional requirements",
      "Practical trade-offs under deadline"
    ],
    usesTogaf:
      "Uses TOGAF as a framing tool rather than a heavyweight ceremony. It helps the architect translate stakeholder concerns into views, derive work packages from gaps, and show how the project design fits the wider architecture landscape.",
    artifacts: [
      "Solution architecture document",
      "Interface and integration diagrams",
      "Non-functional requirement view",
      "Solution building block selection",
      "Implementation transition plan"
    ],
    questions: [
      "What problem is this solution solving and for whom?",
      "Which enterprise principles constrain the design?",
      "What must be bought, built or reused?",
      "Where are the highest-risk integrations or data handoffs?",
      "How will we know the delivered solution matches the design intent?"
    ]
  },
  {
    id: "business-architect",
    key: "business",
    name: "Business Architect",
    domain: "business",
    focus: "Connects strategy, capabilities, operating model and change priorities in business terms.",
    cares: [
      "Capability gaps that affect outcomes",
      "Operating model clarity",
      "Value stream bottlenecks",
      "Ownership across business units",
      "Benefits that leaders can measure"
    ],
    usesTogaf:
      "Uses TOGAF to keep strategy discussions grounded in structured business architecture. Capability mapping, stakeholder concerns and transition planning make it easier to move from ambition statements to funded change with named owners.",
    artifacts: [
      "Business capability map",
      "Value stream view",
      "Operating model assessment",
      "Business process impact analysis",
      "Benefit-linked transition roadmap"
    ],
    questions: [
      "Which capabilities most limit growth or customer experience today?",
      "What changes in roles, decisions or processes are required?",
      "Where does ownership break down across the operating model?",
      "How do we phase change without losing business continuity?",
      "What benefits should each transition deliver to the business?"
    ]
  },
  {
    id: "data-architect",
    key: "data-arch",
    name: "Data Architect",
    domain: "data",
    focus: "Designs how data is structured, shared, governed and trusted across products and platforms.",
    cares: [
      "Authoritative data ownership",
      "Data quality and lineage",
      "Interoperability between systems",
      "Platform fit for analytics and operations",
      "Information risk and compliance"
    ],
    usesTogaf:
      "Uses TOGAF to connect information architecture decisions to business capabilities and application landscapes. The method is especially useful for turning vague data ambitions into concrete entities, flows, standards and work packages that delivery teams can execute.",
    artifacts: [
      "Conceptual data model",
      "Data domain ownership map",
      "Information lifecycle view",
      "Master data integration pattern",
      "Data modernization roadmap"
    ],
    questions: [
      "Which data entities need one trusted source?",
      "How does data move across process and application boundaries?",
      "What quality controls are missing before reuse or reporting?",
      "Which data platforms should serve operational versus analytical needs?",
      "How do we reduce duplicate data stores without hurting delivery speed?"
    ]
  },
  {
    id: "security-architect",
    key: "security",
    name: "Security Architect",
    domain: "technology",
    focus: "Builds security controls and design guardrails into architecture before delivery creates exposure.",
    cares: [
      "Risk reduction by design",
      "Identity and access control patterns",
      "Regulatory and policy alignment",
      "Secure integration and hosting choices",
      "Operational resilience and recoverability"
    ],
    usesTogaf:
      "Uses TOGAF to make security concerns explicit in architecture views and governance checkpoints. It provides a structured way to link security principles, requirements and implementation work so assurance is continuous rather than a late-stage review.",
    artifacts: [
      "Security architecture principles",
      "Trust boundary diagrams",
      "Control requirement matrix",
      "Security exception register",
      "Secure platform reference architecture"
    ],
    questions: [
      "Which threat scenarios matter most for this change?",
      "What controls must be standard versus context-specific?",
      "Where are identities, secrets and privileged actions handled?",
      "How do we prove the design meets policy and regulatory expectations?",
      "What residual risk remains after the planned controls?"
    ]
  },
  {
    id: "it-manager",
    key: "it",
    name: "IT Manager",
    domain: "technology",
    focus: "Runs the delivery and operations environment so architectural intent becomes stable service reality.",
    cares: [
      "Service reliability and supportability",
      "Cost of platforms and vendors",
      "Upgrade and lifecycle planning",
      "Operational readiness of new solutions",
      "Team capacity and execution risk"
    ],
    usesTogaf:
      "Uses TOGAF to interpret architecture decisions in operational terms: standards, transition states, dependencies and governance commitments. It helps the manager challenge designs that look elegant on paper but are expensive, fragile or impossible to run well.",
    artifacts: [
      "Technology lifecycle roadmap",
      "Environment standards catalog",
      "Operational readiness checklist",
      "Service transition dependency plan",
      "Platform rationalization view"
    ],
    questions: [
      "Can operations support this design with the current team and tooling?",
      "Which legacy platforms should be retired, upgraded or tolerated?",
      "What hidden run costs appear after go-live?",
      "How will support, monitoring and backup work in practice?",
      "What transition dependencies could delay implementation?"
    ]
  },
  {
    id: "product-manager",
    key: "product",
    name: "Product Manager",
    domain: "business",
    focus: "Balances customer value, delivery pace and architectural direction within a product roadmap.",
    cares: [
      "Customer outcomes and adoption",
      "Roadmap trade-offs",
      "Time to market",
      "Dependencies that affect delivery confidence",
      "When architecture work creates measurable product value"
    ],
    usesTogaf:
      "Uses TOGAF selectively to frame product change in a broader enterprise context. It is most useful for understanding dependencies, aligning with principles, and making sure short-term backlog decisions do not quietly undermine future scale, integration or compliance.",
    artifacts: [
      "Product capability roadmap",
      "Stakeholder concern summary",
      "Product dependency map",
      "Release architecture decision log",
      "Target-state product context view"
    ],
    questions: [
      "Which architecture constraints change product scope or timing?",
      "What dependencies outside the team threaten roadmap commitments?",
      "Where should we accept technical compromise and where should we not?",
      "Which architecture work unlocks future product speed or reach?",
      "How do we explain architecture trade-offs in business value terms?"
    ]
  }
];
