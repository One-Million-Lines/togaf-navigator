import type { GovernanceConcept } from "@/types";

export const GOVERNANCE_CONCEPTS: GovernanceConcept[] = [
  {
    id: "architecture-board",
    name: "Architecture Board",
    icon: "Landmark",
    what:
      "A cross-functional decision forum that reviews major architecture choices, resolves conflicts and grants direction or exceptions. It is not there to redraw every solution, but to steer issues with enterprise impact.",
    why:
      "Without a real forum, standards become optional opinions and projects optimize locally. A good board concentrates debate, speeds escalation and gives delivery teams a clear answer when trade-offs span multiple domains.",
    example:
      "A payments modernization team proposes two event platforms; the board selects one strategic platform, approves a temporary exception for a legacy dependency, and records the retirement date."
  },
  {
    id: "architecture-function",
    name: "Architecture Function",
    icon: "Users",
    what:
      "The operating model for the architecture team: roles, services, ways of working, intake, governance and engagement with delivery. It defines how architecture happens, not just who carries the title.",
    why:
      "Many architecture teams fail because their remit is vague. A defined function clarifies where architects add value, how demand is prioritized, and how standards, coaching and assurance fit together.",
    example:
      "An enterprise architecture function publishes a service catalog: portfolio shaping, reference architecture, design review, standards ownership and quarterly capability health reporting."
  },
  {
    id: "architecture-compliance",
    name: "Architecture Compliance",
    icon: "ClipboardCheck",
    what:
      "A structured check that compares a project or product against agreed principles, standards and approved target-state decisions. It focuses on evidence and justified exceptions rather than box-ticking.",
    why:
      "Compliance reviews reduce architecture drift between design and delivery. They also protect teams by surfacing gaps early, when rework is still affordable.",
    example:
      "Before production approval, a review confirms the new customer portal uses the standard identity provider, logs audit events centrally and documents its only standard exception."
  },
  {
    id: "governance-checkpoints",
    name: "Governance Checkpoints",
    icon: "Flag",
    what:
      "Named gates in the change lifecycle where architecture evidence must be ready, reviewed and either accepted or redirected. They align governance to delivery cadence instead of appearing as a surprise at the end.",
    why:
      "Well-timed checkpoints prevent late-stage design shocks. They turn governance into predictable milestones that teams can plan for, with lighter checks on low-risk work and deeper review on high-impact decisions.",
    example:
      "A cloud migration has checkpoints at business case approval, high-level design, pre-build security review and cutover readiness, each with clear entry criteria."
  },
  {
    id: "architecture-contract",
    name: "Architecture Contract",
    icon: "FileSignature",
    what:
      "A practical agreement between architecture and delivery that states what will be implemented, which constraints apply, what evidence will be produced and how deviations are handled. It makes design intent testable.",
    why:
      "Projects often say they are aligned until delivery pressure appears. A contract creates a shared reference for scope, obligations and exception handling, reducing ambiguity between governance and execution.",
    example:
      "The contract for a SaaS rollout states the team will use the corporate identity platform, keep customer master data in the ERP, and return monthly evidence on integration and access controls."
  },
  {
    id: "decision-rights",
    name: "Decision Rights",
    icon: "Gavel",
    what:
      "The explicit allocation of who can decide what, under which conditions and with what escalation path. It separates strategic standards decisions from local implementation choices.",
    why:
      "When decision rights are fuzzy, teams either wait too long or bypass governance entirely. Clear ownership speeds delivery because people know which choices they can make immediately and which require enterprise alignment.",
    example:
      "Product teams may choose their UI component library, but the architecture board owns event platform standards and the security architect owns identity control patterns."
  },
  {
    id: "architecture-maturity",
    name: "Architecture Maturity",
    icon: "TrendingUp",
    what:
      "A view of how capable the organization is at doing architecture well across people, methods, governance, content reuse and influence on delivery outcomes. It measures operating discipline, not diagram volume.",
    why:
      "Maturity helps leaders invest in the architecture capability itself. It reveals whether problems come from weak standards, poor engagement, thin skills, or lack of follow-through after decisions are made.",
    example:
      "An assessment shows strong solution design skills but weak repository reuse and inconsistent governance, leading to a plan that funds standards curation and better design-review workflows."
  },
  {
    id: "skills-and-roles",
    name: "Skills and Roles",
    icon: "GraduationCap",
    what:
      "A skills framework that defines the different architecture roles, the capabilities expected at each level and the learning path to grow them. It treats architecture as a profession that can be developed deliberately.",
    why:
      "Without a skills model, architecture quality depends too much on individual heroics. A shared framework supports hiring, coaching, role clarity and better assignment of architects to the work that matches their strengths.",
    example:
      "The EA lead maps competencies across business, data, integration, governance and communication, then uses the matrix to pair junior architects with stronger mentors on live programs."
  }
];
