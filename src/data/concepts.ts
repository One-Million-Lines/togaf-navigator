import type { Concept } from "@/types";

export const CONCEPTS: Concept[] = [
  {
    id: "enterprise-architecture",
    name: "Enterprise Architecture",
    domain: "governance",
    difficulty: "beginner",
    simple:
      "A structured way to describe how a whole organisation is put together — its capabilities, processes, data, applications and technology — so change can be planned deliberately instead of by accident.",
    analogy:
      "It is the system design document for a company, not just one app. Like an architecture diagram for a distributed system, but the 'services' are business capabilities, data stores, applications and infrastructure.",
    example:
      "Before a bank launches a new lending product, EA shows which capabilities, customer data, core systems and integrations are affected — so leadership funds the right work instead of discovering surprises mid-build.",
    confusion:
      "People think EA is about drawing diagrams or dictating technology. It is really about making change decisions visible, connected and defensible.",
    oneSentence:
      "Enterprise Architecture is the discipline of describing an organisation clearly enough that you can change it on purpose.",
    related: ["architecture-framework", "governance", "roadmap"],
  },
  {
    id: "architecture-framework",
    name: "Architecture Framework",
    domain: "governance",
    difficulty: "beginner",
    simple:
      "A reusable structure of methods, deliverables and vocabulary that tells an architecture team how to work, so every project doesn't reinvent the process.",
    analogy:
      "Like a web framework (React, Spring): it gives you conventions, a project skeleton and building blocks so you focus on the problem, not on wiring everything from scratch.",
    example:
      "TOGAF is a framework: it provides the ADM method, a content metamodel and a governance model that a company adapts into its own house standard rather than inventing one.",
    confusion:
      "A framework is not a rulebook to follow literally. TOGAF explicitly expects you to tailor it — dropping, merging and renaming parts to fit your context.",
    oneSentence:
      "An architecture framework is the agreed method and vocabulary that keeps architecture work consistent and repeatable.",
    related: ["enterprise-architecture", "architecture-repository", "architecture-principles"],
  },
  {
    id: "architecture-repository",
    name: "Architecture Repository",
    domain: "governance",
    difficulty: "practitioner",
    simple:
      "The organised place where all architecture outputs live: models, standards, reference material, the current landscape and the governance record.",
    analogy:
      "It is the 'source of truth' repo for architecture — like a monorepo with folders for standards, reusable components, the running system's state and decision history.",
    example:
      "An architect opens the repository to find the approved integration pattern, the current application landscape and last quarter's board decisions before proposing a change — no starting from a blank page.",
    confusion:
      "It is not just a document dump. A useful repository is curated and navigable, separating standards, reference assets, the live landscape and governance logs.",
    oneSentence:
      "The Architecture Repository is where the organisation's architecture knowledge is stored so it can be reused and governed.",
    related: ["architecture-framework", "governance", "target-architecture"],
  },
  {
    id: "architecture-principles",
    name: "Architecture Principles",
    domain: "governance",
    difficulty: "beginner",
    simple:
      "A small set of durable rules that guide every architecture decision, each written as a statement with a rationale and its practical implications.",
    analogy:
      "Like engineering principles or lint rules for the whole organisation: 'buy before build', 'API-first', 'data has one owner'. They pre-decide the arguments you'd otherwise have on every project.",
    example:
      "A 'cloud-first' principle means teams justify any new on-prem deployment as the exception — the default direction is already set, speeding up dozens of downstream decisions.",
    confusion:
      "Principles are not vague slogans. A real principle states the rule, why it exists, and what it forces you to do — otherwise it can't settle a disagreement.",
    oneSentence:
      "Architecture principles are the few standing decisions that keep thousands of smaller decisions aligned.",
    related: ["architecture-framework", "governance"],
  },
  {
    id: "stakeholders",
    name: "Stakeholders & Concerns",
    domain: "business",
    difficulty: "beginner",
    simple:
      "The people who care about a change and the specific things (concerns) they care about — architecture exists to answer those concerns.",
    analogy:
      "Like the audiences for a system: the SRE cares about reliability, the CFO about cost, the security lead about exposure. Each reads the same system differently.",
    example:
      "For a cloud migration, the CISO's concern is data residency, the CFO's is run-rate cost, and operations' is downtime — each needs a different view of the same target architecture.",
    confusion:
      "Teams list stakeholders but forget their concerns. A stakeholder without a documented concern gives you nothing to design or communicate against.",
    oneSentence:
      "Stakeholders are who you must convince, and concerns are exactly what you must convince them of.",
    related: ["viewpoints-views", "enterprise-architecture"],
  },
  {
    id: "viewpoints-views",
    name: "Viewpoints & Views",
    domain: "governance",
    difficulty: "practitioner",
    simple:
      "A viewpoint is the template/rules for a kind of diagram; a view is an actual diagram built from that template to answer specific concerns.",
    analogy:
      "Viewpoint is the class, view is the instance. Or: viewpoint is the chart type ('a sequence diagram for auth flows'), view is the specific diagram you drew for login.",
    example:
      "A 'security viewpoint' defines what a trust-boundary diagram must show; the 'payments security view' is the concrete diagram applying it to the payments system.",
    confusion:
      "People use the words interchangeably. The distinction matters: define the viewpoint once, then reuse it to produce consistent views across many systems.",
    oneSentence:
      "A viewpoint is the reusable lens; a view is what you see through it for one system.",
    related: ["stakeholders", "architecture-building-blocks"],
  },
  {
    id: "architecture-building-blocks",
    name: "Architecture Building Blocks (ABB)",
    domain: "application",
    difficulty: "practitioner",
    simple:
      "A capability described in solution-independent terms — what must exist and what it must do, without naming a specific product.",
    analogy:
      "Like an interface or abstract class: 'an Identity Provider that supports SSO and MFA' — the contract, not the implementation.",
    example:
      "'Customer notification service: send transactional email/SMS, support templating and delivery tracking' is an ABB. It says what's needed before anyone picks SendGrid or Twilio.",
    confusion:
      "ABBs get skipped, so teams jump straight to products and lock in tools before agreeing requirements. Define the ABB first, then shop.",
    oneSentence:
      "An Architecture Building Block is the vendor-neutral spec of a capability — the interface before the implementation.",
    related: ["solution-building-blocks", "viewpoints-views", "target-architecture"],
  },
  {
    id: "solution-building-blocks",
    name: "Solution Building Blocks (SBB)",
    domain: "application",
    difficulty: "practitioner",
    simple:
      "The concrete implementation that fulfils an ABB — a specific product, service or custom component you actually deploy.",
    analogy:
      "The concrete class implementing the interface. If the ABB is 'Identity Provider', the SBB is 'Okta' or 'Entra ID'.",
    example:
      "The 'Customer notification service' ABB is realised by the SBB 'Twilio SendGrid for email + Twilio SMS', configured to your templates and monitoring.",
    confusion:
      "Confusing ABB and SBB leads to standards that name products. Keep the standard at the ABB level so you can swap SBBs without rewriting the architecture.",
    oneSentence:
      "A Solution Building Block is the real product or component that implements an Architecture Building Block.",
    related: ["architecture-building-blocks", "target-architecture"],
  },
  {
    id: "baseline-architecture",
    name: "Baseline Architecture",
    domain: "requirements",
    difficulty: "beginner",
    simple:
      "An honest description of how things work today — the current capabilities, data, applications and technology, warts and all.",
    analogy:
      "The 'as-is' snapshot: like profiling and documenting a legacy system's real behaviour before you refactor it.",
    example:
      "Before an ERP programme, the baseline captures the 40 spreadsheets, the ageing finance system and the manual reconciliations that the new system must replace.",
    confusion:
      "Teams document the baseline they wish existed, not the messy reality. If the baseline is aspirational, the gap analysis is wrong from the start.",
    oneSentence:
      "The Baseline Architecture is where you are today, described honestly enough to plan from.",
    related: ["target-architecture", "gap-analysis"],
  },
  {
    id: "target-architecture",
    name: "Target Architecture",
    domain: "requirements",
    difficulty: "beginner",
    simple:
      "A description of the future state you want to reach — the capabilities, data, applications and technology as they should be after the change.",
    analogy:
      "The 'to-be' design: the target architecture is the intended end-state diagram you're refactoring toward, one release at a time.",
    example:
      "The target for the bank is a cloud-native card platform with real-time fraud scoring and API access — the destination the roadmap drives toward.",
    confusion:
      "A target that is too detailed becomes fiction (the world changes); too vague and it can't guide decisions. Aim for 'directionally firm, detail just-in-time'.",
    oneSentence:
      "The Target Architecture is where you need to be — the destination the roadmap navigates toward.",
    related: ["baseline-architecture", "gap-analysis", "roadmap"],
  },
  {
    id: "gap-analysis",
    name: "Gap Analysis",
    domain: "requirements",
    difficulty: "beginner",
    simple:
      "The disciplined comparison of baseline and target that produces the list of what must be added, changed or removed.",
    analogy:
      "Like a diff between the current branch and the target branch: it shows exactly what changed, what's new, and what was deleted.",
    example:
      "Comparing baseline and target for SSO reveals gaps: no SCIM provisioning, no MFA, and a user store that must be migrated — each becomes a work item.",
    confusion:
      "People treat gap analysis as a feeling ('we're behind'). It should be a concrete, itemised list tied to capabilities — the input to the roadmap.",
    oneSentence:
      "Gap analysis is the diff between today and tomorrow — the source of your work list.",
    related: ["baseline-architecture", "target-architecture", "roadmap"],
  },
  {
    id: "roadmap",
    name: "Architecture Roadmap",
    domain: "technology",
    difficulty: "beginner",
    simple:
      "The sequenced plan that turns gaps into work packages over time, showing what gets done, in what order, and why.",
    analogy:
      "The migration plan / release schedule: it orders the refactors so dependencies are respected and value lands early.",
    example:
      "The roadmap says: build the landing zone first (Wave 1), migrate low-risk apps (Wave 2), then re-platform the core (Wave 3) — because each wave depends on the last.",
    confusion:
      "A roadmap is not a wish-list of dates. It's a dependency-aware sequence of work packages that can flex as reality shifts.",
    oneSentence:
      "The roadmap turns the gap list into an ordered, dependency-aware plan of work.",
    related: ["gap-analysis", "target-architecture", "governance"],
  },
  {
    id: "governance",
    name: "Architecture Governance",
    domain: "governance",
    difficulty: "practitioner",
    simple:
      "The ongoing practice of making sure what gets delivered actually matches the agreed architecture — through boards, reviews, checkpoints and decision records.",
    analogy:
      "Like code review, CI checks and design sign-off for architecture: it catches drift before it ships and records why decisions were made.",
    example:
      "At a design checkpoint, the architecture board approves an exception to reuse a legacy queue for six months, recording the decision and the pay-down date in the governance log.",
    confusion:
      "Governance is seen as bureaucracy or a gate that says 'no'. Done well, it's lightweight, enables teams, and mainly makes decisions and trade-offs explicit.",
    oneSentence:
      "Architecture governance keeps delivery honest to the decisions — and records why the decisions were made.",
    related: ["architecture-principles", "roadmap", "architecture-repository"],
  },
];
