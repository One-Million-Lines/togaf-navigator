import type { Comparison } from "@/types";

export const COMPARISONS: Comparison[] = [
  {
    id: "togaf-vs-agile",
    title: "TOGAF vs Agile",
    a: "TOGAF",
    b: "Agile",
    aGoodFor:
      "TOGAF is strong when leaders need a shared structure for shaping change across business, data, applications, and technology. It helps architects connect strategy, constraints, standards, and roadmaps before delivery fragments into local decisions.",
    bGoodFor:
      "Agile is strong when teams need to learn quickly, release in small increments, and adjust based on feedback. It helps product and engineering groups turn uncertainty into working software without waiting for a perfect upfront design.",
    overlap:
      "Both aim to improve change outcomes, reduce waste, and keep work tied to real business value. Both also work best when feedback loops are fast and decisions are visible rather than hidden inside documents or meetings.",
    differences: [
      {
        aspect: "Primary focus",
        a: "Enterprise-level change design, alignment, and governance.",
        b: "Team-level delivery flow, iteration, and learning.",
      },
      {
        aspect: "Time horizon",
        a: "Looks across transition states and multi-quarter or multi-year evolution.",
        b: "Works best in short cycles such as sprints, releases, and experiments.",
      },
      {
        aspect: "Unit of work",
        a: "Architectures, capabilities, principles, gaps, and roadmaps.",
        b: "Backlog items, user stories, increments, and retrospectives.",
      },
      {
        aspect: "Governance style",
        a: "Uses explicit decision points, standards, and architecture control.",
        b: "Uses lightweight ceremonies and frequent reprioritization by the team.",
      },
    ],
    together:
      "TOGAF sets direction and guardrails; Agile teams discover the best implementation path inside those guardrails. In practice, architecture should define the target outcomes, critical constraints, and cross-team dependencies, then let delivery teams iterate on detail.",
    example:
      "A CTO launches customer onboarding modernization. Architects use TOGAF to define the target business flow, integration standards, and phased migration from legacy identity systems. Product and engineering teams then deliver onboarding improvements sprint by sprint, validating UX changes while staying inside the approved security and data model.",
  },
  {
    id: "togaf-vs-safe",
    title: "TOGAF vs SAFe",
    a: "TOGAF",
    b: "SAFe",
    aGoodFor:
      "TOGAF is good for designing the enterprise picture: what capabilities are changing, what target state matters, and which architecture decisions must remain consistent across portfolios and platforms.",
    bGoodFor:
      "SAFe is good for coordinating many delivery teams around a shared cadence, backlog structure, and planning rhythm. It helps large organizations turn strategy into synchronized execution across trains and portfolios.",
    overlap:
      "Both operate above the single-team level and care about coordination, priorities, and alignment to business outcomes. Both are useful when many teams can accidentally optimize locally unless someone keeps the wider system in view.",
    differences: [
      {
        aspect: "Core question",
        a: "What should the enterprise become, and what architecture gets us there?",
        b: "How do many teams plan and deliver together at scale?",
      },
      {
        aspect: "Primary artifacts",
        a: "Visions, architectures, principles, gap analyses, and roadmaps.",
        b: "Epics, capabilities, features, PI plans, and program boards.",
      },
      {
        aspect: "Operating cadence",
        a: "Event-driven and milestone-based around architecture work and governance.",
        b: "Regular planning cadence with timeboxed increments.",
      },
      {
        aspect: "Change control",
        a: "Centers on architectural coherence and decision traceability.",
        b: "Centers on flow, dependency management, and execution predictability.",
      },
    ],
    together:
      "TOGAF can shape the architectural runway that SAFe teams consume. The healthiest combination is for enterprise architects to clarify target states, standards, and dependencies before PI planning, then stay engaged so architecture evolves with delivery evidence instead of freezing too early.",
    example:
      "A bank reorganizes around digital lending. TOGAF work defines target capabilities, reference integrations, and a migration path off regional loan systems. SAFe then coordinates six teams through Program Increment planning to deliver document intake, credit checks, pricing, and servicing in a synchronized sequence.",
  },
  {
    id: "togaf-vs-zachman",
    title: "TOGAF vs Zachman",
    a: "TOGAF",
    b: "Zachman",
    aGoodFor:
      "TOGAF is good for running an architecture practice that has to move from idea to governed change. It gives teams a method, governance model, and practical outputs for planning transformation.",
    bGoodFor:
      "Zachman is good for classifying architecture knowledge so people can see what descriptions exist, what is missing, and which stakeholder perspective a model belongs to. It is especially useful as a taxonomy and completeness check.",
    overlap:
      "Both help architects describe an enterprise more systematically than ad hoc diagrams do. Both encourage coverage across business, information, systems, and technology rather than treating architecture as only infrastructure or only process mapping.",
    differences: [
      {
        aspect: "Nature",
        a: "A method and operating framework for doing architecture work.",
        b: "A classification schema for organizing architecture descriptions.",
      },
      {
        aspect: "Best use",
        a: "Driving transformation from baseline to target.",
        b: "Checking completeness and viewpoint coverage.",
      },
      {
        aspect: "Guidance level",
        a: "Explains phases, governance, and how outputs connect through change.",
        b: "Explains what cells exist, not how to run a change program.",
      },
      {
        aspect: "Planning emphasis",
        a: "Includes migration thinking and implementation governance.",
        b: "Does not itself provide a migration method.",
      },
    ],
    together:
      "A pragmatic team can use TOGAF to run the work and Zachman to organize the resulting assets. That combination helps architects avoid both chaos and blind spots: TOGAF supplies motion, while Zachman supplies a disciplined filing logic.",
    example:
      "During an ERP consolidation, the architecture office uses TOGAF to manage vision, business architecture, solution transition states, and governance. It stores the outputs in a Zachman-style matrix so executives, analysts, and engineers can quickly see which descriptions exist for process, data, applications, and infrastructure from different viewpoints.",
  },
  {
    id: "togaf-vs-archimate",
    title: "TOGAF vs ArchiMate",
    a: "TOGAF",
    b: "ArchiMate",
    aGoodFor:
      "TOGAF is good for deciding what architecture work to do, why it matters, and how to govern it through change. It helps teams move from strategy to roadmap with a repeatable method.",
    bGoodFor:
      "ArchiMate is good for expressing architecture visually with a consistent modeling language. It helps architects show relationships between business actors, applications, data, technology, and change elements in diagrams that different teams can read the same way.",
    overlap:
      "Both are used by enterprise architects and both span more than just software design. They each support cross-domain thinking and help explain how business change connects to systems and infrastructure.",
    differences: [
      {
        aspect: "What it is",
        a: "A framework and method for architecture practice.",
        b: "A modeling language for architecture description.",
      },
      {
        aspect: "Primary output",
        a: "Decisions, work products, governance checkpoints, and roadmaps.",
        b: "Standardized diagrams and model relationships.",
      },
      {
        aspect: "Main question",
        a: "How should we run architecture and manage enterprise change?",
        b: "How do we represent the architecture clearly and consistently?",
      },
      {
        aspect: "Strength",
        a: "Process and governance discipline.",
        b: "Communication and model consistency.",
      },
    ],
    together:
      "TOGAF and ArchiMate fit naturally together. A team can use TOGAF to decide which viewpoints, deliverables, and governance steps matter, then use ArchiMate to create precise models for those outputs instead of relying on improvised boxes and arrows.",
    example:
      "A platform modernization program uses TOGAF to define the target application landscape, transition architectures, and review checkpoints. The architects model the baseline and target in ArchiMate so product, security, and infrastructure teams can see which capabilities move first and where integration dependencies sit.",
  },
  {
    id: "togaf-vs-itil",
    title: "TOGAF vs ITIL",
    a: "TOGAF",
    b: "ITIL",
    aGoodFor:
      "TOGAF is good for shaping the design of enterprise change before systems are built or significantly altered. It helps leadership decide what the future operating and technology landscape should look like.",
    bGoodFor:
      "ITIL is good for running and improving live IT services with clearer practices for support, incident handling, change enablement, and service quality. It helps operations teams keep services stable and accountable.",
    overlap:
      "Both care about governance, controlled change, and alignment to business needs. Both also recognize that unmanaged local decisions eventually create risk, cost, and service pain elsewhere in the organization.",
    differences: [
      {
        aspect: "Lifecycle emphasis",
        a: "Designing and steering future-state architecture.",
        b: "Operating, supporting, and improving live services.",
      },
      {
        aspect: "Primary audience",
        a: "Architects, transformation leaders, and strategic decision makers.",
        b: "Service owners, operations leads, support teams, and IT managers.",
      },
      {
        aspect: "Key concern",
        a: "Coherence of enterprise change.",
        b: "Reliability and value of ongoing service delivery.",
      },
      {
        aspect: "Typical artifacts",
        a: "Target architectures, principles, standards, and migration roadmaps.",
        b: "Service catalogs, operating practices, support workflows, and service metrics.",
      },
    ],
    together:
      "TOGAF can define the shape of the future service landscape, while ITIL makes sure the live services are run responsibly as that landscape changes. Together they help organizations avoid the trap of designing elegant futures that operations cannot sustain.",
    example:
      "A global manufacturer moves from local ERP hosting to a shared cloud platform. TOGAF defines the target integration model, platform standards, and migration waves. ITIL practices then structure release readiness, incident ownership, service transition, and ongoing support once each wave goes live.",
  },
  {
    id: "togaf-vs-ddd",
    title: "TOGAF vs Domain-Driven Design",
    a: "TOGAF",
    b: "Domain-Driven Design",
    aGoodFor:
      "TOGAF is good for coordinating architecture across the whole enterprise, especially when many domains, systems, and executive stakeholders must stay aligned over time.",
    bGoodFor:
      "Domain-Driven Design is good for shaping software around real business domains, bounded contexts, and language that developers and experts can share. It is especially valuable when complexity comes from the business model, not just the technology stack.",
    overlap:
      "Both push teams to connect technical design to business meaning instead of starting from tools or implementation habits. Both also help reduce ambiguity by making structure explicit: TOGAF at enterprise scope, DDD at domain and solution scope.",
    differences: [
      {
        aspect: "Scope",
        a: "Enterprise-wide across portfolios, capabilities, and operating models.",
        b: "Domain and solution design inside a specific business problem space.",
      },
      {
        aspect: "Main design unit",
        a: "Capabilities, architectures, building blocks, and roadmaps.",
        b: "Bounded contexts, aggregates, domain events, and ubiquitous language.",
      },
      {
        aspect: "Typical participants",
        a: "Enterprise architects, domain architects, executives, and governance forums.",
        b: "Software architects, engineers, product people, and domain experts.",
      },
      {
        aspect: "Decision style",
        a: "Balances strategy, standards, risk, and cross-enterprise dependencies.",
        b: "Optimizes conceptual clarity and model integrity inside a domain.",
      },
    ],
    together:
      "TOGAF can set the enterprise context in which multiple DDD teams operate. Architects can define shared principles, integration rules, data ownership boundaries, and target platform choices, while DDD teams design the internals of each business domain with far more precision.",
    example:
      "An insurer redesigns claims, underwriting, and billing. TOGAF defines target capabilities, platform standards, and which master data domains own customer and policy records. Individual product teams then use DDD to model claims adjudication, pricing rules, and billing events inside bounded contexts that fit the enterprise direction.",
  },
  {
    id: "togaf-vs-well-architected",
    title: "TOGAF vs Cloud Well-Architected Frameworks",
    a: "TOGAF",
    b: "Cloud Well-Architected Frameworks",
    aGoodFor:
      "TOGAF is good for deciding how cloud fits the broader enterprise: which capabilities move, what target operating model is needed, how governance changes, and how migration should be sequenced.",
    bGoodFor:
      "Cloud Well-Architected frameworks are good for reviewing whether a specific workload is designed sensibly against practical lenses like reliability, security, cost, performance, and operational excellence.",
    overlap:
      "Both seek better architecture decisions and lower risk. Both also create a language for structured review rather than relying on opinion, especially when modernization programs include many teams and many architectural trade-offs.",
    differences: [
      {
        aspect: "Level of abstraction",
        a: "Enterprise transformation and cross-domain architecture.",
        b: "Workload or platform design quality in cloud environments.",
      },
      {
        aspect: "Primary outcome",
        a: "Target states, principles, transition plans, and governance.",
        b: "Actionable review findings and design improvements for cloud systems.",
      },
      {
        aspect: "Technology scope",
        a: "Broad and technology-neutral unless tailored otherwise.",
        b: "Cloud-centric and often tied to provider-specific practices.",
      },
      {
        aspect: "Typical trigger",
        a: "A business or enterprise change initiative.",
        b: "A workload assessment, migration review, or architecture checkpoint.",
      },
    ],
    together:
      "TOGAF helps leadership decide which workloads move, in what order, and under what operating principles. Well-Architected reviews then improve each landing zone, platform service, or migrated application so the enterprise roadmap turns into sound cloud implementations instead of fragile lift-and-shift estates.",
    example:
      "A retailer adopts a multi-year cloud strategy. TOGAF work defines target platform ownership, identity patterns, data residency rules, and migration waves. As each commerce and analytics workload is redesigned, the teams run Well-Architected reviews to catch resilience, observability, and cost weaknesses before production rollout.",
  },
  {
    id: "togaf-vs-product-management",
    title: "TOGAF vs Product Management",
    a: "TOGAF",
    b: "Product Management",
    aGoodFor:
      "TOGAF is good for ensuring product investments fit a wider enterprise logic instead of becoming isolated successes that create data duplication, control gaps, or long-term platform sprawl.",
    bGoodFor:
      "Product Management is good for choosing what to build next for a customer or internal user, balancing discovery, value, timing, and measurable outcomes over the product lifecycle.",
    overlap:
      "Both care about value, prioritization, and making trade-offs explicit. Both also need strong stakeholder management, because neither architecture nor product decisions succeed if they are disconnected from business reality and delivery capacity.",
    differences: [
      {
        aspect: "Main lens",
        a: "Enterprise coherence and strategic fit across many initiatives.",
        b: "Outcome-focused evolution of a specific product or product area.",
      },
      {
        aspect: "Success measure",
        a: "Aligned target state, reduced architectural friction, and governed change.",
        b: "Customer impact, adoption, retention, revenue, or internal productivity gains.",
      },
      {
        aspect: "Decision objects",
        a: "Standards, target architectures, transition states, and dependencies.",
        b: "Problems, opportunities, features, experiments, and roadmap bets.",
      },
      {
        aspect: "Planning horizon",
        a: "Often spans multiple products and shared capabilities over longer periods.",
        b: "Usually works in rolling horizons tied to market and user learning.",
      },
    ],
    together:
      "The best organizations let product managers own product outcomes while architects protect enterprise consistency and future optionality. TOGAF can make shared capabilities, integration patterns, and governance visible so product teams move faster without reinventing fundamentals or creating expensive fragmentation.",
    example:
      "A SaaS company wants every squad to ship faster, but enterprise customers now demand stronger identity, billing, and audit features. Product managers prioritize the customer-facing roadmap for each product. The architecture team uses TOGAF to define shared platform capabilities, target integration patterns, and migration sequencing so each product can adopt those capabilities without diverging.",
  },
];
