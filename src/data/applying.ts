import type { ApplyContext } from "@/types";

export const APPLY_CONTEXTS: ApplyContext[] = [
  {
    id: "agile-delivery",
    name: "Agile delivery",
    icon: "Rocket",
    summary:
      "Architecture must move at sprint speed without becoming shallow. The aim is just-enough structure that guides backlog decisions, integration choices and technical debt trade-offs continuously.",
    admShift:
      "The ADM becomes more iterative and product-centered, with shorter cycles and lighter artifacts. Architects spend less time producing one large upfront pack and more time shaping principles, target guardrails, dependency views and decision records that teams can consume week by week.",
    emphasise: [
      "Continuous requirements management",
      "Reusable viewpoints and lightweight views",
      "Transition planning by increments",
      "Architecture participation in backlog refinement"
    ],
    deEmphasise: [
      "Large document-heavy approval packs",
      "One-time upfront detail for every domain",
      "Slow handoffs between architecture and delivery"
    ],
    keyPhases: ["P", "A", "E", "G", "RM"],
    watchOut: [
      "Teams calling every local decision architecture",
      "Architecture debt hidden inside sprint pressure",
      "No time reserved for cross-team dependency design",
      "Governance arriving only before release"
    ],
    recommendation:
      "Treat architecture as a product backlog companion: small decisions, visible guardrails and frequent checkpoints."
  },
  {
    id: "digital-transformation",
    name: "Digital transformation",
    icon: "Sparkles",
    summary:
      "Transformation changes operating model, customer journeys and technology at the same time. Architecture must connect executive ambition to practical transition states instead of focusing on systems alone.",
    admShift:
      "The ADM puts heavier weight on business architecture, stakeholder alignment and roadmap design. Phases B through E need strong capability thinking, scenario planning and governance because the hard part is sequencing organizational change, not only selecting platforms.",
    emphasise: [
      "Stakeholder and concern mapping",
      "Capability-based planning",
      "Target operating model design",
      "Transition architectures and roadmap governance"
    ],
    deEmphasise: [
      "Technology-first solutioning before business clarity",
      "Excess detail in low-value current-state models",
      "Local optimization by individual programs"
    ],
    keyPhases: ["A", "B", "E", "F", "G"],
    watchOut: [
      "Confusing transformation vision with funded execution",
      "Too many parallel initiatives competing for the same capability change",
      "Business ownership disappearing after initial workshops",
      "Technology roadmaps that ignore process and role redesign"
    ],
    recommendation:
      "Anchor every architecture choice to a named capability outcome and a realistic transition path."
  },
  {
    id: "cloud-migration",
    name: "Cloud migration",
    icon: "Cloud",
    summary:
      "Cloud programs succeed when migration decisions are driven by business value, platform standards and workload fit, not by a generic mandate to move everything quickly.",
    admShift:
      "The ADM should compress repetitive analysis by using reference architectures, migration patterns and guardrails for landing zones, identity, networking and observability. More effort moves into Phases D to G, where platform decisions, transition states, risk controls and implementation sequencing matter most.",
    emphasise: [
      "Technology standards and landing zone patterns",
      "Workload classification and migration pathways",
      "Risk, security and compliance controls",
      "Transition architectures for hybrid coexistence"
    ],
    deEmphasise: [
      "Re-documenting unchanged business capabilities in depth",
      "Custom designs for common platform services",
      "Perfect target-state detail before pilot learning"
    ],
    keyPhases: ["D", "E", "F", "G", "H"],
    watchOut: [
      "Lift-and-shift creating expensive cloud-hosted legacy",
      "Ignoring network, identity and observability foundations",
      "Migration waves based on politics rather than dependency logic",
      "Underestimating operational cost after cutover"
    ],
    recommendation:
      "Standardize the platform first, then migrate workloads according to business value and technical fit."
  },
  {
    id: "data-platform-modernization",
    name: "Data platform modernization",
    icon: "Database",
    summary:
      "Modernizing data platforms is as much about ownership, trust and operating model as it is about engines or pipelines. Architecture must make information flows and decision rights explicit.",
    admShift:
      "The ADM needs stronger focus on data entities, lineage, stewardship, integration patterns and phased coexistence between legacy and modern platforms. Work across Phases C, E and G becomes highly iterative because platform capabilities, governance controls and migration backlog items evolve together.",
    emphasise: [
      "Information architecture and domain ownership",
      "Data quality, lineage and governance requirements",
      "Platform capability design",
      "Incremental migration work packages"
    ],
    deEmphasise: [
      "Single big-bang replacement plans",
      "Tool selection before data product responsibilities are clear",
      "Reporting use cases detached from source-system realities"
    ],
    keyPhases: ["C", "E", "G", "H", "RM"],
    watchOut: [
      "A new platform with old data chaos still inside it",
      "No business owner for critical shared data",
      "Pipelines multiplying without common standards",
      "Analytics expectations outrunning source data quality"
    ],
    recommendation:
      "Modernize data architecture and data ownership together, or the platform will only relocate the mess."
  },
  {
    id: "saas-implementation",
    name: "SaaS implementation",
    icon: "AppWindow",
    summary:
      "SaaS initiatives deliver fastest when the organization adapts to the product where sensible and reserves customization for genuinely differentiating needs.",
    admShift:
      "The ADM shifts away from designing every internal component and toward fit-gap analysis, integration architecture, data ownership and governance over configuration decisions. Business, data and governance phases carry more weight than deep bespoke application design.",
    emphasise: [
      "Business capability fit-gap assessment",
      "Integration and identity architecture",
      "Data ownership and migration planning",
      "Governance over configuration and customization"
    ],
    deEmphasise: [
      "Recreating legacy processes exactly as they are today",
      "Heavy custom application design too early",
      "Architecting infrastructure the vendor fully manages"
    ],
    keyPhases: ["B", "C", "E", "G", "RM"],
    watchOut: [
      "Customizing the SaaS product until upgrades become painful",
      "Weak master-data decisions between SaaS and core platforms",
      "Business teams assuming configuration removes need for architecture",
      "Contract scope that omits integration and support realities"
    ],
    recommendation:
      "Use architecture to control fit, data and integration boundaries, not to replicate the vendor product internally."
  },
  {
    id: "ma-integration",
    name: "M&A integration",
    icon: "Merge",
    summary:
      "Integration after mergers or acquisitions demands fast choices under uncertainty. Architecture must balance speed, synergies, risk containment and temporary coexistence across duplicated estates.",
    admShift:
      "The ADM needs aggressive baseline assessment, capability prioritization and transition architecture work because the end-state is often not fully known at day one. Architects should expect staged decisions: stabilize first, rationalize second, optimize later.",
    emphasise: [
      "Rapid current-state assessment",
      "Capability and system rationalization",
      "Transition architectures for coexistence",
      "Governance of exception-heavy decisions"
    ],
    deEmphasise: [
      "Perfect target-state modeling before value capture starts",
      "Detailed standards harmonization on low-priority areas",
      "Lengthy consensus cycles across every acquired team"
    ],
    keyPhases: ["A", "B", "E", "F", "G"],
    watchOut: [
      "Keeping duplicate applications because decisions feel politically hard",
      "Missing data ownership during customer and finance consolidation",
      "Integration bridges becoming permanent architecture",
      "Underestimating cultural and operating-model differences"
    ],
    recommendation:
      "Design for staged consolidation: protect continuity first, then remove duplication with discipline."
  },
  {
    id: "security-heavy-environments",
    name: "Security-heavy environments",
    icon: "ShieldCheck",
    summary:
      "In regulated or high-risk environments, architecture has to prove control effectiveness as clearly as it proves functional fit. Assurance evidence becomes part of the design itself.",
    admShift:
      "The ADM adds more explicit security viewpoints, control traceability and governance checkpoints from early phases onward. Requirements management, technology design and implementation governance are all strengthened so assurance is embedded rather than appended.",
    emphasise: [
      "Security principles and control requirements",
      "Threat-informed architecture views",
      "Checkpoint-based compliance evidence",
      "Exception handling with expiry and accountability"
    ],
    deEmphasise: [
      "Informal verbal approvals",
      "Architecture choices without traceable control rationale",
      "Late security review after solution design is fixed"
    ],
    keyPhases: ["A", "D", "G", "H", "RM"],
    watchOut: [
      "Treating security as a separate review stream instead of part of architecture",
      "Controls copied blindly without risk context",
      "Projects accumulating permanent temporary exceptions",
      "Documentation proving policy but not operational reality"
    ],
    recommendation:
      "Make every critical control visible in architecture views, requirements and governance evidence from the start."
  },
  {
    id: "small-company-vs-large-enterprise",
    name: "Small company vs large enterprise",
    icon: "Building2",
    summary:
      "TOGAF should scale to the size and complexity of the organization. Small companies need focus and speed, while large enterprises need stronger standardization, coordination and governance depth.",
    admShift:
      "In smaller organizations the ADM is compressed, with architects combining roles and relying on lightweight artifacts. In large enterprises the same method expands into formal checkpoints, deeper repository practices, broader stakeholder management and more explicit decision rights across many teams.",
    emphasise: [
      "Tailoring the method to context",
      "Clear principles and decision rights",
      "Only the views that change decisions",
      "Right-sized governance cadence"
    ],
    deEmphasise: [
      "Copying enterprise ceremony into a small product company",
      "Assuming startup informality scales indefinitely",
      "Producing artifacts with no audience or decision use"
    ],
    keyPhases: ["P", "A", "G", "H", "RM"],
    watchOut: [
      "Small firms overengineering architecture process before product-market pressure is stable",
      "Large firms allowing each business unit to invent its own architecture language",
      "Role confusion when one person wears many hats",
      "Governance that grows faster than actual decision quality"
    ],
    recommendation:
      "Tailor the method ruthlessly: enough structure to guide decisions, never more than the organization can actually use."
  }
];
